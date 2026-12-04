import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { PhotoMemory } from '../../types/story';
import { wrapSlideIndex } from '../../utils/storyFlow';
import { PolaroidCard } from '../PolaroidCard';
import { StoryButton } from '../StoryButton';

interface Scene2KKNDaysProps {
  title: string;
  text: string;
  photos: PhotoMemory[];
  onNext: () => void;
}

export function Scene2KKNDays({ title, text, photos, onNext }: Scene2KKNDaysProps) {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [autoPaused, setAutoPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const safePhotos = photos.length > 0 ? photos : [];
  const activePhoto = safePhotos[slideIndex] ?? safePhotos[0];

  useEffect(() => {
    if (prefersReducedMotion || autoPaused || safePhotos.length <= 1) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => wrapSlideIndex(prev, 1, safePhotos.length));
    }, 4600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion, autoPaused, safePhotos.length]);

  const handleStep = (delta: number) => {
    setAutoPaused(true);
    setSlideIndex((prev) => wrapSlideIndex(prev, delta, safePhotos.length));
  };

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 38) {
      handleStep(diff < 0 ? 1 : -1);
    }
  };

  return (
    <section
      aria-labelledby="scene-2-heading"
      className="mx-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-8 lg:gap-12 px-5 py-2 sm:py-8"
    >
      {/* Polaroid Slideshow with iPhone thumb-swipe support */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative w-full max-w-[268px] sm:max-w-md min-h-[280px] sm:min-h-[390px] flex items-center justify-center touch-pan-y"
        >
          <AnimatePresence mode="wait">
            {activePhoto && (
              <motion.div
                key={activePhoto.id}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 24, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, x: -24, scale: 0.97 }}
                transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
                className="w-full"
              >
                <PolaroidCard photo={activePhoto} aspectClass="aspect-[4/3.6] sm:aspect-[4/4.2]" />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Accessible Slideshow Controls */}
        {safePhotos.length > 1 && (
          <div className="mt-3 sm:mt-5 flex items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Foto sebelumnya"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-[#FFFDF9] text-[#332320] border border-[#DFCFC3] shadow-xs hover:bg-[#F5EBE3] hover:border-[#A6535F] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-1.5" role="tablist" aria-label="Pilih foto kenangan">
              {safePhotos.map((item, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Tampilkan foto ${idx + 1} dari ${safePhotos.length}`}
                    onClick={() => {
                      setAutoPaused(true);
                      setSlideIndex(idx);
                    }}
                    className="min-h-[44px] px-2 flex items-center justify-center cursor-pointer focus-visible:outline-none"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all ${
                        isActive ? 'w-7 bg-[#9B4A56]' : 'w-2 bg-[#D9C2B4] hover:bg-[#B88688]'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Foto berikutnya"
              className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-[#FFFDF9] text-[#332320] border border-[#DFCFC3] shadow-xs hover:bg-[#F5EBE3] hover:border-[#A6535F] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>

      {/* Narrative Copy & CTA */}
      <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          hari-hari di KKN · {slideIndex + 1}/{safePhotos.length}
        </p>

        <h1
          id="scene-2-heading"
          className="mt-1.5 sm:mt-2.5 font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#332320]"
        >
          {title}
        </h1>

        <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-base font-normal leading-relaxed text-[#57423D] max-w-lg">
          {text}
        </p>

        {activePhoto?.note && (
          <p className="mt-2.5 sm:mt-3.5 font-display italic text-[13.5px] sm:text-base text-[#826961] max-w-md">
            “{activePhoto.note}”
          </p>
        )}

        <div className="mt-5 sm:mt-8 w-full sm:w-auto">
          <StoryButton label="Lanjut ya" onClick={onNext} />
        </div>
      </div>
    </section>
  );
}
