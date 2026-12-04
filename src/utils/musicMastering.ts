import type { SceneId } from '../types/story';

export const DEFAULT_TRACK_URL = '/assets/aistudio/music_ea41ca58.mp3';

export interface SceneAudioPoint {
  gain: number;
  rampSeconds: number;
}

/**
 * Emotional crescendo across all 7 scenes:
 * - Starts clearly audible even at 30%-50% iPhone 15 volume (0.42 -> 0.52 after leveling makeup)
 * - Smoothly builds scene by scene so each moment feels noticeably fuller and warmer
 * - Peaks at the heartfelt 20th birthday letter (Scene 4) and blooming bouquet finale (Scene 5)
 */
export const SCENE_AUDIO_CURVE: Record<SceneId, SceneAudioPoint> = {
  '0': { gain: 0.62, rampSeconds: 1.8 },
  '1': { gain: 0.78, rampSeconds: 2.2 },
  '2': { gain: 0.98, rampSeconds: 2.0 },
  '3': { gain: 1.2, rampSeconds: 2.0 },
  '3B': { gain: 1.42, rampSeconds: 2.0 },
  '4': { gain: 1.68, rampSeconds: 2.2 },
  '5': { gain: 1.95, rampSeconds: 2.2 },
};

export interface AudioMasteringProfile {
  targetVolume: number;
  fadeInSeconds: number;
  initialFadeStartGain: number;
  mp3MakeupGain: number;
  masterLowpassHz: number;
  masterLowpassQ: number;
  lowMidShelfHz: number;
  lowMidShelfDb: number;
  midPresenceHz: number;
  midPresenceQ: number;
  midPresenceDb: number;
  reverbSendGain: number;
  compressor: {
    threshold: number;
    knee: number;
    ratio: number;
    attack: number;
    release: number;
  };
  safetyLimiter: {
    threshold: number;
    knee: number;
    ratio: number;
    attack: number;
    release: number;
  };
  voices: {
    bassPeak: number;
    bassHarmonicRatio: number;
    bassLowpassHz: number;
    rhodesPeak: number;
    rhodesLowpassHz: number;
    nylonPeak: number;
    nylonStartHz: number;
    nylonEndHz: number;
    feltPianoPeak: number;
    feltPianoSubGain: number;
    feltPianoStartHz: number;
    feltPianoEndHz: number;
  };
}

/**
 * Warm mobile-speaker mastering profile tuned for iPhone 15 speakers at 30%-50% volume:
 * - Pre-leveling compressor + strong makeup gain (3.2x) lifts quiet solo-piano MP3 passages
 * - Scene gain stage sits AFTER the leveling compressor so the gradual swell across scenes is clear
 * - Fast brickwall safety limiter at -1.2 dB prevents digital clipping even at Scene 5 peak (1.95x)
 */
export const MOBILE_WARM_MASTERING: AudioMasteringProfile = {
  targetVolume: 0.96,
  fadeInSeconds: 2.2,
  initialFadeStartGain: 0.38,
  mp3MakeupGain: 3.2,
  masterLowpassHz: 2400,
  masterLowpassQ: 0.65,
  lowMidShelfHz: 220,
  lowMidShelfDb: 2.2,
  midPresenceHz: 1000,
  midPresenceQ: 0.85,
  midPresenceDb: 3.0,
  reverbSendGain: 0.36,
  compressor: {
    threshold: -24,
    knee: 18,
    ratio: 3.5,
    attack: 0.015,
    release: 0.22,
  },
  safetyLimiter: {
    threshold: -1.2,
    knee: 6,
    ratio: 18,
    attack: 0.002,
    release: 0.12,
  },
  voices: {
    bassPeak: 0.38,
    bassHarmonicRatio: 0.34,
    bassLowpassHz: 360,
    rhodesPeak: 0.17,
    rhodesLowpassHz: 940,
    nylonPeak: 0.17,
    nylonStartHz: 1450,
    nylonEndHz: 560,
    feltPianoPeak: 0.34,
    feltPianoSubGain: 0.3,
    feltPianoStartHz: 1600,
    feltPianoEndHz: 680,
  },
};

export function getSceneAudioTarget(scene: SceneId): SceneAudioPoint {
  return SCENE_AUDIO_CURVE[scene] ?? SCENE_AUDIO_CURVE['1'];
}

export function clampGain(value: number, min = 0.0001, max = 3.0): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
