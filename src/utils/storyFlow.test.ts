import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SCENE_ORDER,
  getNextScene,
  getSceneIndex,
  getSceneProgress,
  mergeStoryContent,
  parseInitialSceneFromSearch,
  revealNextTimelineCount,
  wrapSlideIndex,
} from './storyFlow';
import { DEFAULT_STORY } from '../data/defaultStory';

test('scene order advances strictly from Scene 0 through 3B to 5 and loops back on replay', () => {
  assert.deepEqual([...SCENE_ORDER], ['0', '1', '2', '3', '3B', '4', '5']);
  assert.equal(getNextScene('0'), '1');
  assert.equal(getNextScene('1'), '2');
  assert.equal(getNextScene('2'), '3');
  assert.equal(getNextScene('3'), '3B');
  assert.equal(getNextScene('3B'), '4');
  assert.equal(getNextScene('4'), '5');
  assert.equal(getNextScene('5'), '0');
});

test('scene progress calculates step numbers and percentage accurately', () => {
  assert.equal(getSceneIndex('0'), 0);
  assert.deepEqual(getSceneProgress('0'), { stepNumber: 1, totalSteps: 7, percent: 14 });
  assert.deepEqual(getSceneProgress('3B'), { stepNumber: 5, totalSteps: 7, percent: 71 });
  assert.deepEqual(getSceneProgress('5'), { stepNumber: 7, totalSteps: 7, percent: 100 });
});

test('slideshow index wraps smoothly forward and backward', () => {
  assert.equal(wrapSlideIndex(0, 1, 3), 1);
  assert.equal(wrapSlideIndex(2, 1, 3), 0);
  assert.equal(wrapSlideIndex(0, -1, 3), 2);
  assert.equal(wrapSlideIndex(1, -1, 3), 0);
  assert.equal(wrapSlideIndex(0, 1, 0), 0);
});

test('timeline reveal clamps safely at total count', () => {
  assert.equal(revealNextTimelineCount(1, 4), 2);
  assert.equal(revealNextTimelineCount(3, 4), 4);
  assert.equal(revealNextTimelineCount(4, 4), 4);
  assert.equal(revealNextTimelineCount(0, 0), 0);
});

test('URL search parser supports direct scene deep-links and autostart query param', () => {
  assert.equal(parseInitialSceneFromSearch(''), '0');
  assert.equal(parseInitialSceneFromSearch('?autostart=1'), '1');
  assert.equal(parseInitialSceneFromSearch('?scene=3b'), '3B');
  assert.equal(parseInitialSceneFromSearch('?scene=5'), '5');
  assert.equal(parseInitialSceneFromSearch('?scene=invalid'), '0');
});

test('mergeStoryContent applies custom photos and captions without mutating defaults', () => {
  const merged = mergeStoryContent(DEFAULT_STORY, {
    scene1Text: 'Pertemuan paling nggak terduga di balai desa.',
    customPhotos: {
      'kkn-first': 'data:image/png;base64,abc',
    },
    customCaptions: {
      'funny-1': 'Muka kaget difoto diem-diem',
    },
  });

  assert.equal(merged.scene1Text, 'Pertemuan paling nggak terduga di balai desa.');
  assert.equal(merged.scene1Photo.customImageUrl, 'data:image/png;base64,abc');
  assert.equal(merged.scene3BPhotos[0].caption, 'Muka kaget difoto diem-diem');
  assert.equal(DEFAULT_STORY.scene1Photo.customImageUrl, undefined);
});

test('all story photo slots reference real uploaded local assets', () => {
  const allPhotos = [
    DEFAULT_STORY.scene1Photo,
    ...DEFAULT_STORY.scene2Photos,
    DEFAULT_STORY.scene3Photo,
    ...DEFAULT_STORY.scene3BPhotos,
  ];
  assert.equal(allPhotos.length, 13);
  for (const photo of allPhotos) {
    assert.ok(
      photo.imageUrl?.startsWith('/assets/aistudio/'),
      `Expected local uploaded photo path for ${photo.id}`
    );
  }
});
