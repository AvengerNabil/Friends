import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, Compass, ExternalLink, MapPin, Plane, Sparkles } from 'lucide-react';
import { friendshipConfig, type TimelineEntry } from '../data/friendship';

function OptionalTimelinePhoto({ src, alt }: { src: string; alt: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) return null;

  return (
    <div className="mt-5 overflow-hidden rounded-2xl border border-amberWarm-300/25 bg-midnight-950/60">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setFailed(true)}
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
        {/* Soft twilight indigo ambient shadow behind special place card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-3xl bg-gradient-to-r from-nebula-500/16 via-royal-500/14 to-amberWarm-300/12 blur-2xl"
        />
        <div className="relative overflow-hidden rounded-3xl border border-amberWarm-300/22 bg-gradient-to-br from-[#142352]/95 via-[#0d1839]/96 to-[#09122c]/98 p-5 shadow-glass backdrop-blur-xl sm:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-amberWarm-300/24 bg-midnight-950/60 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-amberWarm-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amberWarm-300" aria-hidden="true" />
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {entry.chapter} · Highlight Memory
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <Calendar className="h-3.5 w-3.5 text-amberWarm-300/75" aria-hidden="true" />
              {entry.dateLabel}
            </span>
          </div>

          <h3 className="mt-5 font-display text-2xl font-bold text-ivory sm:text-3xl">
            {entry.title}
          </h3>
          <p className="mt-2 font-bengali text-2xl font-bold text-gradient-gold-nostalgia sm:text-3xl">
            {entry.subtitle}
          </p>

          {entry.specialQuote && (
            <blockquote className="mt-5 rounded-2xl border-l-2 border-amberWarm-300/65 bg-ivory/[0.03] px-5 py-4 font-serif text-lg italic leading-relaxed text-ivory/90 sm:text-xl">
              “{entry.specialQuote}”
            </blockquote>
          )}

          <p className="bengali-copy mt-5 whitespace-pre-line break-words text-[0.95rem] text-slate-200/95 sm:text-[1.05rem]">
            {entry.description}
          </p>

          {entry.optionalPhoto && (
            <OptionalTimelinePhoto src={entry.optionalPhoto} alt={entry.subtitle} />
          )}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-ivory/10 pt-4 text-xs text-slate-400">
            <span>Dhaka · Always in our story</span>
            <a
              href={entry.mapUrl ?? '#college-corner'}
              target={entry.mapUrl ? '_blank' : undefined}
              rel={entry.mapUrl ? 'noopener noreferrer' : undefined}
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-amberWarm-300/28 bg-amberWarm-300/[0.08] px-3.5 py-1.5 font-semibold text-amberWarm-300 transition hover:bg-amberWarm-300/15 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-amberWarm-300"
            >
              {entry.mapUrl && <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              <span>Visit Our Forever Place →</span>
              {entry.mapUrl && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amberWarm-300/12 px-2 py-0.5 text-[10px] font-medium tracking-wide text-ivory/85">
                  <span>Open in Maps</span>
                  <ExternalLink className="h-2.5 w-2.5" aria-hidden="true" />
                </span>
              )}
            </a>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <div className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12">
      {/* Star-node constellation marker on timeline spine */}
      <div
        aria-hidden="true"
        className="absolute left-3 top-7 z-10 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-cyanGlow-300/35 bg-midnight-950/95 shadow-[0_0_16px_rgba(142,192,244,0.22)] md:left-1/2"
      >
        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-amberWarm-300" fill="currentColor">
          <path d="M8 0.8 L9.5 6.5 L15.2 8 L9.5 9.5 L8 15.2 L6.5 9.5 L0.8 8 L6.5 6.5 Z" />
        </svg>
      </div>

      {/* Delicate horizontal constellation connector arm on desktop */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-[2.6rem] hidden h-px w-8 md:block ${
          isLeft
            ? 'right-1/2 mr-3.5 bg-gradient-to-l from-cyanGlow-300/45 to-transparent'
            : 'left-1/2 ml-3.5 bg-gradient-to-r from-cyanGlow-300/45 to-transparent'
        }`}
      />

      {/* Left or right column placement with gentle asymmetrical vertical rhythm */}
      <motion.article
        initial={{ opacity: 0, x: isLeft ? -28 : 28, y: 18 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className={`pl-8 sm:pl-10 md:pl-0 ${
          isLeft
            ? 'md:col-start-1 md:pr-8 md:text-right'
            : 'md:col-start-2 md:mt-6 md:pl-8 md:text-left'
        }`}
      >
        <div className="glass-panel glass-card-hover rounded-3xl p-5 sm:p-7">
          <div
            className={`flex flex-wrap items-center gap-2.5 ${
              isLeft ? 'md:justify-end' : 'md:justify-start'
            }`}
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyanGlow-300/20 bg-midnight-950/60 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyanGlow-300">
              <span className="h-1.5 w-1.5 rounded-full bg-amberWarm-300/85" aria-hidden="true" />
              {entry.chapter}
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-slate-400">
              {entry.id === 7 ? (
                <Plane className="h-3.5 w-3.5 text-cyanGlow-300" aria-hidden="true" />
              ) : (
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              )}
              {entry.dateLabel}
            </span>
          </div>

          <h3 className="mt-4 font-display text-xl font-bold text-ivory sm:text-2xl">
            {entry.title}
          </h3>
          <p className="mt-1.5 text-sm font-medium text-cyanGlow-300/90 sm:text-base">
            {entry.subtitle}
          </p>
          <p
            className={`mt-3.5 whitespace-pre-line break-words text-slate-300/95 ${
              /[\u0980-\u09FF]/.test(entry.description)
                ? 'bengali-copy text-[0.94rem] sm:text-[1rem]'
                : 'text-sm leading-relaxed'
            }`}
          >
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
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ivory sm:text-5xl">
            {timeline.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
            {timeline.subtitle}
          </p>
        </motion.div>

        {/* Animated Timeline Spine */}
        <div ref={containerRef} className="relative mt-14 space-y-8 sm:mt-16 sm:space-y-10">
          {/* Constellation spine background track */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-px -translate-x-1/2 border-l border-dashed border-cyanGlow-300/20 md:left-1/2"
          />
          {/* Calm constellation progress connector */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
            className="absolute bottom-4 left-3 top-4 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-amberWarm-300/75 via-cyanGlow-300/75 to-nebula-400/70 md:left-1/2"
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
