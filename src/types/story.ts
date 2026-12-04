export type SceneId = '0' | '1' | '2' | '3' | '3B' | '4' | '5';

export type IllustrationKey =
  | 'sambirejo-first'
  | 'kkn-work'
  | 'kkn-laugh'
  | 'kkn-sunset'
  | 'funny-1'
  | 'funny-2'
  | 'funny-3'
  | 'funny-4'
  | 'funny-5'
  | 'funny-6';

export interface PhotoMemory {
  id: string;
  caption: string;
  dateLabel: string;
  note?: string;
  illustrationKey: IllustrationKey;
  imageUrl?: string;
  customImageUrl?: string;
  /** CSS object-position value for optimal portrait framing (e.g. "50% 22%") */
  objectPosition?: string;
  /** Optional zoom factor to crop screenshot borders cleanly */
  imageScale?: number;
  tiltDeg: number;
  sticker: 'flower' | 'star' | 'heart' | 'ribbon';
}

export interface TimelineStep {
  id: string;
  stage: string;
  title: string;
  detail: string;
  badgeText: string;
}

export interface StoryContent {
  recipientName: string;
  openingTitle: string;
  openingPhotoUrl: string;
  scene1Title: string;
  scene1Text: string;
  scene1Photo: PhotoMemory;
  scene2Title: string;
  scene2Text: string;
  scene2Photos: PhotoMemory[];
  scene3Title: string;
  scene3Text: string;
  scene3Photo: PhotoMemory;
  timeline: TimelineStep[];
  scene3BTitle: string;
  scene3BPhotos: PhotoMemory[];
  letterParagraphs: string[];
  letterSignOff: string;
  scene5Message: string;
}

export interface CustomOverrides {
  recipientName?: string;
  scene1Text?: string;
  scene2Text?: string;
  scene3Text?: string;
  customPhotos?: Record<string, string>;
  customCaptions?: Record<string, string>;
  customAudioName?: string;
}
