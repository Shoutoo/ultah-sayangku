import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MailOpen } from 'lucide-react';
import { StoryButton } from '../StoryButton';

interface Scene4HeartfeltLetterProps {
  paragraphs: string[];
  signOff: string;
  onNext: () => void;
}

export function Scene4HeartfeltLetter({
  paragraphs,
  signOff,
  onNext,
}: Scene4HeartfeltLetterProps) {
  const prefersReducedMotion = useReducedMotion();
  const totalLines = paragraphs.length + 1;
  const [revealedCount, setRevealedCount] = useState(
    prefersReducedMotion ? totalLines : 1
  );

  useEffect(() => {
    if (prefersReducedMotion || revealedCount >= totalLines) return;
    const timer = window.setTimeout(() => {
      setRevealedCount((prev) => Math.min(totalLines, prev + 1));
    }, 560);
    return () => window.clearTimeout(timer);
  }, [revealedCount, totalLines, prefersReducedMotion]);

  const isFullyRevealed = revealedCount >= totalLines;

  return (
    <section
      aria-labelledby="scene-4-heading"
      className="mx-auto w-full max-w-2xl px-4 sm:px-6 py-2 sm:py-6"
    >
      <div className="text-center mb-4 sm:mb-5">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          buat kamu
        </p>
        <h1
          id="scene-4-heading"
          className="mt-1.5 font-display text-[1.6rem] sm:text-3xl font-semibold text-[#332320]"
        >
          Buat Kamu yang Udah 20 Tahun
        </h1>
      </div>

      {/* Archival Warm Paper Letter Card */}
      <article className="relative rounded-2xl letter-paper border border-[#DFCFC3] px-5 py-6 sm:px-10 sm:py-10 shadow-[0_18px_40px_-20px_rgba(51,35,32,0.18)]">
        <div className="flex items-center justify-between gap-2 pb-4 mb-5 sm:pb-5 sm:mb-6 border-b border-[#EADED5]">
          <div className="flex items-center gap-2 text-[13px] sm:text-sm font-medium text-[#826961] min-w-0">
            <MailOpen className="w-4 h-4 text-[#9B4A56] shrink-0" aria-hidden="true" />
            <span className="truncate">dari aku, buat kamu di Solo</span>
          </div>
          {!isFullyRevealed && (
            <button
              type="button"
              onClick={() => setRevealedCount(totalLines)}
              className="text-xs font-semibold text-[#9B4A56] underline underline-offset-4 hover:text-[#332320] cursor-pointer min-h-[40px] px-1.5 whitespace-nowrap shrink-0"
            >
              tampilkan semua
            </button>
          )}
        </div>

        <div className="space-y-4 sm:space-y-5">
          {paragraphs.map((paragraph, idx) => {
            const visible = idx < revealedCount;
            const isOpening = idx === 0;
            const isClosingLove = idx === paragraphs.length - 1;

            return (
              <motion.p
                key={idx}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
                className={
                  isOpening
                    ? 'font-display text-[1.2rem] sm:text-2xl font-semibold text-[#9B4A56] leading-snug'
                    : isClosingLove
                      ? 'font-display text-[1.2rem] sm:text-2xl font-semibold text-[#9B4A56] pt-1'
                      : 'text-[15px] sm:text-base font-normal text-[#3F2E2A] leading-[1.78] sm:leading-[1.82]'
                }
              >
                {paragraph}
              </motion.p>
            );
          })}

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={isFullyRevealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.5 }}
            className="pt-2.5 sm:pt-3 text-right font-display italic text-lg sm:text-xl font-medium text-[#6B534D]"
          >
            {signOff}
          </motion.p>
        </div>
      </article>

      <div className="mt-6 sm:mt-8 flex justify-center">
        <StoryButton label="Satu lagi buat kamu" onClick={onNext} />
      </div>
    </section>
  );
}
