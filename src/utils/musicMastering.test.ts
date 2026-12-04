import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_TRACK_URL,
  MOBILE_WARM_MASTERING,
  SCENE_AUDIO_CURVE,
  clampGain,
  getSceneAudioTarget,
} from './musicMastering';
import { SCENE_ORDER } from './storyFlow';

test('default soundtrack points to the uploaded MP3 file in public assets', () => {
  assert.equal(DEFAULT_TRACK_URL, '/assets/aistudio/music_ea41ca58.mp3');
  const filePath = path.resolve(process.cwd(), 'public', DEFAULT_TRACK_URL.replace(/^\/+/, ''));
  assert.equal(fs.existsSync(filePath), true, 'Uploaded MP3 file must exist in public/assets/aistudio/');
});

test('scene volume curve grows monotonically from opening to finale with clearly audible steps', () => {
  for (let i = 1; i < SCENE_ORDER.length; i++) {
    const prev = getSceneAudioTarget(SCENE_ORDER[i - 1]);
    const curr = getSceneAudioTarget(SCENE_ORDER[i]);
    assert.ok(
      curr.gain > prev.gain,
      `Expected scene ${SCENE_ORDER[i]} gain (${curr.gain}) to be louder than scene ${SCENE_ORDER[i - 1]} (${prev.gain})`
    );
    assert.ok(
      curr.rampSeconds >= 1.5 && curr.rampSeconds <= 3.0,
      `Scene ${SCENE_ORDER[i]} transition ramp (${curr.rampSeconds}s) should feel smooth and audible`
    );
  }

  const opening = SCENE_AUDIO_CURVE['0'].gain;
  const finale = SCENE_AUDIO_CURVE['5'].gain;
  assert.ok(opening >= 0.38, 'Opening level must stay audible at 30%-50% iPhone speaker volume');
  assert.ok(
    finale / opening >= 2.5,
    'Total crescendo from Scene 0 to Scene 5 should be clearly noticeable (>= 2.5x gain)'
  );
});

test('pre-leveling compressor, makeup gain, and safety limiter stay within safe Web Audio bounds', () => {
  assert.ok(MOBILE_WARM_MASTERING.mp3MakeupGain >= 2.5 && MOBILE_WARM_MASTERING.mp3MakeupGain <= 4.5);
  assert.ok(MOBILE_WARM_MASTERING.midPresenceHz >= 600 && MOBILE_WARM_MASTERING.midPresenceHz <= 1200);

  const { threshold, knee, ratio, attack, release } = MOBILE_WARM_MASTERING.compressor;
  assert.ok(threshold >= -30 && threshold <= -10);
  assert.ok(knee >= 0 && knee <= 40);
  assert.ok(ratio >= 2 && ratio <= 12);
  assert.ok(attack > 0 && attack <= 0.1);
  assert.ok(release >= 0.05 && release <= 1);

  const limiter = MOBILE_WARM_MASTERING.safetyLimiter;
  assert.ok(limiter.threshold >= -6 && limiter.threshold <= -0.5);
  assert.ok(limiter.ratio >= 8 && limiter.ratio <= 20);
});

test('clampGain bounds invalid and extreme gain values safely', () => {
  assert.equal(clampGain(4.5), 3.0);
  assert.equal(clampGain(-0.2), 0.0001);
  assert.equal(clampGain(Number.NaN), 0.0001);
  assert.equal(clampGain(1.95), 1.95);
});
