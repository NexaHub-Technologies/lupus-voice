import type { CSSProperties } from 'react';
import { cn } from '@/lib/utils';

export interface AmbientBackdropProps {
  paused: boolean;
}

interface ButterflyConfig {
  id: string;
  className: string;
  color: string;
  opacity: number;
  sizePx: number;
  path: 'a' | 'b' | 'c';
  glideDuration: string;
  glideDelay: string;
  wingDuration: string;
  wingDelay: string;
  tiltDeg: number;
}

const BUTTERFLIES: readonly ButterflyConfig[] = [
  {
    id: 'bf-1',
    className: 'top-[8%] left-[3%]',
    color: '#5B2C8E',
    opacity: 0.36,
    sizePx: 88,
    path: 'a',
    glideDuration: '16s',
    glideDelay: '-3s',
    wingDuration: '1.9s',
    wingDelay: '-0.4s',
    tiltDeg: -10,
  },
  {
    id: 'bf-2',
    className: 'top-[14%] right-[4%]',
    color: '#7442AB',
    opacity: 0.38,
    sizePx: 72,
    path: 'b',
    glideDuration: '14s',
    glideDelay: '-7s',
    wingDuration: '1.6s',
    wingDelay: '-0.9s',
    tiltDeg: 14,
  },
  {
    id: 'bf-3',
    className: 'top-[32%] left-[12%] hidden sm:block',
    color: '#8B5AC2',
    opacity: 0.28,
    sizePx: 54,
    path: 'c',
    glideDuration: '20s',
    glideDelay: '-11s',
    wingDuration: '2.2s',
    wingDelay: '-1.3s',
    tiltDeg: 8,
  },
  {
    id: 'bf-4',
    className: 'top-[46%] right-[10%] hidden sm:block',
    color: '#44206B',
    opacity: 0.24,
    sizePx: 48,
    path: 'a',
    glideDuration: '22s',
    glideDelay: '-5s',
    wingDuration: '2.4s',
    wingDelay: '-0.2s',
    tiltDeg: -12,
  },
  {
    id: 'bf-5',
    className: 'top-[58%] left-[2%]',
    color: '#7442AB',
    opacity: 0.34,
    sizePx: 80,
    path: 'b',
    glideDuration: '18s',
    glideDelay: '-14s',
    wingDuration: '1.8s',
    wingDelay: '-0.7s',
    tiltDeg: 12,
  },
  {
    id: 'bf-6',
    className: 'top-[68%] right-[3%]',
    color: '#5B2C8E',
    opacity: 0.42,
    sizePx: 92,
    path: 'c',
    glideDuration: '19s',
    glideDelay: '-9s',
    wingDuration: '2.1s',
    wingDelay: '-1.5s',
    tiltDeg: -14,
  },
  {
    id: 'bf-7',
    className: 'bottom-[12%] left-[8%]',
    color: '#8B5AC2',
    opacity: 0.32,
    sizePx: 62,
    path: 'a',
    glideDuration: '15s',
    glideDelay: '-12s',
    wingDuration: '1.7s',
    wingDelay: '-0.5s',
    tiltDeg: 10,
  },
  {
    id: 'bf-8',
    className: 'bottom-[18%] right-[14%] hidden sm:block',
    color: '#44206B',
    opacity: 0.26,
    sizePx: 42,
    path: 'b',
    glideDuration: '21s',
    glideDelay: '-2s',
    wingDuration: '2.5s',
    wingDelay: '-1.1s',
    tiltDeg: -8,
  },
];

/**
 * Derived directly from ButterflyMark.tsx (viewBox="0 0 180 132"), split symmetrically
 * along the body centerline (x = 90) so wings flutter expressively while body stays anchored.
 */
function LogoButterfly({
  wingDuration,
  wingDelay,
}: {
  wingDuration: string;
  wingDelay: string;
}) {
  const wingStyle = {
    animationDuration: wingDuration,
    animationDelay: wingDelay,
  } as CSSProperties;

  return (
    <svg
      viewBox="0 0 180 132"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className="h-auto w-full overflow-visible"
    >
      {/* Left wing group */}
      <g className="butterfly-wing-left" style={wingStyle}>
        <path
          d="M88 53C72 28 34 15 16 32C4 43 10 66 29 73C47 80 71 72 87 63"
          fill="currentColor"
          fillOpacity="0.16"
          strokeWidth="6.4"
        />
        <path
          d="M79 56C65 40 43 32 30 41C23 46 25 58 37 62C49 66 66 63 79 59"
          strokeWidth="4.4"
          strokeOpacity="0.55"
        />
        <path
          d="M87 63C66 74 37 83 37 101C37 116 55 123 69 114C79 107 85 95 90 87"
          fill="currentColor"
          fillOpacity="0.16"
          strokeWidth="6.4"
        />
      </g>

      {/* Right wing group */}
      <g className="butterfly-wing-right" style={wingStyle}>
        <path
          d="M92 53C108 28 146 15 164 32C176 43 170 66 151 73C133 80 109 72 93 63"
          fill="currentColor"
          fillOpacity="0.16"
          strokeWidth="6.4"
        />
        <path
          d="M101 56C115 40 137 32 150 41C157 46 155 58 143 62C131 66 114 63 101 59"
          strokeWidth="4.4"
          strokeOpacity="0.55"
        />
        <path
          d="M93 63C114 74 143 83 143 101C143 116 125 123 111 114C101 107 95 95 90 87"
          fill="currentColor"
          fillOpacity="0.16"
          strokeWidth="6.4"
        />
      </g>

      {/* Anchored antennae and body */}
      <path d="M87 45C84 31 76 19 65 15" strokeWidth="5" />
      <path d="M93 45C96 31 104 19 115 15" strokeWidth="5" />
      <circle cx="64" cy="14.5" r="4" fill="currentColor" stroke="none" />
      <circle cx="116" cy="14.5" r="4" fill="currentColor" stroke="none" />
      <path d="M90 45V98" strokeWidth="7.4" />
    </svg>
  );
}

export function AmbientBackdrop({ paused }: AmbientBackdropProps) {
  return (
    <div
      aria-hidden="true"
      data-motion-paused={paused ? 'true' : 'false'}
      className="ambient-backdrop pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Flowing animated silk gradient mesh */}
      <div className="ambient-gradient-mesh" />

      {/* Drifting soft lavender & plum radial aura orbs */}
      <div className="ambient-orb ambient-orb--a" />
      <div className="ambient-orb ambient-orb--b" />
      <div className="ambient-orb ambient-orb--c" />

      {/* Curated flock of logo-derived fluttering butterflies */}
      {BUTTERFLIES.map((bf) => (
        <div
          key={bf.id}
          className={cn(
            'butterfly-flight absolute',
            `butterfly-flight--${bf.path}`,
            bf.className,
          )}
          style={
            {
              width: `${bf.sizePx}px`,
              color: bf.color,
              '--bf-opacity': String(bf.opacity),
              '--bf-tilt': `${bf.tiltDeg}deg`,
              animationDuration: bf.glideDuration,
              animationDelay: bf.glideDelay,
            } as CSSProperties
          }
        >
          <LogoButterfly
            wingDuration={bf.wingDuration}
            wingDelay={bf.wingDelay}
          />
        </div>
      ))}
    </div>
  );
}
