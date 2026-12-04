import type { CustomOverrides, PhotoMemory, SceneId, StoryContent } from '../types/story';

export const SCENE_ORDER: readonly SceneId[] = ['0', '1', '2', '3', '3B', '4', '5'];

export function getSceneIndex(scene: SceneId): number {
  return SCENE_ORDER.indexOf(scene);
}

export function getNextScene(current: SceneId): SceneId {
  const index = getSceneIndex(current);
  if (index < 0 || index >= SCENE_ORDER.length - 1) {
    return '0';
  }
  return SCENE_ORDER[index + 1];
}

export function getSceneProgress(current: SceneId): {
  stepNumber: number;
  totalSteps: number;
  percent: number;
} {
  const index = Math.max(0, getSceneIndex(current));
  const totalSteps = SCENE_ORDER.length;
  const stepNumber = index + 1;
  const percent = Math.round((stepNumber / totalSteps) * 100);
  return { stepNumber, totalSteps, percent };
}

export function wrapSlideIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}

export function revealNextTimelineCount(currentVisible: number, total: number): number {
  if (total <= 0) return 0;
  return Math.min(total, Math.max(1, currentVisible + 1));
}

export function parseInitialSceneFromSearch(search: string): SceneId {
  const params = new URLSearchParams(search);
  const rawScene = params.get('scene');
  if (rawScene) {
    const normalized = rawScene.toUpperCase() as SceneId;
    if (SCENE_ORDER.includes(normalized)) {
      return normalized;
    }
  }
  if (params.get('autostart') === '1') {
    return '1';
  }
  return '0';
}

function applyPhotoOverrides(photo: PhotoMemory, overrides?: CustomOverrides): PhotoMemory {
  if (!overrides) return photo;
  const customImageUrl = overrides.customPhotos?.[photo.id];
  const customCaption = overrides.customCaptions?.[photo.id];
  return {
    ...photo,
    customImageUrl: customImageUrl && customImageUrl.trim() ? customImageUrl : photo.customImageUrl,
    caption: customCaption && customCaption.trim() ? customCaption.trim() : photo.caption,
  };
}

export function mergeStoryContent(
  base: StoryContent,
  overrides?: CustomOverrides | null
): StoryContent {
  if (!overrides) return base;

  const recipientName = overrides.recipientName?.trim() || base.recipientName;
  return {
    ...base,
    recipientName,
    scene1Text: overrides.scene1Text?.trim() || base.scene1Text,
    scene2Text: overrides.scene2Text?.trim() || base.scene2Text,
    scene3Text: overrides.scene3Text?.trim() || base.scene3Text,
    scene1Photo: applyPhotoOverrides(base.scene1Photo, overrides),
    scene2Photos: base.scene2Photos.map((p) => applyPhotoOverrides(p, overrides)),
    scene3Photo: applyPhotoOverrides(base.scene3Photo, overrides),
    scene3BPhotos: base.scene3BPhotos.map((p) => applyPhotoOverrides(p, overrides)),
  };
}
