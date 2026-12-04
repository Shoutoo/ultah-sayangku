import { useState } from 'react';
import type { PhotoMemory } from '../types/story';

interface PolaroidCardProps {
  photo: PhotoMemory;
  warmTint?: boolean;
  showPin?: boolean;
  onClick?: () => void;
  compact?: boolean;
  aspectClass?: string;
}

export function PolaroidCard({
  photo,
  warmTint = false,
  showPin = false,
  onClick,
  compact = false,
  aspectClass = 'aspect-[4/3]',
}: PolaroidCardProps) {
  const [imageError, setImageError] = useState(false);
  const resolvedSrc = photo.customImageUrl || photo.imageUrl;
  const hasImage = Boolean(resolvedSrc && !imageError);

  const frameClass = warmTint
    ? 'bg-[#FFFDF9] border border-[#E5D2C6]'
    : 'bg-[#FFFDF9] border border-[#E8D9CE]';

  const cardInner = (
    <div
      className={`relative rounded-xl ${frameClass} ${
        compact ? 'p-2.5 pb-4' : 'p-3.5 pb-5 sm:p-4 sm:pb-6'
      } shadow-[0_14px_30px_-14px_rgba(51,35,32,0.22)] transition-transform duration-200`}
      style={{ transform: `rotate(${photo.tiltDeg}deg)` }}
    >
      {/* Brushed antique brass pin or subtle translucent archival tape */}
      {showPin ? (
        <span
          aria-hidden="true"
          className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#D6B084] to-[#9E7348] border border-[#FFFDF9] shadow-sm"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute -top-2.5 left-1/2 -translate-x-1/2 z-10 w-16 h-5 rounded-[2px] bg-[#E8D5C4]/75 border border-white/60 rotate-[-1.5deg]"
        />
      )}

      {/* Photo Frame */}
      <div className={`relative ${aspectClass} w-full overflow-hidden rounded-lg bg-[#EFE3D8]`}>
        {hasImage ? (
          <img
            src={resolvedSrc}
            alt={photo.caption}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover"
            style={{
              objectPosition: photo.objectPosition ?? '50% 30%',
              transform: photo.imageScale ? `scale(${photo.imageScale})` : undefined,
            }}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F3E8DF] px-4 text-center">
            <span className="font-display italic text-sm text-[#6B534D]">
              {photo.caption}
            </span>
          </div>
        )}
        {/* Subtle warm analog film vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 shadow-[inset_0_0_24px_rgba(51,35,32,0.12)]"
        />
      </div>

      {/* Archival Caption & Quiet Metadata */}
      <div className="mt-3 text-center px-1">
        <p
          className={`font-display font-medium text-[#332320] leading-snug ${
            compact ? 'text-[13px] sm:text-sm' : 'text-base sm:text-lg'
          }`}
        >
          {photo.caption}
        </p>
        <p className="mt-1 text-[11px] font-medium tracking-wide text-[#8A7068]">
          {photo.dateLabel}
        </p>
      </div>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label={`Perbesar foto: ${photo.caption}`}
        className="group block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 rounded-xl transition-transform hover:-translate-y-0.5 hover:scale-[1.015] active:scale-[0.985]"
      >
        {cardInner}
      </button>
    );
  }

  return cardInner;
}
