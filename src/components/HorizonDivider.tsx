interface HorizonDividerProps {
  variant?: 'arc' | 'constellation' | 'ridge';
  className?: string;
}

/**
 * Gentle night-sky & horizon transition separating major narrative chapters
 * so the page flows like one continuous evening landscape instead of rigid boxes.
 */
export function HorizonDivider({ variant = 'arc', className = '' }: HorizonDividerProps) {
  if (variant === 'constellation') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative mx-auto my-2 flex w-full max-w-5xl items-center justify-center px-6 py-2 opacity-75 ${className}`}
      >
        <svg viewBox="0 0 800 54" fill="none" className="h-10 w-full max-w-3xl">
          <defs>
            <linearGradient id="constDivGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8EC0F4" stopOpacity="0" />
              <stop offset="22%" stopColor="#8EC0F4" stopOpacity="0.34" />
              <stop offset="50%" stopColor="#F3E3B6" stopOpacity="0.42" />
              <stop offset="78%" stopColor="#A39BE8" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#8EC0F4" stopOpacity="0" />
            </linearGradient>
          </defs>
          <polyline
            points="40,34 218,22 396,30 578,16 760,32"
            stroke="url(#constDivGrad)"
            strokeWidth="0.9"
          />
          <circle cx="218" cy="22" r="2" fill="#8EC0F4" opacity="0.65" />
          <circle cx="396" cy="30" r="2.6" fill="#F3E3B6" opacity="0.82" />
          <circle cx="396" cy="30" r="7" fill="#F3E3B6" opacity="0.14" />
          <circle cx="578" cy="16" r="2" fill="#A39BE8" opacity="0.65" />
        </svg>
      </div>
    );
  }

  if (variant === 'ridge') {
    return (
      <div
        aria-hidden="true"
        className={`pointer-events-none relative w-full overflow-hidden py-1 opacity-75 ${className}`}
      >
        <svg viewBox="0 0 1440 72" fill="none" preserveAspectRatio="none" className="h-10 w-full sm:h-14">
          <defs>
            <linearGradient id="ridgeStroke" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#538ED6" stopOpacity="0" />
              <stop offset="30%" stopColor="#8EC0F4" stopOpacity="0.28" />
              <stop offset="68%" stopColor="#A39BE8" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#538ED6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 54 Q 360 12 720 44 T 1440 30"
            stroke="url(#ridgeStroke)"
            strokeWidth="1"
          />
          <path
            d="M0 64 Q 440 34 880 56 T 1440 42"
            stroke="url(#ridgeStroke)"
            strokeWidth="0.7"
            opacity="0.6"
          />
        </svg>
      </div>
    );
  }

  // 'arc' — sweeping gentle night-sky horizon arc with central star-node
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative mx-auto flex w-full max-w-6xl items-center justify-center overflow-hidden px-4 py-2 opacity-80 ${className}`}
    >
      <svg viewBox="0 0 1000 44" fill="none" className="h-8 w-full max-w-4xl">
        <defs>
          <linearGradient id="arcLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8EC0F4" stopOpacity="0" />
            <stop offset="28%" stopColor="#8EC0F4" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#C8E1FB" stopOpacity="0.52" />
            <stop offset="72%" stopColor="#A39BE8" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#8EC0F4" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M 30 34 Q 500 2 970 34" stroke="url(#arcLineGrad)" strokeWidth="1" />
        <circle cx="500" cy="18" r="2.2" fill="#F3E3B6" opacity="0.85" />
        <circle cx="500" cy="18" r="6.5" fill="#8EC0F4" opacity="0.16" />
      </svg>
    </div>
  );
}
