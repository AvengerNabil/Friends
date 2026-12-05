import { motion } from 'framer-motion';
import { ChevronRight, Plane, Sparkles } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import './HeroSection.css';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export function HeroSection({ onStartJourney }: HeroSectionProps) {
  const { hero, meta } = friendshipConfig;

  // Split "HEY SAMI, BRO!" so "BRO!" gets the signature cyan/blue accent
  const hasBroHighlight = hero.openingGreeting.endsWith('BRO!');
  const greetingPrefix = hasBroHighlight
    ? hero.openingGreeting.slice(0, -'BRO!'.length)
    : hero.openingGreeting;

  return (
    <section
      id="hero"
      className="hero-cinema-root relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-24 pt-6 sm:px-8 sm:pb-24 sm:pt-10"
    >
      {/* Subtle cosmic atmosphere & bottom-left planet horizon */}
      <div aria-hidden="true" className="hero-cinema-sky-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="hero-cinema-horizon" />

      {/* Subtle top-right faint flight arc */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 120"
        fill="none"
        className="pointer-events-none absolute right-0 top-10 h-28 w-44 opacity-30 sm:h-36 sm:w-56"
      >
        <path
          d="M 10 110 Q 115 65 215 8"
          stroke="#67E8F9"
          strokeWidth="1.2"
          strokeDasharray="4 6"
        />
      </svg>

      {/* Main Content Container — Immediately visible on first paint (no splash delay) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[600px] flex-1 flex-col justify-center">
        {/* Top Flight Accent + Origin/Destination Badge */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex items-center gap-2 text-cyanGlow-300" aria-hidden="true">
            <span className="h-[1.5px] w-20 bg-gradient-to-r from-transparent via-cyanGlow-400/75 to-cyanGlow-300 sm:w-28" />
            <motion.span
              animate={{ x: [0, 4, 0], y: [0, -2, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="drop-shadow-[0_0_12px_rgba(34,211,238,0.8)]"
            >
              <Plane className="h-4 w-4 -rotate-12 sm:h-5 sm:w-5" />
            </motion.span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-cyanGlow-400/25 bg-[#081533]/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyanGlow-300 shadow-[0_0_24px_-8px_rgba(34,211,238,0.4)] backdrop-blur-md sm:px-5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-cyanGlow-300" aria-hidden="true" />
            <span>
              {meta.origin} {meta.originFlag} · {meta.destination} {meta.destinationFlag}
            </span>
          </div>
        </div>

        {/* Editorial Text Hierarchy */}
        <div className="mt-6 text-left sm:mt-9">
          <h1 className="font-display text-[2.15rem] font-bold leading-[1.06] tracking-[-0.02em] text-white min-[380px]:text-[2.45rem] sm:text-6xl">
            <span className="text-slate-100">{greetingPrefix}</span>
            {hasBroHighlight && <span className="hero-cinema-bro-accent">BRO!</span>}
          </h1>

          <p className="mt-3.5 max-w-[460px] font-display text-[1.28rem] font-medium leading-[1.32] text-white/95 min-[380px]:text-[1.4rem] sm:mt-5 sm:text-[1.85rem]">
            {hero.openingLead}
          </p>

          {/* Signature Gradient Divider Line */}
          <div
            aria-hidden="true"
            className="mt-4 h-[2.5px] w-14 rounded-full bg-gradient-to-r from-cyanGlow-400 via-royal-500 to-nebula-500 sm:mt-6 sm:w-16"
          />

          <p className="mt-3.5 max-w-[440px] text-[0.9rem] leading-relaxed text-slate-300/90 min-[380px]:text-[0.95rem] sm:mt-5 sm:text-base">
            {hero.supportingText}
          </p>
        </div>

        {/* Cleanly Blended Original Portrait — True Zero-Edge Feathering Across All 4 Sides */}
        <div className="-mx-4 -mt-4 sm:-mx-8 sm:-mt-8">
          <div className="hero-cinema-portrait-mask-x">
            <div className="hero-cinema-portrait-stage">
              <img
                src="/images/hero-brothers.webp"
                alt="Nokib and Sami smiling together"
                loading="eager"
                decoding="async"
                className="hero-cinema-portrait-img"
              />
              <div aria-hidden="true" className="hero-cinema-portrait-tint" />
              <div aria-hidden="true" className="hero-cinema-portrait-scrim" />
            </div>
          </div>
        </div>

        {/* Primary CTA + Signature */}
        <div className="relative z-20 -mt-10 flex flex-col items-start sm:-mt-16">
          <button
            type="button"
            onClick={onStartJourney}
            className="hero-cinema-cta-primary group relative inline-flex min-h-[52px] w-full max-w-[390px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:w-auto sm:px-9 sm:py-4 sm:text-sm sm:tracking-[0.2em]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">{hero.ctaLabel}</span>
            <ChevronRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="mt-4 pl-1 text-[10.5px] font-medium uppercase tracking-[0.24em] text-slate-400/85 sm:mt-5 sm:text-xs sm:tracking-[0.26em]">
            {hero.signature}
          </p>
        </div>
      </div>

      {/* Smooth seamless fade into the Timeline section below */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 bg-gradient-to-t from-midnight-950 to-transparent"
      />
    </section>
  );
}
