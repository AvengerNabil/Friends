import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ChevronRight } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import './HeroSection.css';

interface HeroSectionProps {
  journeyStarted: boolean;
  onStartJourney: () => void;
}

export function HeroSection({ journeyStarted, onStartJourney }: HeroSectionProps) {
  const { hero, meta } = friendshipConfig;

  return (
    <section
      id="hero"
      className="hero-cinema-root relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden px-5 sm:px-8"
    >
      {/* Subtle midnight blue & purple sky atmosphere */}
      <div aria-hidden="true" className="hero-cinema-sky-glow pointer-events-none absolute inset-0" />

      {/* Blended Original Photograph — Lower 30% Memory Backdrop (no card, no borders) */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: journeyStarted ? 0.42 : 0.9, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="hero-cinema-memory-wrap"
      >
        <img
          src="/images/hero-brothers.jpg"
          alt=""
          loading="eager"
          decoding="async"
          className="hero-cinema-memory-img"
        />
        <div className="hero-cinema-memory-tint" />
        <div className="hero-cinema-memory-scrim" />
      </motion.div>

      {/* Bottom edge feather into the next section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-28 bg-gradient-to-t from-midnight-950 via-midnight-950/60 to-transparent"
      />

      {/* Primary Foreground — 70% Text Focus Hierarchy */}
      <div className="relative z-10 mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-start pb-[33vh] pt-20 text-center sm:pb-[36vh] sm:pt-24 md:pt-[11vh]">
        <AnimatePresence mode="wait">
          {!journeyStarted ? (
            <motion.div
              key="opening"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -18, filter: 'blur(6px)' }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              {/* Minimalist Origin -> Destination Line */}
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.65 }}
                className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-cyanGlow-400/20 bg-midnight-900/55 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.28em] text-cyanGlow-300/90 backdrop-blur-md"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyanGlow-400 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
                <span>
                  {meta.origin} {meta.originFlag} · {meta.destination} {meta.destinationFlag}
                </span>
              </motion.div>

              {/* Main Minimalist Cyan Heading */}
              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.24, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="hero-cinema-heading font-display text-[2.55rem] font-bold leading-[1.06] tracking-[-0.02em] sm:text-6xl md:text-[4.65rem]"
              >
                {hero.openingGreeting}
              </motion.h1>

              {/* Emotional Lead Sentence */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.42, duration: 0.8 }}
                className="mt-5 max-w-xl font-display text-lg font-medium leading-snug text-slate-100/95 sm:mt-6 sm:text-2xl md:text-[1.65rem]"
              >
                {hero.openingLead}
              </motion.p>

              {/* Supporting Copy */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.58, duration: 0.8 }}
                className="mt-4 max-w-lg text-sm leading-relaxed text-slate-300/80 sm:text-base md:text-[1.05rem]"
              >
                {hero.supportingText}
              </motion.p>

              {/* Minimalist Luminous CTA */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.76, duration: 0.75 }}
                className="mt-9 sm:mt-10"
              >
                <button
                  type="button"
                  onClick={onStartJourney}
                  className="hero-cinema-cta group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.2em] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:px-9 sm:py-4 sm:text-sm"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <span className="relative">{hero.ctaLabel}</span>
                  <ChevronRight className="relative h-4 w-4 text-cyanGlow-300 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </motion.div>

              {/* Delicate Signature */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0, duration: 0.8 }}
                className="mt-6 text-[11px] font-medium uppercase tracking-[0.3em] text-slate-400/75"
              >
                {hero.signature}
              </motion.p>
            </motion.div>
          ) : (
            <motion.div
              key="revealed"
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center pt-6 sm:pt-8"
            >
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.16, duration: 0.6 }}
                className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyanGlow-400/25 bg-midnight-900/60 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-cyanGlow-300 backdrop-blur-md"
              >
                <span>NOKIB × SAMI · BROTHERHOOD EDITION</span>
              </motion.div>

              <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl md:text-7xl">
                {hero.mainTitleLines.map((line, idx) => (
                  <motion.span
                    key={line}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.22 + idx * 0.16,
                      duration: 0.8,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`block ${
                      idx === 2 ? 'hero-cinema-heading' : 'text-white'
                    }`}
                  >
                    {line}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.7 }}
                className="mt-6 font-display text-lg font-medium text-blue-100 sm:text-2xl"
              >
                {hero.subtitle}
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.96, duration: 0.75 }}
                className="mt-5 max-w-xl rounded-2xl border border-white/10 bg-midnight-950/60 px-5 py-3.5 text-sm leading-relaxed text-slate-300 backdrop-blur-md sm:px-7 sm:text-base"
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
                transition={{ delay: 1.16, duration: 0.7 }}
                className="mt-6 text-[11px] font-medium uppercase tracking-[0.28em] text-cyanGlow-300/85"
              >
                {hero.signature}
              </motion.p>

              <motion.a
                href="#timeline"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.35, duration: 0.7 }}
                className="mt-10 inline-flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.26em] text-slate-300/90 transition hover:text-cyanGlow-300"
              >
                <span>Scroll To Begin</span>
                <motion.span
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-midnight-950/60 backdrop-blur-md"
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
