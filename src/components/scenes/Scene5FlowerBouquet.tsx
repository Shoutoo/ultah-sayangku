import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Flower2, RotateCcw } from 'lucide-react';
import { BloomingBouquet } from '../Illustrations';

interface Scene5FlowerBouquetProps {
  message: string;
  onReplay: () => void;
  onPetalShower: () => void;
}

export function Scene5FlowerBouquet({
  message,
  onReplay,
  onPetalShower,
}: Scene5FlowerBouquetProps) {
  const prefersReducedMotion = useReducedMotion();
  const [bloomKey, setBloomKey] = useState(0);

  const handlePetalTap = () => {
    onPetalShower();
    setBloomKey((k) => k + 1);
  };

  return (
    <section
      aria-labelledby="scene-5-heading"
      className="mx-auto grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-12 px-5 py-2 sm:py-8"
    >
      {/* Blooming Botanical Bouquet */}
      <div className="lg:col-span-6 flex flex-col items-center">
        <BloomingBouquet key={bloomKey} onBloomTap={handlePetalTap} />
        <p className="mt-1.5 text-xs font-medium text-[#826961]">
          klik bunganya kalo mau liat mekar lagi
        </p>
      </div>

      {/* Warm Closing Message & Replay */}
      <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
        <p className="text-xs font-medium tracking-wide text-[#9B4A56]">
          terakhir buat kamu
        </p>

        <motion.h1
          id="scene-5-heading"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.85 }}
          className="mt-2 sm:mt-3 font-display text-[1.5rem] sm:text-3xl lg:text-4xl font-semibold leading-snug tracking-tight text-[#332320]"
        >
          {message}
        </motion.h1>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
          className="mt-3 sm:mt-4 text-[14.5px] sm:text-base font-normal leading-relaxed text-[#57423D] max-w-md"
        >
          sekali lagi selamat ulang tahun ya sayangg, semoga hari ini kamu seneng terus di Solo sama keluarga.
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 1.35 }}
          className="mt-5 sm:mt-7 grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 w-full sm:w-auto"
        >
          <button
            type="button"
            onClick={handlePetalTap}
            className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#9B4A56] text-[#FFFDF9] font-sans font-semibold text-sm sm:text-base shadow-[0_10px_22px_-8px_rgba(135,62,73,0.36)] hover:bg-[#823A45] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors active:scale-[0.98]"
          >
            <Flower2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Mekarkan lagi</span>
          </button>

          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-xl bg-[#FFFDF9] text-[#332320] border border-[#D9C2B4] font-sans font-semibold text-sm sm:text-base hover:bg-[#F5EBE3] hover:border-[#9B4A56] cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#A6535F]/35 transition-colors active:scale-[0.98]"
          >
            <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ulangi</span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
