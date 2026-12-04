import { motion, useReducedMotion } from 'motion/react';

interface StoryButtonProps {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  pulse?: boolean;
  fullWidthOnMobile?: boolean;
}

export function StoryButton({
  label,
  onClick,
  variant = 'primary',
  pulse = true,
  fullWidthOnMobile = true,
}: StoryButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const isPrimary = variant === 'primary';

  return (
    <div className={`relative inline-flex justify-center ${fullWidthOnMobile ? 'w-full sm:w-auto' : ''}`}>
      <motion.button
        type="button"
        onClick={onClick}
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className={`relative inline-flex items-center justify-center gap-2 min-h-[52px] px-7 py-3.5 rounded-xl font-sans font-semibold text-sm sm:text-base tracking-wide cursor-pointer select-none whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors ${
          fullWidthOnMobile ? 'w-full sm:w-auto' : ''
        } ${
          isPrimary
            ? `bg-[#9B4A56] text-[#FFFDF9] hover:bg-[#823A45] ${
                pulse ? 'animate-cta-pulse' : 'shadow-[0_10px_24px_-8px_rgba(135,62,73,0.38)]'
              }`
            : 'bg-[#FFFDF9] text-[#332320] border border-[#D9C2B4] hover:bg-[#F7EEE6] hover:border-[#A6535F]'
        }`}
      >
        <span>{label}</span>
      </motion.button>
    </div>
  );
}
