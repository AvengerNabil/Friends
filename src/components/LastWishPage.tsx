import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Image as ImageIcon, Sparkles } from 'lucide-react';
import { buildImageCandidates } from '../utils/photoLoader';

interface LastWishPageProps {
  onBack: () => void;
}

const LAST_WISH_SRC = '/images/last-wish.jpg';

export function LastWishPage({ onBack }: LastWishPageProps) {
  const candidates = buildImageCandidates(LAST_WISH_SRC);
  const [candidateIdx, setCandidateIdx] = useState(0);
  const [failed, setFailed] = useState(candidates.length === 0);

  return (
    <main className="relative z-10 flex min-h-[100svh] w-full flex-col items-center justify-center px-5 pb-28 pt-12 sm:px-8 sm:py-16">
      {/* Subtle cosmic ambient glow */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[26rem] w-[34rem] -translate-x-1/2 rounded-full bg-royal-600/20 blur-[140px]" />
        <div className="absolute bottom-1/4 left-1/2 h-[22rem] w-[30rem] -translate-x-1/2 rounded-full bg-nebula-600/15 blur-[130px]" />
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

        <h1 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
          <span className="text-gradient-brotherhood">The Last Wish</span>
        </h1>

        {/* Dedicated Photo Card on Dark Cosmic Glass */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-panel mt-8 w-full overflow-hidden rounded-[2rem] border border-cyanGlow-400/25 p-3 shadow-[0_28px_80px_-24px_rgba(0,0,0,0.9)] sm:p-4"
        >
          <div className="relative overflow-hidden rounded-2xl bg-midnight-950/80">
            {!failed ? (
              <img
                src={candidates[candidateIdx]}
                alt="The last wish from Nokib to Sami"
                loading="eager"
                decoding="async"
                onError={() => {
                  if (candidateIdx + 1 < candidates.length) {
                    setCandidateIdx((prev) => prev + 1);
                  } else {
                    setFailed(true);
                  }
                }}
                className="block h-auto w-full object-contain"
              />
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
            className="inline-flex items-center gap-2.5 rounded-full border border-cyanGlow-400/40 bg-cyanGlow-400/10 px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.22em] text-cyanGlow-300 shadow-cyanGlow transition hover:scale-[1.02] hover:border-cyanGlow-300 hover:bg-cyanGlow-400/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Main Page
          </button>
        </div>
      </motion.div>
    </main>
  );
}
