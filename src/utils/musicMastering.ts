export interface AudioMasteringProfile {
  targetVolume: number;
  fadeInSeconds: number;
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
 * - Preserves cozy analog warmth (smooth roll-off above 2.2kHz, never shrill)
 * - Adds gentle low-mid & mid-range presence where phone speakers project clearly
 * - Applies soft glue compression/limiting so quiet notes stay audible without clipping
 */
export const MOBILE_WARM_MASTERING: AudioMasteringProfile = {
  targetVolume: 0.92,
  fadeInSeconds: 1.8,
  masterLowpassHz: 2200,
  masterLowpassQ: 0.65,
  lowMidShelfHz: 220,
  lowMidShelfDb: 2.5,
  midPresenceHz: 850,
  midPresenceQ: 0.9,
  midPresenceDb: 2.8,
  reverbSendGain: 0.36,
  compressor: {
    threshold: -18,
    knee: 16,
    ratio: 4,
    attack: 0.015,
    release: 0.22,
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

export function clampGain(value: number, min = 0.0001, max = 1): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}
