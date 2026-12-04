import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Heart } from 'lucide-react';
import type { PhotoMemory, TimelineStep } from '../../types/story';
import { revealNextTimelineCount } from '../../utils/storyFlow';
import { PolaroidCard } from '../PolaroidCard';
import { StoryButton } from '../StoryButton';

interface Scene3CloserTimelineProps {
  title: string;
  text: string;
  photo: PhotoMemory;
  timeline: TimelineStep[];
  onNext: () => void;
}

export function Scene3CloserTimeline({
  title,
  text,
  photo,
  timeline,
  onNext,
}: Scene3CloserTimelineProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleCount, setVisibleCount] = useState(
    prefersReducedMotion ? timeline.length : 1
  );
  const [selectedId, setSelectedId] = useState<string>(timeline[0]?.id ?? '');

  useEffect(() => {
    if (prefersReducedMotion || visibleCount >= timeline.length) return;
    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => {
        const next = revealNextTimelineCount(prev, timeline.length);
        const newlyRevealed = timeline[next - 1];
        if (newlyRevealed) {
          setSelectedId(newlyRevealed.id);
        }
        return next;
      });
    }, 480);
    return () => window.clearTimeout(timer);
  }, [visibleCount, timeline, prefersReducedMotion]);

  return (
    <section
      aria-labelledby="scene-3-heading"
      className="mx-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 items-start gap-6 lg:gap-12 px-4 sm:px-5 py-2 sm:py-8"
    >
      {/* Left Column: Narrative + Real Cozy Photo */}
      <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left lg:sticky lg:top-16">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          habis KKN
        </p>

        <h1
          id="scene-3-heading"
          className="mt-2 font-display text-[1.6rem] sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#332320]"
        >
          {title}
        </h1>

        <p className="mt-3 text-[14.5px] sm:text-base font-normal leading-relaxed text-[#57423D]">
          {text}
        </p>

        <div className="mt-4 sm:mt-6 w-full max-w-[272px] sm:max-w-sm">
          <PolaroidCard photo={photo} compact aspectClass="aspect-[4/3]" />
        </div>

        <div className="mt-7 hidden lg:block">
          <StoryButton label="Liat foto-foto kita dulu" onClick={onNext} />
        </div>
      </div>

      {/* Right Column: Warm Editorial Vertical Timeline */}
      <div className="lg:col-span-7 w-full">
        <ol className="relative space-y-3.5 sm:space-y-4 pl-7 sm:pl-8 before:absolute before:left-[13px] sm:before:left-[15px] before:top-4 before:bottom-4 before:w-px before:bg-gradient-to-b before:from-[#A6535F] before:via-[#C49363] before:to-[#DFCFC3]">
          {timeline.map((step, index) => {
            const isRevealed = index < visibleCount;
            const isSelected = selectedId === step.id;
            return (
              <motion.li
                key={step.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={isRevealed ? { opacity: 1, y: 0 } : { opacity: 0.3, y: 10 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="relative"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-7 sm:-left-8 top-4 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full border-2 border-[#FAF4EE] shadow-xs transition-colors ${
                    isSelected
                      ? 'bg-[#9B4A56] text-[#FFFDF9]'
                      : 'bg-[#EADAD0] text-[#9B4A56]'
                  }`}
                >
                  <Heart className="h-3 w-3 sm:h-3.5 sm:w-3.5 fill-current" />
                </span>

                <button
                  type="button"
                  onClick={() => {
                    if (visibleCount <= index) {
                      setVisibleCount(index + 1);
                    }
                    setSelectedId(step.id);
                  }}
                  aria-expanded={isSelected}
                  className={`w-full text-left rounded-2xl p-4 sm:p-5 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 ${
                    isSelected
                      ? 'bg-[#FFFDF9] shadow-[0_12px_28px_-14px_rgba(51,35,32,0.18)] border border-[#D4B8AB]'
                      : 'bg-[#FFFDF9]/75 border border-[#EAE0D7] hover:bg-[#FFFDF9]'
                  }`}
                >
                  <div className="text-xs font-medium tracking-wide text-[#9B4A56]">
                    {step.stage} · {step.badgeText}
                  </div>
                  <h2 className="mt-1 font-display text-[17px] sm:text-xl font-semibold text-[#332320]">
                    {step.title}
                  </h2>
                  <p
                    className={`mt-1.5 text-[14px] sm:text-[15px] font-normal leading-relaxed text-[#57423D] ${
                      isSelected ? 'opacity-100' : 'opacity-80'
                    }`}
                  >
                    {step.detail}
                  </p>
                </button>
              </motion.li>
            );
          })}
        </ol>

        <div className="mt-6 w-full lg:hidden">
          <StoryButton label="Liat foto-foto kita dulu" onClick={onNext} />
        </div>
      </div>
    </section>
  );
}
