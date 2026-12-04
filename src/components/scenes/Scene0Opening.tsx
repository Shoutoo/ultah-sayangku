import { motion, useReducedMotion } from 'motion/react';
import { BirthdayCake20 } from '../Illustrations';
import { StoryButton } from '../StoryButton';

interface Scene0OpeningProps {
  title: string;
  recipientName: string;
  onStart: () => void;
}

export function Scene0Opening({ title, recipientName, onStart }: Scene0OpeningProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="scene-0-heading"
      className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center text-center px-5 py-3 sm:py-10"
    >
      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-xs sm:text-sm font-medium tracking-wide text-[#9B4A56]"
      >
        ulang tahun ke-20 · buat {recipientName}
      </motion.p>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.92, y: 14 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
        className="my-3.5 sm:my-6"
      >
        <BirthdayCake20 />
      </motion.div>

      <motion.h1
        id="scene-0-heading"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="font-display text-[1.85rem] sm:text-4xl lg:text-[2.85rem] font-semibold leading-[1.18] tracking-tight text-[#332320] max-w-2xl"
      >
        {title}
      </motion.h1>

      <motion.p
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.32 }}
        className="mt-3 sm:mt-4 max-w-[320px] sm:max-w-md text-[14.5px] sm:text-base font-normal text-[#6B534D] leading-relaxed"
      >
        aku bikinin ini buat kamu, dibaca pelan-pelan ya, nyalain suaranya juga biar makin enak.
      </motion.p>

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.44 }}
        className="mt-6 sm:mt-8 w-full sm:w-auto"
      >
        <StoryButton label="Buka kejutannya 💌" onClick={onStart} />
      </motion.div>
    </section>
  );
}
