import { cn } from '@/lib/utils';

export function ButterflyMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 132"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={cn('shrink-0', className)}
    >
      {/* Antennae and delicate tips */}
      <path d="M87 45C84 31 76 19 65 15" strokeWidth="5.2" />
      <path d="M93 45C96 31 104 19 115 15" strokeWidth="5.2" />
      <circle cx="64" cy="14.5" r="4" fill="currentColor" stroke="none" />
      <circle cx="116" cy="14.5" r="4" fill="currentColor" stroke="none" />

      {/* Upper butterfly wings */}
      <path
        d="M88 53C72 28 34 15 16 32C4 43 10 66 29 73C47 80 71 72 87 63"
        strokeWidth="7"
      />
      <path
        d="M92 53C108 28 146 15 164 32C176 43 170 66 151 73C133 80 109 72 93 63"
        strokeWidth="7"
      />

      {/* Faint inner wing arcs */}
      <path
        d="M79 56C65 40 43 32 30 41C23 46 25 58 37 62C49 66 66 63 79 59"
        strokeWidth="4.6"
        strokeOpacity="0.45"
      />
      <path
        d="M101 56C115 40 137 32 150 41C157 46 155 58 143 62C131 66 114 63 101 59"
        strokeWidth="4.6"
        strokeOpacity="0.45"
      />

      {/* Lower ribbon-loop wings */}
      <path
        d="M87 63C66 74 37 83 37 101C37 116 55 123 69 114C79 107 85 95 90 87C95 95 101 107 111 114C125 123 143 116 143 101C143 83 114 74 93 63"
        strokeWidth="7"
      />

      {/* Central body stroke */}
      <path d="M90 45V98" strokeWidth="7.8" />
    </svg>
  );
}
