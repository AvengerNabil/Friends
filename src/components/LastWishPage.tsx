import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Image as ImageIcon, Sparkles } from 'lucide-react';

interface LastWishPageProps {
  onBack: () => void;
}

const LAST_WISH_SRC = '/images/last-wish.jpg';

export function LastWishPage({ onBack }: LastWishPageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <main className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pb-28 pt-12 sm:px-8 sm:pb-24 sm:pt-16">
      {/* Soft twilight indigo & horizon-blue ambient light */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/3 top-1/4 h-[26rem] w-[34rem] -translate-x-1/2 rounded-full bg-nebula-500/[0.14] blur-[140px]" />
        <div className="absolute right-1/4 top-1/3 h-[24rem] w-[32rem] rounded-full bg-royal-500/[0.14] blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/2 h-[22rem] w-[30rem] -translate-x-1/2 rounded-full bg-cyanGlow-500/[0.1] blur-[130px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center"
      >
        <span className="eyebrow-pill">
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          NOKIB × SAMI
        </span>

        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-ivory sm:text-5xl">
          <span className="text-gradient-brotherhood">The Last Wish</span>
        </h1>

        {/* Dedicated Real Photo Card on Deep Midnight-Indigo Glass */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel mt-8 w-full overflow-hidden rounded-[2rem] border border-cyanGlow-300/20 p-3 shadow-[0_26px_68px_-24px_rgba(3,7,18,0.9)] sm:p-4"
        >
          <div className="relative overflow-hidden rounded-[1.35rem] bg-[#070e22] ring-1 ring-inset ring-ivory/10">
            {!failed ? (
              <>
                <img
                  src={LAST_WISH_SRC}
                  alt="The last wish from Nokib to Sami"
                  loading="eager"
                  decoding="async"
                  onError={() => setFailed(true)}
                  className="block h-auto w-full origin-bottom scale-[1.025] object-contain brightness-[0.95]"
                />
                {/* Soft midnight-indigo atmospheric corner veil to conceal distracting top-right brand logo */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-0 h-[30%] w-[34%] bg-[radial-gradient(ellipse_115%_115%_at_92%_12%,#070e22_0%,#070e22_58%,rgba(7,14,34,0.88)_74%,transparent_100%)]"
                />
                {/* Balanced subtle dark top-left corner shadow & perimeter cohesion vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-0 top-0 h-[24%] w-[26%] bg-[radial-gradient(ellipse_at_top_left,rgba(7,14,34,0.52)_0%,transparent_75%)]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[inset_0_0_26px_8px_rgba(7,14,34,0.46)]"
                />
              </>
            ) : (
              <div className="flex min-h-[280px] flex-col items-center justify-center p-8 text-center">
                <ImageIcon className="h-8 w-8 text-cyanGlow-300" aria-hidden="true" />
                <p className="mt-3 text-sm text-slate-300">
                  Image not found at <code className="text-cyanGlow-300">public/images/last-wish.jpg</code>
                </p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Back to Main Tribute Button */}
        <div className="mt-9">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyanGlow-300/30 bg-midnight-900/90 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-cyanGlow-300 shadow-glass transition hover:border-cyanGlow-300/50 hover:bg-midnight-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Main Page
          </button>
        </div>
      </motion.div>
    </main>
  );
}
