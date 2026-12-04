import { motion, useReducedMotion } from 'motion/react';
import type { PhotoMemory } from '../../types/story';
import { PolaroidCard } from '../PolaroidCard';
import { StoryButton } from '../StoryButton';

interface Scene1FirstMetProps {
  title: string;
  text: string;
  photo: PhotoMemory;
  onNext: () => void;
}

export function Scene1FirstMet({ title, text, photo, onNext }: Scene1FirstMetProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="scene-1-heading"
      className="mx-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 items-center gap-5 sm:gap-8 lg:gap-12 px-5 py-2 sm:py-8"
    >
      {/* Real KKN Desa Sambirejo Photo in Warm Archival Polaroid */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: -28, rotate: -3, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.06 }}
        className="lg:col-span-6 mx-auto w-full max-w-[268px] sm:max-w-md"
      >
        <PolaroidCard photo={photo} aspectClass="aspect-[4/3.65] sm:aspect-[4/4.4]" />
      </motion.div>

      {/* Editorial Narrative & CTA */}
      <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          awal ketemu
        </p>

        <h1
          id="scene-1-heading"
          className="mt-1.5 sm:mt-2.5 font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-semibold leading-tight tracking-tight text-[#332320]"
        >
          {title}
        </h1>

        <p className="mt-3 sm:mt-4 text-[14.5px] sm:text-base font-normal leading-relaxed text-[#57423D] max-w-lg">
          {text}
        </p>

        {photo.note && (
          <p className="mt-2.5 sm:mt-3.5 font-display italic text-[13.5px] sm:text-base text-[#826961] max-w-md">
            “{photo.note}”
          </p>
        )}

        <div className="mt-5 sm:mt-8 w-full sm:w-auto">
          <StoryButton label="Terus gimana?" onClick={onNext} />
        </div>
      </div>
    </section>
  );
}
