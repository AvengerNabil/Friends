import { motion } from 'framer-motion';
import { ChevronRight, Plane, Sparkles } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import './HeroSection.css';

interface HeroSectionProps {
  onStartJourney: () => void;
}

export function HeroSection({ onStartJourney }: HeroSectionProps) {
  const { hero, meta } = friendshipConfig;

  // Split "HEY SAMI, BRO!" so "BRO!" gets the starlight-blue/lavender accent
  const hasBroHighlight = hero.openingGreeting.endsWith('BRO!');
  const greetingPrefix = hasBroHighlight
    ? hero.openingGreeting.slice(0, -'BRO!'.length)
    : hero.openingGreeting;

  return (
    <section
      id="hero"
      className="hero-cinema-root relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-hidden px-4 pb-24 pt-6 sm:px-8 sm:pb-24 sm:pt-10"
    >
      {/* Soft twilight sky mist & subtle crescent-moon/starlight atmosphere */}
      <div aria-hidden="true" className="hero-cinema-sky-glow pointer-events-none absolute inset-0" />

      {/* Subtle night-sky crescent moon, quiet starlight pinpoints, and faint shooting star */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] w-full opacity-80 sm:h-[440px]"
      >
        <defs>
          <linearGradient id="heroShootGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F0F4FC" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#8EC0F4" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* Quiet static starlight pinpoints */}
        <circle cx="140" cy="76" r="1.4" fill="#F0F4FC" opacity="0.6" />
        <circle cx="245" cy="128" r="1" fill="#C8E1FB" opacity="0.45" />
        <circle cx="332" cy="64" r="1.5" fill="#F0F4FC" opacity="0.55" />
        <circle cx="468" cy="96" r="1.1" fill="#B7B0F0" opacity="0.5" />
        <circle cx="585" cy="54" r="1.3" fill="#F0F4FC" opacity="0.45" />
        <circle cx="712" cy="118" r="1.1" fill="#C8E1FB" opacity="0.5" />
        <circle cx="848" cy="72" r="1.4" fill="#F0F4FC" opacity="0.55" />
        <circle cx="965" cy="134" r="1.2" fill="#C8E1FB" opacity="0.45" />
        <circle cx="1078" cy="84" r="1.5" fill="#F0F4FC" opacity="0.5" />
        <circle cx="188" cy="210" r="1" fill="#C8E1FB" opacity="0.35" />
        <circle cx="1032" cy="198" r="1.1" fill="#F0F4FC" opacity="0.35" />

        {/* Subtle shooting star streak (echoing upper sky in reference) */}
        <line
          x1="540"
          y1="72"
          x2="612"
          y2="54"
          stroke="url(#heroShootGrad)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Delicate crescent moon */}
        <path
          d="M 806 62 A 18 18 0 1 0 830 82 A 14.5 14.5 0 1 1 806 62 Z"
          fill="#F5E6B8"
          opacity="0.88"
        />
      </svg>

      {/* Curved layered midnight-indigo horizon hills sweeping into #070E22 */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[4] h-32 w-full sm:h-44"
      >
        <path
          d="M0 165 Q 310 72 640 132 T 1240 104 Q 1360 92 1440 112 L1440 240 L0 240 Z"
          fill="#122863"
          opacity="0.55"
        />
        <path
          d="M0 138 Q 380 218 760 156 T 1440 128 L1440 240 L0 240 Z"
          fill="#0B1940"
          opacity="0.82"
        />
        <path
          d="M0 164 Q 720 236 1440 154 L1440 240 L0 240 Z"
          fill="#070E22"
        />
      </svg>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[620px] flex-1 flex-col justify-center">
        {/* Top Flight Accent + Origin/Destination Badge */}
        <div className="flex flex-col items-center">
          <div className="mb-3 flex items-center gap-2 text-cyanGlow-300" aria-hidden="true">
            <span className="h-[1.5px] w-20 bg-gradient-to-r from-transparent via-cyanGlow-400/70 to-cyanGlow-300 sm:w-28" />
            <motion.span
              animate={{ x: [0, 4, 0], y: [0, -2, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <Plane className="h-4 w-4 -rotate-12 sm:h-5 sm:w-5" />
            </motion.span>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-cyanGlow-300/25 bg-midnight-900/80 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyanGlow-200 shadow-glass backdrop-blur-md sm:px-5 sm:text-xs">
            <Sparkles className="h-3.5 w-3.5 text-amberWarm-300" aria-hidden="true" />
            <span>
              {meta.origin} {meta.originFlag} · {meta.destination} {meta.destinationFlag}
            </span>
          </div>
        </div>

        {/* Editorial Text Hierarchy */}
        <div className="mt-6 text-left sm:mt-9">
          <h1 className="font-display text-[2.15rem] font-bold leading-[1.06] tracking-[-0.02em] text-ivory min-[380px]:text-[2.45rem] sm:text-6xl">
            <span className="text-ivory">{greetingPrefix}</span>
            {hasBroHighlight && <span className="hero-cinema-bro-accent">BRO!</span>}
          </h1>

          <p className="mt-3.5 max-w-[480px] font-display text-[1.28rem] font-medium leading-[1.32] text-ivory/92 min-[380px]:text-[1.4rem] sm:mt-5 sm:text-[1.85rem]">
            {hero.openingLead}
          </p>

          {/* Subtle Twilight Sky Divider Line */}
          <div
            aria-hidden="true"
            className="mt-4 h-[2px] w-14 rounded-full bg-gradient-to-r from-cyanGlow-300 via-royal-500 to-nebula-400 sm:mt-6 sm:w-16"
          />

          <p className="mt-3.5 max-w-[460px] text-[0.9rem] leading-relaxed text-slate-200/90 min-[380px]:text-[0.95rem] sm:mt-5 sm:text-base">
            {hero.supportingText}
          </p>
        </div>

        {/* Cleanly Blended Original Portrait — Soft Dual-Axis Feathering Across All 4 Sides */}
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
            className="hero-cinema-cta-primary group relative inline-flex min-h-[52px] w-full max-w-[390px] items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:w-auto sm:px-9 sm:py-4 sm:text-sm sm:tracking-[0.2em]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ivory/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            <span className="relative">{hero.ctaLabel}</span>
            <ChevronRight className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

          <p className="mt-4 pl-1 text-[10.5px] font-medium uppercase tracking-[0.24em] text-slate-300/85 sm:mt-5 sm:text-xs sm:tracking-[0.26em]">
            {hero.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
