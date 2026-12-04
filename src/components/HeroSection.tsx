import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ChevronRight, Plane, Sparkles } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

interface HeroSectionProps {
  journeyStarted: boolean;
  onStartJourney: () => void;
}

export function HeroSection({ journeyStarted, onStartJourney }: HeroSectionProps) {
  const { hero, meta } = friendshipConfig;

  return (
    <section
      id="hero"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-24 sm:px-8"
    >
      {/* Atmospheric night clouds & horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-royal-600/20 blur-[120px] animate-pulse-slow" />
        <div className="absolute -right-24 top-1/3 h-[28rem] w-[28rem] rounded-full bg-nebula-600/20 blur-[130px] animate-pulse-slow" />
        <div className="absolute bottom-0 left-1/2 h-72 w-[48rem] -translate-x-1/2 rounded-full bg-cyanGlow-500/10 blur-[110px]" />

        {/* Subtle drifting clouds */}
        <motion.div
          animate={{ x: ['-6%', '6%', '-6%'] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-[-10%] top-[18%] h-40 w-[55%] rounded-full bg-gradient-to-r from-transparent via-blue-400/[0.06] to-transparent blur-3xl"
        />
        <motion.div
          animate={{ x: ['8%', '-8%', '8%'] }}
          transition={{ duration: 34, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[20%] right-[-10%] h-44 w-[50%] rounded-full bg-gradient-to-r from-transparent via-purple-400/[0.06] to-transparent blur-3xl"
        />

        {/* Animated airplane arc across the dark sky */}
        <svg
          viewBox="0 0 1200 420"
          fill="none"
          className="absolute left-1/2 top-[12%] w-[1150px] max-w-none -translate-x-1/2 opacity-55"
        >
          <defs>
            <linearGradient id="heroArc" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0" />
              <stop offset="35%" stopColor="#22D3EE" stopOpacity="0.45" />
              <stop offset="70%" stopColor="#A78BFA" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#22D3EE" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 80 340 Q 600 40 1120 260"
            stroke="url(#heroArc)"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        </svg>

        {/* Gliding airplane along top sky */}
        <motion.div
          initial={{ x: '-12vw', y: '28vh', opacity: 0, rotate: -14 }}
          animate={{
            x: ['-12vw', '45vw', '112vw'],
            y: ['28vh', '14vh', '24vh'],
            opacity: [0, 0.9, 0.9, 0],
            rotate: [-14, -4, 12],
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 3,
          }}
          className="absolute left-0 top-0 flex items-center gap-2 text-cyanGlow-300 drop-shadow-[0_0_16px_rgba(34,211,238,0.8)]"
        >
          <span className="h-[1.5px] w-20 bg-gradient-to-r from-transparent via-cyanGlow-400/70 to-cyanGlow-300" />
          <Plane className="h-5 w-5" />
        </motion.div>
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto w-full max-w-4xl text-center">
        <AnimatePresence mode="wait">
          {!journeyStarted ? (
            <motion.div
              key="opening"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -24, filter: 'blur(8px)' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.6 }}
                className="eyebrow-pill mb-8"
              >
                <Sparkles className="h-3.5 w-3.5 text-cyanGlow-300" aria-hidden="true" />
                <span>
                  {meta.origin} {meta.originFlag} · {meta.destination} {meta.destinationFlag}
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.28, duration: 0.8 }}
                className="font-display text-4xl font-bold tracking-tight text-white sm:text-6xl md:text-7xl"
              >
                <span className="text-gradient-brotherhood">{hero.openingGreeting}</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.8 }}
                className="mt-6 max-w-2xl font-display text-xl font-medium text-slate-100 sm:text-2xl md:text-3xl"
              >
                {hero.openingLead}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.62, duration: 0.8 }}
                className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
              >
                {hero.supportingText}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.82, duration: 0.75 }}
                className="mt-11"
              >
                <button
                  type="button"
                  onClick={onStartJourney}
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyanGlow-400/50 bg-gradient-to-r from-royal-600 via-blue-600 to-nebula-600 px-8 py-4 font-display text-sm font-semibold tracking-[0.16em] text-white shadow-cyanGlow transition-all duration-300 hover:scale-[1.03] hover:border-cyanGlow-300 hover:shadow-[0_0_55px_-6px_rgba(34,211,238,0.65)] focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:px-10 sm:py-[18px] sm:text-base"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">{hero.ctaLabel}</span>
                  <ChevronRight className="relative h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.15, duration: 0.8 }}
                className="mt-10 text-xs uppercase tracking-[0.28em] text-slate-400"
              >
                {hero.signature}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center pt-10"
            >
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="eyebrow-pill mb-7"
              >
                <span>NOKIB × SAMI · BROTHERHOOD EDITION</span>
              </motion.div>

              <h1 className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-[5.1rem]">
                {hero.mainTitleLines.map((line, idx) => (
                  <motion.span
                    key={line}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.25 + idx * 0.18,
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      idx === 2 ? 'text-gradient-brotherhood' : 'text-white'
                    }`}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.85, duration: 0.7 }}
                className="mt-7 font-display text-xl font-medium text-blue-100 sm:text-2xl"
              >
                {hero.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.02, duration: 0.75 }}
                className="mt-5 max-w-2xl rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-slate-300 backdrop-blur-md sm:px-7 sm:text-base"
              >
                {hero.taglineBeforePlace}
                <span className="font-bengali text-base font-semibold text-amberWarm-300 sm:text-lg">
                  {meta.specialPlaceBengali}
                </span>
                {hero.taglineAfterPlace}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.25, duration: 0.7 }}
                className="mt-7 text-xs font-medium uppercase tracking-[0.26em] text-cyanGlow-300/90"
              >
                {hero.signature}
              </motion.p>

              <motion.a
                href="#timeline"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.45, duration: 0.7 }}
                className="mt-12 inline-flex flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.24em] text-slate-400 transition hover:text-cyanGlow-300"
              >
                <span>Scroll To Begin</span>
                <motion.span
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04]"
                >
                  <ArrowDown className="h-4 w-4 text-cyanGlow-300" />
                </motion.span>
              </motion.a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
