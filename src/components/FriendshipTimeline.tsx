import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Compass, MapPin, Plane, Sparkles } from 'lucide-react';
import { friendshipConfig, type TimelineEntry } from '../data/friendship';
import { buildImageCandidates } from '../utils/photoLoader';

function OptionalTimelinePhoto({ src, alt }: { src: string; alt: string }) {
  const candidates = buildImageCandidates(src);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [failed, setFailed] = useState(false);

  if (failed || candidates.length === 0) return null;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-amberWarm-300/25 bg-midnight-950/60">
      <img
        src={candidates[candidateIdx]}
        alt={alt}
        loading="lazy"
        onError={() => {
          if (candidateIdx + 1 < candidates.length) {
            setCandidateIdx((prev) => prev + 1);
          } else {
            setFailed(true);
          }
        }}
        className="max-h-72 w-full object-cover transition duration-500 hover:scale-[1.02]"
      />
    </div>
  );
}

function TimelineCard({ entry, index }: { entry: TimelineEntry; index: number }) {
  const isLeft = index % 2 === 0;

  if (entry.isSpecialPlace) {
    return (
      <motion.article
        initial={{ opacity: 0, y: 36 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="relative my-10 md:mx-auto md:max-w-3xl"
      >
        {/* Prominent glow behind special place card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-amberWarm-400/25 via-cyanGlow-400/25 to-nebula-500/25 blur-xl"
        />
        <div className="relative overflow-hidden rounded-3xl border border-amberWarm-300/35 bg-gradient-to-br from-[#121c42]/95 via-[#0b1330]/95 to-[#161538]/95 p-5 shadow-glass backdrop-blur-xl sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amberWarm-300/35 bg-amberWarm-300/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amberWarm-300">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {entry.chapter} · Highlight Memory
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-amberWarm-300/80" aria-hidden="true" />
              {entry.dateLabel}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
            {entry.title}
          </h3>
          <p className="mt-2 font-bengali text-2xl font-bold text-gradient-gold-nostalgia sm:text-3xl">
            {entry.subtitle}
          </p>

          {entry.specialQuote && (
            <blockquote className="mt-5 rounded-2xl border-l-2 border-amberWarm-300 bg-white/[0.04] px-5 py-4 font-serif text-lg italic leading-relaxed text-amber-50/95 sm:text-xl">
              “{entry.specialQuote}”
            </blockquote>
          )}

          <p className="mt-5 break-words text-sm leading-relaxed text-slate-300 sm:text-base">
            {entry.description}
          </p>

          {entry.optionalPhoto && (
            <OptionalTimelinePhoto src={entry.optionalPhoto} alt={entry.subtitle} />
          )}

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-slate-400">
            <span>Dhaka · Always in our story</span>
            <a
              href={entry.mapUrl ?? '#college-corner'}
              target={entry.mapUrl ? '_blank' : undefined}
              rel={entry.mapUrl ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1 rounded-full border border-amberWarm-300/30 bg-amberWarm-300/10 px-3.5 py-1.5 font-semibold text-amberWarm-300 transition hover:bg-amberWarm-300/20 hover:text-amber-200"
            >
              Visit Our Forever Place →
            </a>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
      {/* Center dot on desktop */}
      <div
        aria-hidden="true"
        className="absolute left-3 top-7 z-10 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-cyanGlow-400/60 bg-midnight-950 shadow-[0_0_18px_rgba(34,211,238,0.55)] md:left-1/2"
      >
        <span className="h-2 w-2 rounded-full bg-cyanGlow-300" />
      </div>

      {/* Left or right column placement */}
      <motion.article
        initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 18 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-8 sm:pl-10 md:pl-0 ${
          isLeft ? 'md:col-start-1 md:pr-8 md:text-right' : 'md:col-start-2 md:pl-8 md:text-left'
        }`}
      >
        <div className="glass-panel glass-card-hover rounded-3xl p-5 sm:p-7">
          <div
            className={`flex flex-wrap items-center gap-2.5 ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="rounded-full border border-royal-400/30 bg-royal-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-royal-400">
              {entry.chapter}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              {entry.id === 7 ? (
                <Plane className="h-3.5 w-3.5 text-cyanGlow-300" aria-hidden="true" />
              ) : (
                <Calendar className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              )}
              {entry.dateLabel}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-cyanGlow-300/90 sm:text-base">
            {entry.subtitle}
          </p>
          <p className="mt-3.5 whitespace-pre-line break-words text-sm leading-relaxed text-slate-300/90">
            {entry.description}
          </p>
        </div>
      </motion.article>
    </div>
  );
}

export function FriendshipTimeline() {
  const { timeline } = friendshipConfig;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="timeline" className="relative py-16 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow-pill">
            <Compass className="h-3.5 w-3.5" aria-hidden="true" />
            {timeline.sectionEyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {timeline.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {timeline.subtitle}
          </p>
        </motion.div>

        {/* Animated Timeline Spine */}
        <div ref={containerRef} className="relative mt-16 space-y-8 sm:mt-20 sm:space-y-10">
          {/* Background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-px -translate-x-1/2 bg-white/10 md:left-1/2"
          />
          {/* Glowing active scroll line */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-3 top-4 w-[2px] -translate-x-1/2 bg-gradient-to-b from-cyanGlow-400 via-royal-500 to-nebula-500 shadow-[0_0_16px_rgba(34,211,238,0.75)] md:left-1/2"
          />

          {timeline.entries.map((entry, idx) => (
            <TimelineCard key={entry.id} entry={entry} index={idx} />
          ))}

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex justify-center pt-6"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-cyanGlow-300" aria-hidden="true" />
              And the story keeps going — zero distance.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
