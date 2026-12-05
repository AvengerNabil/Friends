import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, Camera, Globe2, Shield, Sparkles } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

function AnimatedNumber({
  target,
  prefix = '',
  suffix = '',
}: {
  target: number;
  prefix?: string;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      setDisplay(target);
      return;
    }

    const duration = 1250;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {prefix}
      {display.toLocaleString()}
      {suffix}
    </span>
  );
}

function computeConfiguredDays(isoDate: string): number | null {
  const trimmed = isoDate.trim();
  if (!trimmed) return null;
  const parsed = new Date(`${trimmed}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return null;
  const diffMs = Date.now() - parsed.getTime();
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  return days >= 0 ? days : null;
}

export function FriendshipCounter() {
  const { meta } = friendshipConfig;
  const exactDays = useMemo(
    () => computeConfiguredDays(meta.friendshipStartDate),
    [meta.friendshipStartDate]
  );

  const stats: Array<{
    id: string;
    icon: typeof Sparkles;
    value?: number;
    displayText?: string;
    prefix?: string;
    suffix?: string;
    label: string;
    detail: string;
    accent: string;
  }> = [
    {
      id: 'years',
      icon: Sparkles,
      value: meta.approxYears,
      prefix: '~',
      suffix: '',
      label: 'Years of Friendship',
      detail: 'Approximately seven unforgettable years',
      accent: 'text-cyanGlow-300',
    },
    ...(exactDays !== null
      ? [
          {
            id: 'days',
            icon: CalendarDays,
            value: exactDays,
            prefix: '',
            suffix: '',
            label: 'Real Days of Brotherhood',
            detail: `Counted live since ${meta.friendshipStartDate}`,
            accent: 'text-amberWarm-300',
          },
        ]
      : []),
    {
      id: 'photos',
      icon: Camera,
      displayText: '∞',
      label: 'Infinity Moments',
      detail: 'Countless memories kept forever',
      accent: 'text-royal-400',
    },
    {
      id: 'countries',
      icon: Globe2,
      value: 2,
      prefix: '',
      suffix: '',
      label: 'Countries',
      detail: `${meta.origin} ${meta.originFlag} & ${meta.destination} ${meta.destinationFlag}`,
      accent: 'text-nebula-400',
    },
    {
      id: 'brotherhood',
      icon: Shield,
      value: 1,
      prefix: '',
      suffix: '',
      label: 'Unbreakable Brotherhood',
      detail: 'Zero distance between brothers',
      accent: 'text-sage-300',
    },
  ];

  return (
    <section id="stats" className="relative py-16 sm:py-24">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <span className="eyebrow-pill">BY THE NUMBERS</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-ivory sm:text-4xl">
            What Seven Years Looks Like
          </h2>
        </motion.div>

        <div
          className={`mt-10 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-5 ${
            stats.length === 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          }`}
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.08, duration: 0.6 }}
                className={`glass-panel glass-card-hover relative flex flex-col items-center overflow-hidden rounded-3xl p-4 text-center sm:p-6 ${
                  idx % 2 === 1 ? 'lg:translate-y-3' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-cyanGlow-300/35 to-transparent"
                />
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-ivory/10 bg-ivory/[0.04] sm:h-12 sm:w-12">
                  <Icon className={`h-5 w-5 ${stat.accent}`} aria-hidden="true" />
                </div>
                <p className={`mt-4 font-display text-3xl font-bold sm:mt-5 sm:text-5xl ${stat.accent}`}>
                  {stat.displayText ? (
                    <span>{stat.displayText}</span>
                  ) : (
                    <AnimatedNumber
                      target={stat.value ?? 0}
                      prefix={stat.prefix}
                      suffix={stat.suffix}
                    />
                  )}
                </p>
                <h3 className="mt-1.5 font-display text-sm font-semibold text-ivory sm:mt-2 sm:text-base">
                  {stat.label}
                </h3>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-400 sm:text-xs">{stat.detail}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
