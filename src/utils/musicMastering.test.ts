import test from 'node:test';
import assert from 'node:assert/strict';
import { MOBILE_WARM_MASTERING, clampGain } from './musicMastering';

test('mobile warm mastering profile targets audible 30%-50% phone volume without clipping', () => {
  assert.ok(
    MOBILE_WARM_MASTERING.targetVolume >= 0.85 && MOBILE_WARM_MASTERING.targetVolume <= 1.0,
    'Master output volume should sit high enough for 30%-50% phone volume while staying <= 1.0'
  );
  assert.ok(
    MOBILE_WARM_MASTERING.fadeInSeconds >= 1.0 && MOBILE_WARM_MASTERING.fadeInSeconds <= 2.2,
    'Fade-in should be smooth yet responsive on first tap'
  );
});

test('warm EQ and filter cutoffs stay clear on small speakers without harsh highs', () => {
  assert.ok(
    MOBILE_WARM_MASTERING.masterLowpassHz >= 1800 && MOBILE_WARM_MASTERING.masterLowpassHz <= 2800,
    'Master low-pass should open warmth for smartphone speakers without becoming shrill'
  );
  assert.ok(
    MOBILE_WARM_MASTERING.midPresenceHz >= 600 && MOBILE_WARM_MASTERING.midPresenceHz <= 1200,
    'Mid presence boost should target the smartphone speaker clarity sweet spot'
  );
  assert.ok(MOBILE_WARM_MASTERING.midPresenceDb > 0 && MOBILE_WARM_MASTERING.midPresenceDb <= 4);
  assert.ok(MOBILE_WARM_MASTERING.voices.bassHarmonicRatio > 0 && MOBILE_WARM_MASTERING.voices.bassHarmonicRatio <= 0.5);
});

test('safety compressor parameters stay within valid Web Audio DynamicsCompressor bounds', () => {
  const { threshold, knee, ratio, attack, release } = MOBILE_WARM_MASTERING.compressor;
  assert.ok(threshold >= -30 && threshold <= -10);
  assert.ok(knee >= 0 && knee <= 40);
  assert.ok(ratio >= 2 && ratio <= 12);
  assert.ok(attack > 0 && attack <= 0.1);
  assert.ok(release >= 0.05 && release <= 1);
});

test('clampGain bounds invalid and extreme gain values safely', () => {
  assert.equal(clampGain(1.5), 1);
  assert.equal(clampGain(-0.2), 0.0001);
  assert.equal(clampGain(Number.NaN), 0.0001);
  assert.equal(clampGain(0.92), 0.92);
});
