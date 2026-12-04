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
  const isInView = useInView(ref, { once: true, amount: 0.5 });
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
  const { meta, gallery } = friendshipConfig;
  const exactDays = useMemo(
    () => computeConfiguredDays(meta.friendshipStartDate),
    [meta.friendshipStartDate]
  );

  const stats = [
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
      value: gallery.photos.length,
      prefix: '',
      suffix: '',
      label: 'Shared Photographs',
      detail: 'Ten real frames kept forever',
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
      accent: 'text-emerald-300',
    },
  ];

  return (
    <section id="stats" className="relative py-20 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="text-center"
        >
          <span className="eyebrow-pill">BY THE NUMBERS</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            What Seven Years Looks Like
          </h2>
        </motion.div>

        <div
          className={`mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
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
                className="glass-panel glass-card-hover flex flex-col items-center rounded-3xl p-6 text-center"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05]">
                  <Icon className={`h-5 w-5 ${stat.accent}`} aria-hidden="true" />
                </div>
                <p className={`mt-5 font-display text-4xl font-bold sm:text-5xl ${stat.accent}`}>
                  <AnimatedNumber
                    target={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </p>
                <h3 className="mt-2 font-display text-base font-semibold text-white">
                  {stat.label}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">{stat.detail}</p>
              </motion.div>
            );
          })}
        </div>

        {exactDays === null && (
          <p className="mt-6 text-center text-xs text-slate-500">
            Want to display exact days of friendship too? Set{' '}
            <code className="rounded bg-white/5 px-1.5 py-0.5 text-slate-300">
              meta.friendshipStartDate
            </code>{' '}
            in <code className="rounded bg-white/5 px-1.5 py-0.5 text-slate-300">src/data/friendship.ts</code>.
          </p>
        )}
      </div>
    </section>
  );
}
