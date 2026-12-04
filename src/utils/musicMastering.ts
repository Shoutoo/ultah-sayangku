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
  '0': { gain: 0.42, rampSeconds: 2.0 },
  '1': { gain: 0.52, rampSeconds: 2.4 },
  '2': { gain: 0.66, rampSeconds: 2.2 },
  '3': { gain: 0.8, rampSeconds: 2.2 },
  '3B': { gain: 0.92, rampSeconds: 2.0 },
  '4': { gain: 1.08, rampSeconds: 2.4 },
  '5': { gain: 1.22, rampSeconds: 2.4 },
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
 * - Pre-leveling compressor + makeup gain keeps gentle solo-piano passages clearly audible
 * - Scene gain stage sits AFTER the leveling compressor so the gradual swell across scenes is preserved
 * - Transparent safety limiter at -2 dB prevents clipping even at the Scene 5 climax
 */
export const MOBILE_WARM_MASTERING: AudioMasteringProfile = {
  targetVolume: 0.92,
  fadeInSeconds: 2.4,
  initialFadeStartGain: 0.18,
  mp3MakeupGain: 1.38,
  masterLowpassHz: 2200,
  masterLowpassQ: 0.65,
  lowMidShelfHz: 220,
  lowMidShelfDb: 1.8,
  midPresenceHz: 900,
  midPresenceQ: 0.85,
  midPresenceDb: 2.2,
  reverbSendGain: 0.36,
  compressor: {
    threshold: -20,
    knee: 16,
    ratio: 3.2,
    attack: 0.018,
    release: 0.24,
  },
  safetyLimiter: {
    threshold: -2,
    knee: 6,
    ratio: 12,
    attack: 0.003,
    release: 0.12,
  },
  voices: {
    bassPeak: 0.34,
    bassHarmonicRatio: 0.32,
    bassLowpassHz: 340,
    rhodesPeak: 0.145,
    rhodesLowpassHz: 880,
    nylonPeak: 0.14,
    nylonStartHz: 1350,
    nylonEndHz: 520,
    feltPianoPeak: 0.28,
    feltPianoSubGain: 0.28,
    feltPianoStartHz: 1450,
    feltPianoEndHz: 620,
  },
};

export function getSceneAudioTarget(scene: SceneId): SceneAudioPoint {
  return SCENE_AUDIO_CURVE[scene] ?? SCENE_AUDIO_CURVE['1'];
}

export function clampGain(value: number, min = 0.0001, max = 1.5): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
