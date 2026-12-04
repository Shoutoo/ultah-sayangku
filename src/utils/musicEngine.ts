/**
 * Moment-synced audio engine built around the uploaded acoustic soundtrack
 * (`/assets/aistudio/music_ea41ca58.mp3`), routed through Web Audio API so
 * dynamic volume transitions work reliably on iPhone 15 (iOS Safari ignores
 * programmatic HTMLAudioElement.volume changes).
 *
 * Signal chain:
 *   MP3 AudioBufferSourceNode (loop)
 *     -> Warm Mobile-Speaker EQ (low-mid warmth + 900Hz clarity lift)
 *     -> Leveling Compressor + Makeup Gain (keeps quiet piano audible at 30%-50% phone volume)
 *     -> Scene Transition GainNode (smooth moment-by-moment crescendo from Scene 0 -> Scene 5)
 *     -> Safety Brickwall Limiter (-2 dB, zero clipping at peak climax)
 *     -> Mute GainNode (clean click-free mute/unmute)
 *     -> AudioContext.destination
 */

import type { SceneId } from '../types/story';
import {
  DEFAULT_TRACK_URL,
  MOBILE_WARM_MASTERING,
  clampGain,
  getSceneAudioTarget,
} from './musicMastering';

interface ChordBar {
  bass: number;
  pad: number[];
  arp: number[];
}

// Fallback warm Eb Major progression if the MP3 ever fails to load
const PROGRESSION: ChordBar[] = [
  {
    bass: 77.78,
    pad: [155.56, 196.0, 233.08, 293.66, 349.23],
    arp: [155.56, 233.08, 293.66, 349.23],
  },
  {
    bass: 65.41,
    pad: [130.81, 196.0, 233.08, 293.66, 311.13],
    arp: [130.81, 196.0, 233.08, 293.66],
  },
  {
    bass: 103.83,
    pad: [155.56, 207.65, 261.63, 311.13, 392.0],
    arp: [155.56, 207.65, 261.63, 311.13],
  },
  {
    bass: 116.54,
    pad: [174.61, 207.65, 261.63, 311.13, 349.23],
    arp: [174.61, 233.08, 261.63, 293.66],
  },
];

const MELODY_STEPS: (number | null)[] = [
  349.23, null, 392.0, null,
  311.13, null, 293.66, null,
  311.13, null, 349.23, null,
  233.08, null, null, null,
  311.13, null, 392.0, 349.23,
  311.13, null, 261.63, null,
  293.66, null, 311.13, null,
  233.08, null, null, null,
];

function createWarmRoomImpulse(ctx: AudioContext, seconds = 2.4, decay = 2.6): AudioBuffer {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);

  for (let ch = 0; ch < 2; ch++) {
    const channelData = impulse.getChannelData(ch);
    let lpState = 0;
    for (let i = 0; i < length; i++) {
      const env = Math.pow(1 - i / length, decay);
      const white = (Math.random() * 2 - 1) * env;
      lpState = lpState * 0.82 + white * 0.18;
      channelData[i] = lpState * 0.65;
    }
  }
  return impulse;
}

class MusicEngine {
  private ctx: AudioContext | null = null;
  private mp3InputNode: GainNode | null = null;
  private synthInputNode: BiquadFilterNode | null = null;
  private sceneGain: GainNode | null = null;
  private muteGain: GainNode | null = null;

  private trackSource: AudioBufferSourceNode | null = null;
  private decodedTrackBuffer: AudioBuffer | null = null;
  private rawTrackPromise: Promise<ArrayBuffer | null> | null = null;
  private startPromise: Promise<boolean> | null = null;

  private fallbackLoopTimer: number | null = null;
  private fallbackStepIndex = 0;

  private currentScene: SceneId = '0';
  private isPlaying = false;
  private isMuted = false;

