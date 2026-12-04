import { motion, useReducedMotion } from 'motion/react';

/**
 * Refined candlelit warm-editorial 20th birthday visual for Scene 0.
 * Warm beeswax tapers & minimal ivory cream cake with soft amber candlelight glow.
 */
export function BirthdayCake20() {
  return (
    <div className="relative mx-auto w-36 sm:w-48 select-none" aria-hidden="true">
      <svg aria-hidden="true" viewBox="0 0 220 180" className="w-full h-auto">
        <defs>
          <radialGradient id="warmCandleHalo" cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor="#F8D89C" stopOpacity="0.72" />
            <stop offset="55%" stopColor="#D9A77A" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FAF4EE" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="warmCakeBody" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#F0DFD2" />
          </linearGradient>
          <linearGradient id="warmIcing" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C9878F" />
            <stop offset="100%" stopColor="#A6535F" />
          </linearGradient>
        </defs>

        {/* Soft warm candlelight ambient halo */}
        <circle cx="94" cy="40" r="30" fill="url(#warmCandleHalo)" />
        <circle cx="126" cy="40" r="30" fill="url(#warmCandleHalo)" />

        {/* Ceramic Pedestal Plate */}
        <ellipse cx="110" cy="160" rx="74" ry="9" fill="#E3CFC0" />
        <ellipse cx="110" cy="157" rx="70" ry="7.5" fill="#FFFDF9" stroke="#DEC9BA" strokeWidth="1.2" />

        {/* Single Minimal Artisan Cream Cake */}
        <rect
          x="56"
          y="96"
          width="108"
          height="58"
          rx="12"
          fill="url(#warmCakeBody)"
          stroke="#DEC9BA"
          strokeWidth="1.4"
        />
        {/* Subtle dusty-rose ribbon accent band */}
        <rect x="56" y="132" width="108" height="7" fill="url(#warmIcing)" opacity="0.88" />
        {/* Delicate cream top */}
        <path
          d="M56 106 Q56 96 66 96 L154 96 Q164 96 164 106 L164 111 Q150 118 136 110 Q122 103 110 112 Q98 119 84 110 Q70 103 56 111 Z"
          fill="#F5E6DC"
        />
        {/* Delicate botanical sprig accent on cake top */}
        <path d="M68 95 Q76 86 84 95" stroke="#7A8B74" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="76" cy="91" r="2.6" fill="#A6535F" />
        <path d="M136 95 Q144 86 152 95" stroke="#7A8B74" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <circle cx="144" cy="91" r="2.6" fill="#A6535F" />

        {/* Slender Beeswax Taper Candle "2" */}
        <g>
          <rect x="93" y="47" width="2.2" height="8" rx="1" fill="#4A322C" />
          <text
            x="94"
            y="88"
            textAnchor="middle"
            fontFamily="'Fraunces', Georgia, serif"
            fontWeight="600"
            fontSize="34"
            fill="#A6535F"
          >
            2
          </text>
          <g className="animate-flame">
            <path d="M94 26 C99 34 99 42 94 47 C89 42 89 34 94 26 Z" fill="#D98B42" />
            <path d="M94 32 C96.8 37 96.8 42 94 45.5 C91.2 42 91.2 37 94 32 Z" fill="#FCE8B2" />
          </g>
        </g>

        {/* Slender Beeswax Taper Candle "0" */}
        <g>
          <rect x="125" y="47" width="2.2" height="8" rx="1" fill="#4A322C" />
          <text
            x="126"
            y="88"
            textAnchor="middle"
            fontFamily="'Fraunces', Georgia, serif"
            fontWeight="600"
            fontSize="34"
            fill="#A6535F"
          >
            0
          </text>
          <g className="animate-flame" style={{ animationDelay: '0.45s' }}>
            <path d="M126 26 C131 34 131 42 126 47 C121 42 121 34 126 26 Z" fill="#D98B42" />
            <path d="M126 32 C128.8 37 128.8 42 126 45.5 C123.2 42 123.2 37 126 32 Z" fill="#FCE8B2" />
          </g>
        </g>
      </svg>
    </div>
  );
}

