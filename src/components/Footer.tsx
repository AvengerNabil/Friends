import { ArrowUp } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

export function Footer() {
  const { meta, finalSurprise } = friendshipConfig;

  return (
    <footer className="relative border-t border-ivory/10 pb-28 pt-12 sm:pb-24 sm:pt-14">
      <div className="section-container flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-lg font-bold tracking-[0.24em] text-ivory">
            {finalSurprise.brothersMark}
          </p>
          <p className="mt-1.5 text-xs text-slate-400">
            From{' '}
            <span className="font-bengali text-sm text-amberWarm-300">
              {meta.specialPlaceBengali}
            </span>{' '}
            to {meta.destination} {meta.destinationFlag} · {finalSurprise.closingMotto}
          </p>
        </div>

        <a
          href="#hero"
          className="inline-flex items-center gap-2 rounded-full border border-ivory/12 bg-ivory/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-300 transition hover:border-cyanGlow-300/35 hover:text-cyanGlow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
        >
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          Back To Top
        </a>
      </div>
    </footer>
  );
}
