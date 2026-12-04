import type { CSSProperties } from 'react';
import type { SceneId } from '../types/story';

interface AmbientBackdropProps {
  scene: SceneId;
  extraPetalBurst: number;
}

const WARM_LIGHT_MOTES = [
  { left: '9%', top: '18%', size: 12, color: '#D9A77A', delay: '0s', duration: '7.5s', drift: '10px' },
  { left: '84%', top: '16%', size: 10, color: '#C98A92', delay: '1.2s', duration: '8.2s', drift: '-12px' },
  { left: '16%', top: '76%', size: 14, color: '#D9A77A', delay: '2.1s', duration: '9s', drift: '14px' },
  { left: '88%', top: '72%', size: 11, color: '#C98A92', delay: '0.8s', duration: '7.8s', drift: '-10px' },
  { left: '52%', top: '10%', size: 8, color: '#E0B892', delay: '1.7s', duration: '8.6s', drift: '8px' },
];

const FALLING_PETALS = [
  { left: '8%', delay: '0s', duration: '10.5s', sway: '28px', color: '#CFA0A4' },
  { left: '20%', delay: '2.2s', duration: '11.4s', sway: '-24px', color: '#E5C6BF' },
  { left: '34%', delay: '0.9s', duration: '9.8s', sway: '32px', color: '#B8747E' },
  { left: '49%', delay: '3.6s', duration: '11.8s', sway: '-26px', color: '#DEC1B7' },
  { left: '64%', delay: '1.4s', duration: '10.2s', sway: '22px', color: '#CFA0A4' },
  { left: '78%', delay: '2.9s', duration: '11.0s', sway: '-30px', color: '#E8D5C8' },
  { left: '90%', delay: '0.5s', duration: '10.6s', sway: '24px', color: '#C5878E' },
];

export function AmbientBackdrop({ scene, extraPetalBurst }: AmbientBackdropProps) {
  const showPetals = scene === '5';

  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {/* Warm candlelit ivory & muted blush-sand canvas */}
      <div
        className="absolute inset-0"
        style={{
          background:
            scene === '4'
              ? 'radial-gradient(circle at 20% 12%, #F3E5DC 0%, #FAF4EE 55%, #F2E4D9 100%)'
              : 'radial-gradient(circle at 16% 12%, #F5E6DC 0%, #FAF4EE 52%, #F1E3D8 100%)',
        }}
      />

      {/* Soft warm amber & muted rose atmospheric washes */}
      <div className="absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#D9A77A]/14 blur-3xl" />
      <div className="absolute -bottom-32 -left-20 w-[28rem] h-[28rem] rounded-full bg-[#C98A92]/12 blur-3xl" />

      {/* Subtle warm golden bokeh light motes (replaces cartoon balloons/confetti) */}
      {WARM_LIGHT_MOTES.map((mote, idx) => (
        <span
          key={idx}
          className="animate-float-mote absolute rounded-full blur-[2px]"
          style={
            {
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              backgroundColor: mote.color,
              '--delay': mote.delay,
              '--duration': mote.duration,
              '--drift-x': mote.drift,
            } as CSSProperties
          }
        />
      ))}

      {/* Delicate dusty-rose & cream petals drifting on Scene 5 */}
      {showPetals &&
        FALLING_PETALS.map((petal, idx) => (
          <svg
            key={`${idx}-${extraPetalBurst}`}
            viewBox="0 0 24 28"
            className="animate-fall-petal absolute -top-6 w-4 h-5"
            style={
              {
                left: petal.left,
                '--delay': petal.delay,
                '--duration': petal.duration,
                '--sway-x': petal.sway,
              } as CSSProperties
            }
          >
            <path
              d="M12 2 C18 8 20 18 12 26 C4 18 6 8 12 2 Z"
              fill={petal.color}
              opacity="0.72"
            />
          </svg>
        ))}
    </div>
  );
}