  /**
   * Pre-fetches the MP3 bytes on page load so tapping "Buka kejutannya" starts almost instantly.
   */
  public preload(): void {
    if (typeof window === 'undefined' || this.rawTrackPromise) return;
    this.rawTrackPromise = fetch(DEFAULT_TRACK_URL)
      .then((res) => {
        if (!res.ok) return null;
        return res.arrayBuffer();
      })
      .catch(() => null);
  }

  private ensureAudioGraph(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (this.ctx) return this.ctx;

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    // 1. Mobile-speaker warmth & clarity EQ
    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = 'lowshelf';
    lowShelf.frequency.setValueAtTime(MOBILE_WARM_MASTERING.lowMidShelfHz, now);
    lowShelf.gain.setValueAtTime(MOBILE_WARM_MASTERING.lowMidShelfDb, now);

    const midPresence = ctx.createBiquadFilter();
    midPresence.type = 'peaking';
    midPresence.frequency.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceHz, now);
    midPresence.Q.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceQ, now);
    midPresence.gain.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceDb, now);

    // 2. Pre-leveling compressor + makeup gain BEFORE sceneGain
    // Ensures soft piano passages are audible at 30%-50% iPhone volume WITHOUT flattening scene transitions
    const levelingComp = ctx.createDynamicsCompressor();
    levelingComp.threshold.setValueAtTime(MOBILE_WARM_MASTERING.compressor.threshold, now);
    levelingComp.knee.setValueAtTime(MOBILE_WARM_MASTERING.compressor.knee, now);
    levelingComp.ratio.setValueAtTime(MOBILE_WARM_MASTERING.compressor.ratio, now);
    levelingComp.attack.setValueAtTime(MOBILE_WARM_MASTERING.compressor.attack, now);
    levelingComp.release.setValueAtTime(MOBILE_WARM_MASTERING.compressor.release, now);

    const makeupGain = ctx.createGain();
    makeupGain.gain.setValueAtTime(MOBILE_WARM_MASTERING.mp3MakeupGain, now);

    // 3. Moment-synced scene transition gain stage
    const sceneGain = ctx.createGain();
    sceneGain.gain.setValueAtTime(MOBILE_WARM_MASTERING.initialFadeStartGain, now);

    // 4. Transparent safety limiter (-2 dB) so peak scenes (Scene 4 & 5) never clip
    const safetyLimiter = ctx.createDynamicsCompressor();
    safetyLimiter.threshold.setValueAtTime(MOBILE_WARM_MASTERING.safetyLimiter.threshold, now);
    safetyLimiter.knee.setValueAtTime(MOBILE_WARM_MASTERING.safetyLimiter.knee, now);
    safetyLimiter.ratio.setValueAtTime(MOBILE_WARM_MASTERING.safetyLimiter.ratio, now);
    safetyLimiter.attack.setValueAtTime(MOBILE_WARM_MASTERING.safetyLimiter.attack, now);
    safetyLimiter.release.setValueAtTime(MOBILE_WARM_MASTERING.safetyLimiter.release, now);

    // 5. Dedicated mute/unmute gain stage
    const muteGain = ctx.createGain();
    muteGain.gain.setValueAtTime(1, now);

    // MP3 input bus -> EQ -> Leveling Compressor -> Makeup -> Scene Gain -> Safety Limiter -> Mute -> Destination
    const mp3Input = ctx.createGain();
    mp3Input.gain.setValueAtTime(1, now);

    mp3Input.connect(lowShelf);
    lowShelf.connect(midPresence);
    midPresence.connect(levelingComp);
    levelingComp.connect(makeupGain);
    makeupGain.connect(sceneGain);

    // Fallback synth bus (only used if MP3 fails to load)
    const synthBus = ctx.createBiquadFilter();
    synthBus.type = 'lowpass';
    synthBus.frequency.setValueAtTime(MOBILE_WARM_MASTERING.masterLowpassHz, now);
    synthBus.Q.setValueAtTime(MOBILE_WARM_MASTERING.masterLowpassQ, now);

    const convolver = ctx.createConvolver();
    convolver.buffer = createWarmRoomImpulse(ctx, 2.4, 2.8);
    const reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(MOBILE_WARM_MASTERING.reverbSendGain, now);

    synthBus.connect(lowShelf);
    synthBus.connect(reverbSend);
    reverbSend.connect(convolver);
    convolver.connect(levelingComp);

    sceneGain.connect(safetyLimiter);
    safetyLimiter.connect(muteGain);
    muteGain.connect(ctx.destination);

    this.ctx = ctx;
    this.mp3InputNode = mp3Input;
    this.synthInputNode = synthBus;
    this.sceneGain = sceneGain;
    this.muteGain = muteGain;
    return ctx;
  }

  private unlockIOSAudio(ctx: AudioContext): void {
    try {
      const silentBuf = ctx.createBuffer(1, 1, 22050);
      const silentSrc = ctx.createBufferSource();
      silentSrc.buffer = silentBuf;
      silentSrc.connect(ctx.destination);
      silentSrc.start(0);
    } catch {
      // Already unlocked or unsupported
    }
  }

  private async loadDecodedTrack(ctx: AudioContext): Promise<AudioBuffer | null> {
    if (this.decodedTrackBuffer) return this.decodedTrackBuffer;

    this.preload();
    const raw = this.rawTrackPromise ? await this.rawTrackPromise : null;
    if (!raw) return null;

    try {
      // Slice a copy so repeated decodes or Safari ArrayBuffer detachment never fails
      const decoded = await ctx.decodeAudioData(raw.slice(0));
      this.decodedTrackBuffer = decoded;
      return decoded;
    } catch {
      return null;
    }
  }

  public async start(initialScene?: SceneId): Promise<boolean> {
    if (initialScene) {
      this.currentScene = initialScene;
    }

    if (this.isPlaying) {
      this.applySceneVolume(this.currentScene, false);
      return true;
    }

    if (this.startPromise) {
      return this.startPromise;
    }

    const ctx = this.ensureAudioGraph();
    if (!ctx || !this.sceneGain || !this.muteGain) return false;

    // Synchronously unlock iOS Safari audio inside the user's tap call stack before awaiting anything
    this.unlockIOSAudio(ctx);
    const resumePromise = ctx.state === 'suspended' ? ctx.resume() : Promise.resolve();

    this.startPromise = (async () => {
      try {
        await resumePromise;

        const audioBuffer = await this.loadDecodedTrack(ctx);
        const playStart = ctx.currentTime;
        const target = getSceneAudioTarget(this.currentScene);

        this.muteGain!.gain.cancelScheduledValues(playStart);
        this.muteGain!.gain.setValueAtTime(this.isMuted ? 0.0001 : 1, playStart);

        // Start clearly audible yet soft, then glide smoothly up to the active scene's volume from note #1
        this.sceneGain!.gain.cancelScheduledValues(playStart);
        this.sceneGain!.gain.setValueAtTime(
          clampGain(MOBILE_WARM_MASTERING.initialFadeStartGain),
          playStart
        );
        this.sceneGain!.gain.linearRampToValueAtTime(
          clampGain(target.gain),
          playStart + target.rampSeconds
        );

        if (audioBuffer && this.mp3InputNode) {
          this.stopTrackSource();
          const source = ctx.createBufferSource();
          source.buffer = audioBuffer;
          source.loop = true;
          source.connect(this.mp3InputNode);
          source.start(playStart);
          this.trackSource = source;
        } else {
          // Graceful fallback if MP3 cannot be decoded
          this.startFallbackSynthLoop();
        }

        this.isPlaying = true;
        this.isMuted = false;
        return true;
      } catch {
        return false;
      } finally {
        this.startPromise = null;
      }
    })();

    return this.startPromise;
  }

  /**
   * Smoothly transitions the soundtrack volume to match the emotional weight of each scene.
   */
  public setScene(scene: SceneId): void {
    this.currentScene = scene;
    if (!this.isPlaying) return;
    this.applySceneVolume(scene, false);
  }

  private applySceneVolume(scene: SceneId, immediate: boolean): void {
    if (!this.ctx || !this.sceneGain) return;
    const now = this.ctx.currentTime;
    const { gain, rampSeconds } = getSceneAudioTarget(scene);
    const clamped = clampGain(gain);

    this.sceneGain.gain.cancelScheduledValues(now);
    const currentValue = clampGain(this.sceneGain.gain.value);
    this.sceneGain.gain.setValueAtTime(currentValue, now);

    if (immediate) {
      this.sceneGain.gain.setValueAtTime(clamped, now);
    } else {
      this.sceneGain.gain.linearRampToValueAtTime(clamped, now + rampSeconds);
    }
  }

  public setMuted(muted: boolean): void {
    this.isMuted = muted;
    if (this.ctx && this.muteGain) {
      const now = this.ctx.currentTime;
      this.muteGain.gain.cancelScheduledValues(now);
      this.muteGain.gain.setTargetAtTime(muted ? 0.0001 : 1, now, 0.08);
    }
  }

  public toggleMute(): boolean {
    if (!this.isPlaying) {
      void this.start(this.currentScene);
      return false;
    }
    const nextMuted = !this.isMuted;
    this.setMuted(nextMuted);
    return nextMuted;
  }

  public getState() {
    return {
      isPlaying: this.isPlaying,
      isMuted: this.isMuted,
      currentScene: this.currentScene,
      targetGain: getSceneAudioTarget(this.currentScene).gain,
    };
  }

  private stopTrackSource(): void {
    if (this.trackSource) {
      try {
        this.trackSource.stop();
        this.trackSource.disconnect();
      } catch {
        // Ignore if already stopped
      }
      this.trackSource = null;
    }
  }

  public stopAll(): void {
    this.stopTrackSource();
    if (this.fallbackLoopTimer !== null) {
      window.clearInterval(this.fallbackLoopTimer);
      this.fallbackLoopTimer = null;
    }
    if (this.ctx && this.muteGain) {
      const now = this.ctx.currentTime;
      this.muteGain.gain.cancelScheduledValues(now);
      this.muteGain.gain.setValueAtTime(0.0001, now);
    }
    this.isPlaying = false;
  }

  private startFallbackSynthLoop(): void {
    if (this.fallbackLoopTimer !== null) {
      window.clearInterval(this.fallbackLoopTimer);
    }
    const stepMs = 540;
    this.playFallbackStep(this.fallbackStepIndex);
    this.fallbackStepIndex = (this.fallbackStepIndex + 1) % MELODY_STEPS.length;

    this.fallbackLoopTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.synthInputNode) return;
      this.playFallbackStep(this.fallbackStepIndex);
      this.fallbackStepIndex = (this.fallbackStepIndex + 1) % MELODY_STEPS.length;
    }, stepMs);
  }

  private playFallbackStep(step: number): void {
    if (!this.ctx || !this.synthInputNode) return;
    const now = this.ctx.currentTime;
    const barIdx = Math.floor(step / 8) % PROGRESSION.length;
    const bar = PROGRESSION[barIdx];
    const { voices } = MOBILE_WARM_MASTERING;

    if (step % 8 === 0) {
      this.playFallbackTone(bar.bass, now, 4.2, voices.bassPeak * 0.7, 'triangle', voices.bassLowpassHz);
      bar.pad.forEach((freq, idx) => {
        this.playFallbackTone(freq, now + idx * 0.08, 4.0, voices.rhodesPeak * 0.7, 'sine', voices.rhodesLowpassHz);
      });
    }

    const melodyFreq = MELODY_STEPS[step];
    if (melodyFreq) {
      this.playFallbackTone(melodyFreq, now, 2.3, voices.feltPianoPeak * 0.75, 'triangle', voices.feltPianoStartHz);
    }
  }

  private playFallbackTone(
    freq: number,
    startTime: number,
    duration: number,
    peak: number,
    type: OscillatorType,
    cutoffHz: number
  ): void {
    if (!this.ctx || !this.synthInputNode) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(cutoffHz, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.synthInputNode);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.08);
  }
}

export const musicEngine = new MusicEngine();
