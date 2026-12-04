/**
 * Intimate warm acoustic / felt-piano & Rhodes soundtrack engine.
 * - Uses Eb Major lush jazz-folk voicings (Ebmaj9 -> Cm9 -> Abmaj7 -> Bb13sus4)
 * - Runs through a warm master low-pass tone shaper + synthesized warm room convolution reverb
 * - Features deep warm bass roots, detuned velvety Rhodes pads, and mid-register felt-piano/nylon melody
 * - Supports instant override with a custom .mp3 file uploaded by the creator.
 */

import { MOBILE_WARM_MASTERING, clampGain } from './musicMastering';

const TARGET_VOLUME = clampGain(MOBILE_WARM_MASTERING.targetVolume);
const FADE_IN_SECONDS = MOBILE_WARM_MASTERING.fadeInSeconds;

interface ChordBar {
  bass: number;
  pad: number[];
  arp: number[];
}

// Warm Eb Major romantic progression (~58 BPM)
const PROGRESSION: ChordBar[] = [
  {
    // Ebmaj9
    bass: 77.78, // Eb2
    pad: [155.56, 196.0, 233.08, 293.66, 349.23], // Eb3, G3, Bb3, D4, F4
    arp: [155.56, 233.08, 293.66, 349.23],
  },
  {
    // Cm9
    bass: 65.41, // C2
    pad: [130.81, 196.0, 233.08, 293.66, 311.13], // C3, G3, Bb3, D4, Eb4
    arp: [130.81, 196.0, 233.08, 293.66],
  },
  {
    // Abmaj7
    bass: 103.83, // Ab2
    pad: [155.56, 207.65, 246.94, 311.13], // Eb3, Ab3, C4(261.63)->use C4
    arp: [155.56, 207.65, 261.63, 311.13],
  },
  {
    // Bb13sus4 -> Bb7 warm resolution
    bass: 116.54, // Bb2
    pad: [174.61, 207.65, 261.63, 311.13, 349.23], // F3, Ab3, C4, Eb4, F4
    arp: [174.61, 233.08, 261.63, 293.66],
  },
];

// Fix Abmaj7 third (C4 = 261.63Hz) cleanly
PROGRESSION[2].pad = [155.56, 207.65, 261.63, 311.13, 392.0]; // Abmaj9

// Warm mid-register felt-piano melody (never shrill — sits between Bb3 and G4)
const MELODY_STEPS: (number | null)[] = [
  // Bar 1 (Ebmaj9)
  349.23, null, 392.0, null,
  311.13, null, 293.66, null,
  // Bar 2 (Cm9)
  311.13, null, 349.23, null,
  233.08, null, null, null,
  // Bar 3 (Abmaj9)
  311.13, null, 392.0, 349.23,
  311.13, null, 261.63, null,
  // Bar 4 (Bb13sus4)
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
      // Warm low-passed room noise (smooth cozy studio acoustic, no metallic tail)
      const white = (Math.random() * 2 - 1) * env;
      lpState = lpState * 0.82 + white * 0.18;
      channelData[i] = lpState * 0.65;
    }
  }
  return impulse;
}

class MusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private warmBus: BiquadFilterNode | null = null;
  private reverbSend: GainNode | null = null;
  private loopTimer: number | null = null;
  private stepIndex = 0;
  private isPlaying = false;
  private isMuted = false;

  private customAudioEl: HTMLAudioElement | null = null;
  private customAudioUrl: string | null = null;
  private customFadeRaf: number | null = null;

  public setCustomAudioFile(objectUrl: string | null) {
    const wasPlaying = this.isPlaying;
    const wasMuted = this.isMuted;

    this.stopAll();

    if (this.customAudioUrl && this.customAudioUrl !== objectUrl) {
      URL.revokeObjectURL(this.customAudioUrl);
    }
    this.customAudioUrl = objectUrl;

    if (objectUrl) {
      const audio = new Audio(objectUrl);
      audio.loop = true;
      audio.volume = 0;
      this.customAudioEl = audio;
    } else {
      this.customAudioEl = null;
    }

    if (wasPlaying) {
      void this.start();
      if (wasMuted) {
        this.setMuted(true);
      }
    }
  }

  public async start(): Promise<boolean> {
    if (this.isPlaying) return true;

    if (this.customAudioEl) {
      try {
        this.customAudioEl.volume = 0;
        await this.customAudioEl.play();
        this.isPlaying = true;
        this.isMuted = false;
        this.fadeCustomAudio(TARGET_VOLUME, FADE_IN_SECONDS * 1000);
        return true;
      } catch {
        // Fall through to warm built-in felt piano synth
      }
    }

    if (typeof window === 'undefined') return false;
    const AudioCtx =
      window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return false;

    try {
      if (!this.ctx) {
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.setValueAtTime(0.0001, this.ctx.currentTime);

        // Master analog warmth & mobile-speaker clarity chain
        const lowShelf = this.ctx.createBiquadFilter();
        lowShelf.type = 'lowshelf';
        lowShelf.frequency.setValueAtTime(MOBILE_WARM_MASTERING.lowMidShelfHz, this.ctx.currentTime);
        lowShelf.gain.setValueAtTime(MOBILE_WARM_MASTERING.lowMidShelfDb, this.ctx.currentTime);

        // Gentle cozy mid-range lift so felt piano & nylon notes translate clearly on iPhone speakers at 30%-50%
        const midPresence = this.ctx.createBiquadFilter();
        midPresence.type = 'peaking';
        midPresence.frequency.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceHz, this.ctx.currentTime);
        midPresence.Q.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceQ, this.ctx.currentTime);
        midPresence.gain.setValueAtTime(MOBILE_WARM_MASTERING.midPresenceDb, this.ctx.currentTime);

        this.warmBus = this.ctx.createBiquadFilter();
        this.warmBus.type = 'lowpass';
        this.warmBus.frequency.setValueAtTime(MOBILE_WARM_MASTERING.masterLowpassHz, this.ctx.currentTime);
        this.warmBus.Q.setValueAtTime(MOBILE_WARM_MASTERING.masterLowpassQ, this.ctx.currentTime);

        // Warm room reverb send
        const convolver = this.ctx.createConvolver();
        convolver.buffer = createWarmRoomImpulse(this.ctx, 2.5, 2.8);
        this.reverbSend = this.ctx.createGain();
        this.reverbSend.gain.setValueAtTime(MOBILE_WARM_MASTERING.reverbSendGain, this.ctx.currentTime);

        // Soft mastering compressor/limiter to lift perceived loudness while preventing any chord clipping
        const compressor = this.ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(MOBILE_WARM_MASTERING.compressor.threshold, this.ctx.currentTime);
        compressor.knee.setValueAtTime(MOBILE_WARM_MASTERING.compressor.knee, this.ctx.currentTime);
        compressor.ratio.setValueAtTime(MOBILE_WARM_MASTERING.compressor.ratio, this.ctx.currentTime);
        compressor.attack.setValueAtTime(MOBILE_WARM_MASTERING.compressor.attack, this.ctx.currentTime);
        compressor.release.setValueAtTime(MOBILE_WARM_MASTERING.compressor.release, this.ctx.currentTime);

        this.warmBus.connect(lowShelf);
        lowShelf.connect(midPresence);
        midPresence.connect(compressor);

        this.warmBus.connect(this.reverbSend);
        this.reverbSend.connect(convolver);
        convolver.connect(compressor);

        compressor.connect(this.masterGain);
        this.masterGain.connect(this.ctx.destination);
      }

      if (this.ctx.state === 'suspended') {
        await this.ctx.resume();
      }

      // iOS Safari unlock: play a silent 1-sample buffer inside user gesture
      try {
        const silentBuf = this.ctx.createBuffer(1, 1, 22050);
        const silentSrc = this.ctx.createBufferSource();
        silentSrc.buffer = silentBuf;
        silentSrc.connect(this.ctx.destination);
        silentSrc.start(0);
      } catch {
        // Safe to ignore if already unlocked
      }

      const now = this.ctx.currentTime;
      if (this.masterGain) {
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(0.0001, now);
        this.masterGain.gain.linearRampToValueAtTime(TARGET_VOLUME, now + FADE_IN_SECONDS);
      }

      this.isPlaying = true;
      this.isMuted = false;
      this.stepIndex = 0;
      this.startSynthLoop();
      return true;
    } catch {
      return false;
    }
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;

    if (this.customAudioEl) {
      if (this.customFadeRaf !== null) {
        cancelAnimationFrame(this.customFadeRaf);
        this.customFadeRaf = null;
      }
      this.customAudioEl.muted = muted;
      if (!muted && this.isPlaying) {
        this.customAudioEl.volume = TARGET_VOLUME;
      }
    }

    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setTargetAtTime(muted ? 0.0001 : TARGET_VOLUME, now, 0.12);
    }
  }

  public toggleMute(): boolean {
    if (!this.isPlaying) {
      void this.start();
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
      hasCustomAudio: Boolean(this.customAudioEl),
    };
  }

  public stopAll() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.customFadeRaf !== null) {
      cancelAnimationFrame(this.customFadeRaf);
      this.customFadeRaf = null;
    }
    if (this.customAudioEl) {
      this.customAudioEl.pause();
      this.customAudioEl.currentTime = 0;
    }
    if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(0.0001, now);
    }
    this.isPlaying = false;
  }

  private fadeCustomAudio(targetVolume: number, durationMs: number) {
    if (!this.customAudioEl) return;
    const startTime = performance.now();
    const audio = this.customAudioEl;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      if (!this.isMuted) {
        audio.volume = targetVolume * progress;
      }
      if (progress < 1 && this.isPlaying) {
        this.customFadeRaf = requestAnimationFrame(tick);
      } else {
        this.customFadeRaf = null;
      }
    };
    this.customFadeRaf = requestAnimationFrame(tick);
  }

  private startSynthLoop() {
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
    }

    const stepMs = 540; // Slow, unhurried, intimate ballad tempo (~55 BPM)
    this.playStep(this.stepIndex);
    this.stepIndex = (this.stepIndex + 1) % MELODY_STEPS.length;

    this.loopTimer = window.setInterval(() => {
      if (!this.isPlaying || !this.ctx || !this.warmBus) return;
      this.playStep(this.stepIndex);
      this.stepIndex = (this.stepIndex + 1) % MELODY_STEPS.length;
    }, stepMs);
  }

  private playStep(step: number) {
    if (!this.ctx || !this.warmBus) return;
    const now = this.ctx.currentTime;
    const barIdx = Math.floor(step / 8) % PROGRESSION.length;
    const bar = PROGRESSION[barIdx];

    const { voices } = MOBILE_WARM_MASTERING;

    // Deep warm bass + rolled velvety Rhodes chord on downbeat of each bar
    if (step % 8 === 0) {
      this.playWarmBass(bar.bass, now, 4.3, voices.bassPeak);
      bar.pad.forEach((freq, idx) => {
        // Gentle strum/roll like warm hands on a Rhodes keyboard
        this.playVelvetRhodes(freq, now + idx * 0.085, 4.2, voices.rhodesPeak);
      });
    }

    // Soft nylon-guitar fingerpicked accompaniment on gentle beats
    if (step % 2 === 1) {
      const arpNote = bar.arp[Math.floor(step / 2) % bar.arp.length];
      const humanOffset = (Math.random() - 0.5) * 0.022;
      this.playWarmNylonPluck(arpNote, Math.max(now, now + humanOffset), 2.1, voices.nylonPeak);
    }

    // Intimate felt-piano melody in warm mid register
    const melodyFreq = MELODY_STEPS[step];
    if (melodyFreq) {
      const humanOffset = (Math.random() - 0.5) * 0.018;
      this.playFeltPianoNote(melodyFreq, Math.max(now, now + humanOffset), 2.4, voices.feltPianoPeak);
    }
  }

  private playWarmBass(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.warmBus) return;
    const osc = this.ctx.createOscillator();
    const harmonic = this.ctx.createOscillator();
    const harmonicGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    // Subtle octave-up warm overtone so bass remains clearly felt on iPhone speakers
    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * 2, startTime);
    harmonicGain.gain.setValueAtTime(MOBILE_WARM_MASTERING.voices.bassHarmonicRatio, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(MOBILE_WARM_MASTERING.voices.bassLowpassHz, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.16);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmBus);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.08);
    harmonic.stop(startTime + duration + 0.08);
  }

  private playVelvetRhodes(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.warmBus) return;
    // Slight analog chorusing detune (+3.5 cents / -3.5 cents) for rich warm width
    const oscA = this.ctx.createOscillator();
    const oscB = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    oscA.type = 'sine';
    oscA.frequency.setValueAtTime(freq, startTime);
    oscA.detune.setValueAtTime(-3.5, startTime);

    oscB.type = 'triangle';
    oscB.frequency.setValueAtTime(freq, startTime);
    oscB.detune.setValueAtTime(3.5, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(MOBILE_WARM_MASTERING.voices.rhodesLowpassHz, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.28);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    oscA.connect(filter);
    oscB.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmBus);

    oscA.start(startTime);
    oscB.start(startTime);
    oscA.stop(startTime + duration + 0.08);
    oscB.stop(startTime + duration + 0.08);
  }

  private playWarmNylonPluck(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.warmBus) return;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);

    // Nylon string envelope: clear cozy attack, mellow warm filter decay
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(MOBILE_WARM_MASTERING.voices.nylonStartHz, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      MOBILE_WARM_MASTERING.voices.nylonEndHz,
      startTime + duration * 0.72
    );

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmBus);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.06);
  }

  private playFeltPianoNote(freq: number, startTime: number, duration: number, peak: number) {
    if (!this.ctx || !this.warmBus) return;
    const fundamental = this.ctx.createOscillator();
    const warmSub = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    fundamental.type = 'triangle';
    fundamental.frequency.setValueAtTime(freq, startTime);

    // Soft octave-below body resonance (classic felt piano warmth!)
    warmSub.type = 'sine';
    warmSub.frequency.setValueAtTime(freq * 0.5, startTime);

    const subGain = this.ctx.createGain();
    subGain.gain.setValueAtTime(MOBILE_WARM_MASTERING.voices.feltPianoSubGain, startTime);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(MOBILE_WARM_MASTERING.voices.feltPianoStartHz, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      MOBILE_WARM_MASTERING.voices.feltPianoEndHz,
      startTime + duration * 0.8
    );

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peak, startTime + 0.045);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    fundamental.connect(filter);
    warmSub.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(this.warmBus);

    fundamental.start(startTime);
    warmSub.start(startTime);
    fundamental.stop(startTime + duration + 0.08);
    warmSub.stop(startTime + duration + 0.08);
  }
}

export const musicEngine = new MusicEngine();
