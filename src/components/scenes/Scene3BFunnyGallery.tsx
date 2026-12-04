import { useEffect, useState } from 'react';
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

  return (
    <section
      aria-labelledby="scene-3b-heading"
      className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-4 sm:py-6"
    >
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          koleksi foto kita
        </p>
        <h1
          id="scene-3b-heading"
          className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#332320]"
        >
          {title}
        </h1>
        <p className="mt-2 text-sm sm:text-base font-normal text-[#6B534D]">
          klik aja fotonya kalo mau liat lebih jelas.
        </p>
      </div>

      {/* Warm Woven Linen Archival Photo Wall */}
      <div className="relative mt-6 rounded-3xl border border-[#DBC6B8] warm-linen-board p-4 sm:p-7 shadow-[0_18px_40px_-20px_rgba(51,35,32,0.22)]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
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
      <div className="mt-8 flex justify-center">
        <StoryButton label="Ada yang mau aku bilang" onClick={onNext} />
      </div>

      {/* Warm Editorial Lightbox Modal */}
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#261916]/70 backdrop-blur-sm p-4"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl bg-[#FFFDF9] border border-[#DFCFC3] p-4 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Tutup pratinjau foto"
                className="absolute -top-3 -right-3 z-10 inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-full bg-[#332320] text-[#FFFDF9] shadow-lg hover:bg-[#9B4A56] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C49363]"
              >
                <X className="w-5 h-5" />
              </button>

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

              <div className="mt-4 text-center px-2">
                <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
                  {activePhoto.dateLabel} · Foto {activeIndex + 1} dari {photos.length}
                </p>
                <h2
                  id="lightbox-caption"
                  className="mt-1 font-display text-xl font-semibold text-[#332320]"
                >
                  {activePhoto.caption}
                </h2>
                {activePhoto.note && (
                  <p className="mt-1.5 text-sm font-normal text-[#57423D] leading-relaxed">
                    {activePhoto.note}
                  </p>
                )}
              </div>

              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setActiveIndex(wrapSlideIndex(activeIndex, -1, photos.length))}
                  aria-label="Lihat foto sebelumnya"
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-xl bg-[#FAF4EE] text-sm font-medium text-[#332320] border border-[#DFCFC3] hover:bg-[#F1E4DA] cursor-pointer whitespace-nowrap"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Sebelumnya</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex(wrapSlideIndex(activeIndex, 1, photos.length))}
                  aria-label="Lihat foto berikutnya"
                  className="inline-flex items-center justify-center gap-1 min-h-[44px] px-4 rounded-xl bg-[#FAF4EE] text-sm font-medium text-[#332320] border border-[#DFCFC3] hover:bg-[#F1E4DA] cursor-pointer whitespace-nowrap"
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
