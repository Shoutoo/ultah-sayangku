import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotoMemory } from '../../types/story';
import { wrapSlideIndex } from '../../utils/storyFlow';
import { PolaroidCard } from '../PolaroidCard';
import { StoryButton } from '../StoryButton';

interface Scene3BFunnyGalleryProps {
  title: string;
  photos: PhotoMemory[];
  onNext: () => void;
}

export function Scene3BFunnyGallery({
  title,
  photos,
  onNext,
}: Scene3BFunnyGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [modalImgError, setModalImgError] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const activePhoto = activeIndex !== null ? photos[activeIndex] ?? null : null;
  const activeSrc = activePhoto ? activePhoto.customImageUrl || activePhoto.imageUrl : undefined;

  useEffect(() => {
    setModalImgError(false);
  }, [activeIndex]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : wrapSlideIndex(prev, 1, photos.length)));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev === null ? null : wrapSlideIndex(prev, -1, photos.length)));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, photos.length]);

  const handleModalTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleModalTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null || activeIndex === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) > 38) {
      setActiveIndex(wrapSlideIndex(activeIndex, diff < 0 ? 1 : -1, photos.length));
    }
  };

  return (
    <section
      aria-labelledby="scene-3b-heading"
      className="mx-auto w-full max-w-6xl px-3.5 sm:px-6 py-2 sm:py-6"
    >
      <div className="text-center max-w-2xl mx-auto px-1">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          koleksi foto kita
        </p>
        <h1
          id="scene-3b-heading"
          className="mt-1.5 font-display text-[1.55rem] sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#332320]"
        >
          {title}
        </h1>
        <p className="mt-1.5 text-sm sm:text-base font-normal text-[#6B534D]">
          klik aja fotonya kalo mau liat lebih jelas.
        </p>
      </div>

      {/* Warm Woven Linen Archival Photo Wall */}
      <div className="relative mt-5 rounded-2xl sm:rounded-3xl border border-[#DBC6B8] warm-linen-board p-3 sm:p-7 shadow-[0_18px_40px_-20px_rgba(51,35,32,0.22)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
          {photos.map((photo, idx) => (
            <motion.div
              key={photo.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: idx * 0.05 }}
            >
              <PolaroidCard
                photo={photo}
                warmTint
                showPin
                compact
                onClick={() => setActiveIndex(idx)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Next Scene Button */}
      <div className="mt-7 flex justify-center px-1">
        <StoryButton label="Ada yang mau aku bilang" onClick={onNext} />
      </div>

      {/* Warm Editorial Lightbox Modal with iPhone swipe & safe-area fit */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#261916]/72 backdrop-blur-sm p-4"
            style={{
              paddingTop: 'max(1rem, env(safe-area-inset-top))',
              paddingBottom: 'max(1rem, env(safe-area-inset-bottom))',
            }}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              onTouchStart={handleModalTouchStart}
              onTouchEnd={handleModalTouchEnd}
              className="relative w-full max-w-[358px] sm:max-w-lg max-h-[88dvh] overflow-y-auto rounded-2xl bg-[#FFFDF9] border border-[#DFCFC3] p-3.5 sm:p-5 shadow-2xl"
            >
              {/* Header row inside card so close button never clips on 393px iPhone 15 */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
                  {activePhoto.dateLabel} · {activeIndex + 1} / {photos.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Tutup pratinjau foto"
                  className="inline-flex items-center justify-center min-h-[40px] min-w-[40px] rounded-full bg-[#F4EAE1] text-[#332320] hover:bg-[#9B4A56] hover:text-[#FFFDF9] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C49363] transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFE3D8]">
                {activeSrc && !modalImgError ? (
                  <img
                    src={activeSrc}
                    alt={activePhoto.caption}
                    referrerPolicy="no-referrer"
                    onError={() => setModalImgError(true)}
                    className="w-full h-full object-cover"
                    style={{
                      objectPosition: activePhoto.objectPosition ?? '50% 30%',
                      transform: activePhoto.imageScale ? `scale(${activePhoto.imageScale})` : undefined,
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center p-6 text-center font-display italic text-[#6B534D]">
                    {activePhoto.caption}
                  </div>
                )}
              </div>

              <div className="mt-3.5 text-center px-1.5">
                <h2
                  id="lightbox-caption"
                  className="font-display text-lg sm:text-xl font-semibold text-[#332320]"
                >
                  {activePhoto.caption}
                </h2>
                {activePhoto.note && (
                  <p className="mt-1.5 text-sm font-normal text-[#57423D] leading-relaxed">
                    {activePhoto.note}
                  </p>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveIndex(wrapSlideIndex(activeIndex, -1, photos.length))}
                  aria-label="Lihat foto sebelumnya"
                  className="flex-1 inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-xl bg-[#FAF4EE] text-sm font-medium text-[#332320] border border-[#DFCFC3] hover:bg-[#F1E4DA] cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(wrapSlideIndex(activeIndex, 1, photos.length))}
                  aria-label="Lihat foto berikutnya"
                  className="flex-1 inline-flex items-center justify-center gap-1 min-h-[44px] px-3 rounded-xl bg-[#FAF4EE] text-sm font-medium text-[#332320] border border-[#DFCFC3] hover:bg-[#F1E4DA] cursor-pointer whitespace-nowrap"
                >
                  <span>Berikutnya</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