/**
 * Mature botanical florist bouquet for Scene 5:
 * Dusty-rose tulips, cream garden roses, sage eucalyptus foliage, chamomile blooms,
 * wrapped in warm kraft linen paper & tied with a deep rose velvet ribbon.
 */
export function BloomingBouquet({ onBloomTap }: { onBloomTap?: () => void }) {
  const prefersReducedMotion = useReducedMotion();

  const stemTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] as const };

  const bloomTransition = (delay: number) =>
    prefersReducedMotion
      ? { duration: 0 }
      : { type: 'spring' as const, stiffness: 185, damping: 16, delay };

  return (
    <button
      type="button"
      onClick={onBloomTap}
      aria-label="Sentuh buket bunga virtual untuk mekar ulang dan menabur kelopak"
      className="group relative mx-auto block w-56 sm:w-80 md:w-[340px] cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 rounded-3xl transition-transform active:scale-[0.98]"
    >
      <svg viewBox="0 0 340 360" className="w-full h-auto drop-shadow-[0_20px_34px_rgba(51,35,32,0.14)]">
        <defs>
          <linearGradient id="kraftBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EADAD0" />
            <stop offset="100%" stopColor="#D7BFA9" />
          </linearGradient>
          <linearGradient id="kraftFront" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F5ECE4" />
            <stop offset="100%" stopColor="#DFCBB9" />
          </linearGradient>
          <linearGradient id="dustyTulip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C97C86" />
            <stop offset="100%" stopColor="#94424E" />
          </linearGradient>
          <linearGradient id="blushTulip" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#E6BEB8" />
            <stop offset="100%" stopColor="#C38288" />
          </linearGradient>
        </defs>

        {/* Back Kraft Linen Wrapping Paper */}
        <motion.path
          d="M72 178 Q170 124 268 178 L216 322 Q170 340 124 322 Z"
          fill="url(#kraftBack)"
          stroke="#F8F1EA"
          strokeWidth="2.5"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={stemTransition(0.05)}
          style={{ transformOrigin: '170px 260px' }}
        />

        {/* Sage Eucalyptus Leaves & Stems */}
        <motion.g
          initial={{ opacity: 0, scaleY: 0.25 }}
          animate={{ opacity: 1, scaleY: 1 }}
          transition={stemTransition(0.14)}
          style={{ transformOrigin: '170px 275px' }}
        >
          <path d="M168 238 C122 204 82 178 72 140 C106 150 138 186 168 228 Z" fill="#7C8E75" />
          <path d="M172 238 C218 204 258 178 268 140 C234 150 202 186 172 228 Z" fill="#687A62" />
          <path d="M170 226 C140 176 130 132 138 96 C158 124 168 170 170 226 Z" fill="#8C9E85" />
          <path d="M170 226 C200 176 210 132 202 96 C182 124 172 170 170 226 Z" fill="#8C9E85" />
          {/* Stems */}
          <path d="M170 260 Q168 168 170 84" stroke="#5A6E54" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M166 260 Q140 176 108 112" stroke="#5A6E54" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M174 260 Q200 176 232 112" stroke="#5A6E54" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M164 258 Q126 198 84 156" stroke="#6E8268" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M176 258 Q214 198 256 156" stroke="#6E8268" strokeWidth="4" strokeLinecap="round" fill="none" />
        </motion.g>

        {/* Dried Eucalyptus Sprig Left */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={bloomTransition(0.28)}
          style={{ transformOrigin: '92px 132px' }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <ellipse cx={74 + i * 5} cy={104 + i * 10} rx="4.5" ry="6.5" fill="#9EB097" transform={`rotate(-28 ${74 + i * 5} ${104 + i * 10})`} />
              <ellipse cx={84 + i * 5} cy={100 + i * 10} rx="4.5" ry="6.5" fill="#82967B" transform={`rotate(12 ${84 + i * 5} ${100 + i * 10})`} />
            </g>
          ))}
        </motion.g>

        {/* Dried Eucalyptus Sprig Right */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={bloomTransition(0.36)}
          style={{ transformOrigin: '248px 132px' }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <ellipse cx={266 - i * 5} cy={104 + i * 10} rx="4.5" ry="6.5" fill="#9EB097" transform={`rotate(28 ${266 - i * 5} ${104 + i * 10})`} />
              <ellipse cx={256 - i * 5} cy={100 + i * 10} rx="4.5" ry="6.5" fill="#82967B" transform={`rotate(-12 ${256 - i * 5} ${100 + i * 10})`} />
            </g>
          ))}
        </motion.g>

        {/* Flower 1: Tall Center Dusty Rose Tulip */}
        <motion.g
          initial={{ scale: 0, y: 18, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={bloomTransition(0.45)}
          style={{ transformOrigin: '170px 84px' }}
        >
          <path d="M170 40 C192 52 198 86 170 100 C142 86 148 52 170 40 Z" fill="url(#dustyTulip)" />
          <path d="M148 56 C140 80 152 100 170 100 C162 84 158 68 148 56 Z" fill="#D48D95" />
          <path d="M192 56 C200 80 188 100 170 100 C178 84 182 68 192 56 Z" fill="#D48D95" />
        </motion.g>

        {/* Flower 2: Left Blush-Cream Tulip */}
        <motion.g
          initial={{ scale: 0, y: 16, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={bloomTransition(0.6)}
          style={{ transformOrigin: '112px 112px' }}
        >
          <g transform="rotate(-18 112 112)">
            <path d="M112 72 C132 82 136 112 112 124 C88 112 92 82 112 72 Z" fill="url(#blushTulip)" />
            <path d="M92 86 C86 108 98 124 112 124 C105 110 102 96 92 86 Z" fill="#F0D7CF" />
            <path d="M132 86 C138 108 126 124 112 124 C119 110 122 96 132 86 Z" fill="#F0D7CF" />
          </g>
        </motion.g>

        {/* Flower 3: Right Blush-Cream Tulip */}
        <motion.g
          initial={{ scale: 0, y: 16, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={bloomTransition(0.75)}
          style={{ transformOrigin: '228px 112px' }}
        >
          <g transform="rotate(18 228 112)">
            <path d="M228 72 C248 82 252 112 228 124 C204 112 208 82 228 72 Z" fill="url(#blushTulip)" />
            <path d="M208 86 C202 108 214 124 228 124 C221 110 218 96 208 86 Z" fill="#F0D7CF" />
            <path d="M248 86 C254 108 242 124 228 124 C235 110 238 96 248 86 Z" fill="#F0D7CF" />
          </g>
        </motion.g>

        {/* Flower 4: Center Garden Rose (Terracotta Dusty Rose) */}
        <motion.g
          initial={{ scale: 0, rotate: -20, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={bloomTransition(0.92)}
          style={{ transformOrigin: '170px 146px' }}
        >
          <circle cx="170" cy="146" r="28" fill="#A6535F" />
          <circle cx="158" cy="138" r="16" fill="#BE6B76" />
          <circle cx="182" cy="138" r="16" fill="#BE6B76" />
          <circle cx="170" cy="156" r="16" fill="#BE6B76" />
          <circle cx="170" cy="146" r="15" fill="#D6949B" />
          <path d="M161 144 C161 137 177 137 177 146 C177 154 164 155 164 148 C164 143 172 143 172 147" stroke="#853B46" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        </motion.g>

        {/* Flower 5: Left Warm Ivory Rose */}
        <motion.g
          initial={{ scale: 0, rotate: 18, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={bloomTransition(1.08)}
          style={{ transformOrigin: '116px 168px' }}
        >
          <circle cx="116" cy="168" r="24" fill="#E3C3B9" />
          <circle cx="107" cy="162" r="13" fill="#F2DDD4" />
          <circle cx="125" cy="162" r="13" fill="#F2DDD4" />
          <circle cx="116" cy="168" r="12" fill="#FAF0E8" />
          <path d="M109 167 C109 161 122 161 122 168 C122 174 112 175 112 169" stroke="#C08982" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </motion.g>

        {/* Flower 6: Right Warm Ivory Rose */}
        <motion.g
          initial={{ scale: 0, rotate: -18, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={bloomTransition(1.22)}
          style={{ transformOrigin: '224px 168px' }}
        >
          <circle cx="224" cy="168" r="24" fill="#E3C3B9" />
          <circle cx="215" cy="162" r="13" fill="#F2DDD4" />
          <circle cx="233" cy="162" r="13" fill="#F2DDD4" />
          <circle cx="224" cy="168" r="12" fill="#FAF0E8" />
          <path d="M217 167 C217 161 230 161 230 168 C230 174 220 175 220 169" stroke="#C08982" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </motion.g>

        {/* Chamomile Daisy 1 (Left) */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={bloomTransition(1.36)}
          style={{ transformOrigin: '78px 158px' }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="78"
              cy="145"
              rx="5.2"
              ry="11"
              fill="#FFFDF9"
              stroke="#E8D8CC"
              strokeWidth="1"
              transform={`rotate(${deg} 78 158)`}
            />
          ))}
          <circle cx="78" cy="158" r="8" fill="#D4A66A" />
        </motion.g>

        {/* Chamomile Daisy 2 (Right) */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={bloomTransition(1.48)}
          style={{ transformOrigin: '262px 158px' }}
        >
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="262"
              cy="145"
              rx="5.2"
              ry="11"
              fill="#FFFDF9"
              stroke="#E8D8CC"
              strokeWidth="1"
              transform={`rotate(${deg} 262 158)`}
            />
          ))}
          <circle cx="262" cy="158" r="8" fill="#D4A66A" />
        </motion.g>

        {/* Chamomile Daisy 3 (Top Accent) */}
        <motion.g
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={bloomTransition(1.6)}
          style={{ transformOrigin: '198px 98px' }}
        >
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="198"
              cy="88"
              rx="4.4"
              ry="8.8"
              fill="#FFFDF9"
              stroke="#E8D8CC"
              strokeWidth="1"
              transform={`rotate(${deg} 198 98)`}
            />
          ))}
          <circle cx="198" cy="98" r="6.2" fill="#D4A66A" />
        </motion.g>

        {/* Front Linen Kraft Wrap & Deep Rose Velvet Ribbon */}
        <motion.g
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={stemTransition(0.2)}
        >
          <path d="M84 196 L170 242 L134 326 Z" fill="url(#kraftFront)" stroke="#D9C2B0" strokeWidth="2" strokeLinejoin="round" />
          <path d="M256 196 L170 242 L206 326 Z" fill="#EDE0D4" stroke="#D9C2B0" strokeWidth="2" strokeLinejoin="round" />
          <path d="M124 220 L216 220 L196 328 Q170 340 144 328 Z" fill="url(#kraftFront)" stroke="#D4BBA7" strokeWidth="2" strokeLinejoin="round" />
          {/* Velvet Dusty Rose Ribbon */}
          <rect x="134" y="257" width="72" height="12" rx="6" fill="#9B4A56" />
          <path d="M170 262 C144 244 126 260 137 274 C146 285 161 276 170 267 C179 276 194 285 203 274 C214 260 196 244 170 262 Z" fill="#823A45" />
          <path d="M164 269 L148 310 L161 303 L169 271 Z" fill="#9B4A56" />
          <path d="M176 269 L192 310 L179 303 L171 271 Z" fill="#9B4A56" />
          <circle cx="170" cy="263" r="6.5" fill="#C49363" stroke="#F5ECE4" strokeWidth="1.8" />
        </motion.g>
      </svg>
    </button>
  );
}
