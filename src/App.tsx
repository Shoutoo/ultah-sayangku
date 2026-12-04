import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_STORY } from './data/defaultStory';
import type { SceneId } from './types/story';
import { musicEngine } from './utils/musicEngine';
import {
  getNextScene,
  getSceneProgress,
  parseInitialSceneFromSearch,
} from './utils/storyFlow';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { Scene0Opening } from './components/scenes/Scene0Opening';
import { Scene1FirstMet } from './components/scenes/Scene1FirstMet';
import { Scene2KKNDays } from './components/scenes/Scene2KKNDays';
import { Scene3CloserTimeline } from './components/scenes/Scene3CloserTimeline';
import { Scene3BFunnyGallery } from './components/scenes/Scene3BFunnyGallery';
import { Scene4HeartfeltLetter } from './components/scenes/Scene4HeartfeltLetter';
import { Scene5FlowerBouquet } from './components/scenes/Scene5FlowerBouquet';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [scene, setScene] = useState<SceneId>(() =>
    typeof window !== 'undefined' ? parseInitialSceneFromSearch(window.location.search) : '0'
  );
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [extraPetalBurst, setExtraPetalBurst] = useState(0);

  const story = DEFAULT_STORY;
  const progress = useMemo(() => getSceneProgress(scene), [scene]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    musicEngine.setScene(scene);
  }, [scene, prefersReducedMotion]);

  useEffect(() => {
    musicEngine.preload();
    return () => {
      musicEngine.stopAll();
    };
  }, []);

  const handleStartJourney = async () => {
    setScene('1');
    const started = await musicEngine.start('1');
    if (started) {
      setIsMusicPlaying(true);
      setIsMuted(false);
    }
  };

  const handleAdvance = () => {
    setScene((current) => getNextScene(current));
  };

  const handleReplay = () => {
    setScene('0');
  };

  const handleToggleMute = async () => {
    if (!isMusicPlaying) {
      const started = await musicEngine.start(scene);
      if (started) {
        setIsMusicPlaying(true);
        setIsMuted(false);
      }
      return;
    }
    const nextMuted = musicEngine.toggleMute();
    setIsMuted(nextMuted);
  };

  const audioButtonLabel = !isMusicPlaying
    ? 'Putar musik pengiring'
    : isMuted
      ? 'Nyalakan suara musik'
      : 'Matikan suara musik';

  return (
    <div
      data-scene={scene}
      className="relative min-h-[100dvh] w-full flex flex-col text-[#332320] overflow-x-clip"
    >
      <AmbientBackdrop scene={scene} extraPetalBurst={extraPetalBurst} />

      {/* Minimal warm rose-gold hairline progress bar */}
      <div
        className="fixed top-0 left-0 right-0 z-40 h-[3px] bg-[#E8DAD0]"
        role="progressbar"
        aria-label="Progres cerita ulang tahun"
        aria-valuenow={progress.stepNumber}
        aria-valuemin={1}
        aria-valuemax={progress.totalSteps}
      >
        <motion.div
          className="h-full bg-gradient-to-r from-[#C49363] to-[#9B4A56]"
          initial={false}
          animate={{ width: `${progress.percent}%` }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* Floating top-right audio control respecting iPhone 15 safe area */}
      <header
        className="fixed right-3.5 sm:right-5 z-40 flex items-center"
        style={{ top: 'max(0.875rem, env(safe-area-inset-top))' }}
      >
        <button
          type="button"
          onClick={() => void handleToggleMute()}
          aria-label={audioButtonLabel}
          aria-pressed={isMusicPlaying && !isMuted}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3.5 rounded-full bg-[#FFFDF9]/92 backdrop-blur-md text-[#332320] border border-[#DFCFC3] shadow-xs hover:bg-[#FFFDF9] hover:border-[#9B4A56] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors"
        >
          {isMusicPlaying && !isMuted ? (
            <>
              <Volume2 className="w-4 h-4 text-[#9B4A56] shrink-0" aria-hidden="true" />
              <span className="flex items-end gap-0.5 h-3.5" aria-hidden="true">
                <span className="animate-sound-bar w-0.5 h-full rounded-full bg-[#C49363]" />
                <span
                  className="animate-sound-bar w-0.5 h-full rounded-full bg-[#9B4A56]"
                  style={{ animationDelay: '0.22s' }}
                />
                <span
                  className="animate-sound-bar w-0.5 h-full rounded-full bg-[#C49363]"
                  style={{ animationDelay: '0.44s' }}
                />
              </span>
            </>
          ) : (
            <VolumeX className="w-4 h-4 text-[#826961] shrink-0" aria-hidden="true" />
          )}
        </button>
      </header>

      {/* Main Story Stage */}
      <main
        className="relative z-10 flex-1 flex flex-col justify-center pb-6 sm:pt-20 sm:pb-14"
        style={{ paddingTop: 'max(3.75rem, calc(env(safe-area-inset-top) + 2.75rem))' }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={scene}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -14 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.54, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {scene === '0' && (
              <Scene0Opening
                title={story.openingTitle}
                recipientName={story.recipientName}
                onStart={() => void handleStartJourney()}
              />
            )}

            {scene === '1' && (
              <Scene1FirstMet
                title={story.scene1Title}
                text={story.scene1Text}
                photo={story.scene1Photo}
                onNext={handleAdvance}
              />
            )}

            {scene === '2' && (
              <Scene2KKNDays
                title={story.scene2Title}
                text={story.scene2Text}
                photos={story.scene2Photos}
                onNext={handleAdvance}
              />
            )}

            {scene === '3' && (
              <Scene3CloserTimeline
                title={story.scene3Title}
                text={story.scene3Text}
                photo={story.scene3Photo}
                timeline={story.timeline}
                onNext={handleAdvance}
              />
            )}

            {scene === '3B' && (
              <Scene3BFunnyGallery
                title={story.scene3BTitle}
                photos={story.scene3BPhotos}
                onNext={handleAdvance}
              />
            )}

            {scene === '4' && (
              <Scene4HeartfeltLetter
                paragraphs={story.letterParagraphs}
                signOff={story.letterSignOff}
                onNext={handleAdvance}
              />
            )}

            {scene === '5' && (
              <Scene5FlowerBouquet
                message={story.scene5Message}
                onReplay={handleReplay}
                onPetalShower={() => setExtraPetalBurst((c) => c + 1)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="relative z-10 text-center text-xs font-medium text-[#8C726B]"
        style={{ paddingBottom: 'max(1.25rem, calc(env(safe-area-inset-bottom) + 0.5rem))' }}
      >
        <span>
          {progress.stepNumber} / {progress.totalSteps}
        </span>
      </footer>
    </div>
  );
}
