import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, Sparkles, Stars, X } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import { ambientAudio } from '../utils/audioEngine';

interface FinalSurpriseProps {
  onOpenLastWish: () => void;
}

export function FinalSurprise({ onOpenLastWish }: FinalSurpriseProps) {
  const { finalSurprise } = friendshipConfig;
  const [isOpen, setIsOpen] = useState(false);
  const [phase, setPhase] = useState<'message' | 'finale'>('message');

  const triggerSurprise = () => {
    setPhase('message');
    setIsOpen(true);
    ambientAudio.playSoftChime();
  };

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <section id="final-surprise" className="relative py-16 sm:py-28">
      <div className="section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="glass-panel relative mx-auto max-w-3xl overflow-hidden rounded-[1.85rem] px-5 py-12 sm:rounded-[2.2rem] sm:px-14 sm:py-20"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 h-56 w-96 -translate-x-1/2 rounded-full bg-cyanGlow-400/[0.08] blur-[90px]"
          />

          <span className="eyebrow-pill">
            <Stars className="h-3.5 w-3.5" aria-hidden="true" />
            THE FINAL CHAPTER
          </span>

          <h2 className="mt-6 font-display text-3xl font-bold text-ivory sm:text-5xl">
            Before You Close This Page...
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
            Dim the lights, take a second, and tap below for the final message from your brother.
          </p>

          <div className="mt-10">
            <button
              type="button"
              onClick={triggerSurprise}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-cyanGlow-300/35 bg-gradient-to-r from-[#142254] via-[#233a82] to-[#343c8e] px-9 py-4 font-display text-sm font-bold tracking-[0.18em] text-ivory shadow-glass transition-all duration-300 hover:-translate-y-0.5 hover:border-cyanGlow-200/55 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight-950 sm:px-11 sm:py-5 sm:text-base"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-ivory/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              <Sparkles className="relative h-5 w-5 text-cyanGlow-300" aria-hidden="true" />
              <span className="relative">{finalSurprise.buttonLabel}</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Fullscreen Quiet Evening Dedication Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            role="dialog"
            aria-modal="true"
            aria-label="Final Brotherhood Surprise"
            className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-y-auto bg-gradient-to-b from-[#0c1438] via-[#081028] to-[#060c1f] px-5 pb-28 pt-14 sm:py-16"
          >
            {/* Soft twilight indigo & horizon-cobalt ambient atmosphere */}
            <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
              <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-nebula-500/[0.14] blur-[140px]" />
              <div className="absolute bottom-1/4 left-1/2 h-[22rem] w-[36rem] -translate-x-1/2 rounded-full bg-royal-500/[0.14] blur-[130px]" />
            </div>

            {/* Close button */}
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close final surprise"
              className="fixed right-5 top-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative z-20 mx-auto w-full max-w-3xl text-center">
              <AnimatePresence mode="wait">
                {phase === 'message' ? (
                  <motion.div
                    key="message-stage"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, y: -24, filter: 'blur(8px)' }}
                    transition={{ duration: 0.7 }}
                    className="space-y-5"
                  >
                    <motion.p
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2, duration: 0.7 }}
                      className="text-xs font-semibold uppercase tracking-[0.34em] text-cyanGlow-300"
                    >
                      {finalSurprise.eyebrow}
                    </motion.p>

                    <div className="space-y-4 pt-4">
                      {finalSurprise.paragraphs.map((line, idx) => (
                        <motion.p
                          key={line}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            delay: 0.55 + idx * 0.55,
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`font-serif text-xl leading-relaxed sm:text-2xl md:text-[1.7rem] ${
                            idx === 0
                              ? 'font-handwriting text-3xl text-cyanGlow-300 sm:text-4xl'
                              : idx === finalSurprise.paragraphs.length - 1
                                ? 'font-semibold text-white'
                                : 'text-slate-200/95'
                          }`}
                        >
                          {line}
                        </motion.p>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        delay: 0.65 + finalSurprise.paragraphs.length * 0.55,
                        duration: 0.8,
                      }}
                      className="pt-8"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setPhase('finale');
                          ambientAudio.playSoftChime();
                        }}
                        className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-cyanGlow-200/45 bg-gradient-to-r from-[#1c3170] via-[#2c4da3] to-[#474ea8] px-8 py-4 font-display text-xs font-bold uppercase tracking-[0.22em] text-ivory shadow-[0_14px_38px_-12px_rgba(100,159,226,0.45),inset_0_1px_0_rgba(255,255,255,0.22)] transition duration-300 hover:-translate-y-0.5 hover:border-cyanGlow-200/70 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300 sm:px-10 sm:text-sm"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        <span className="relative">ONE LAST THING BEFORE YOU FLY</span>
                      </button>
                    </motion.div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="finale-stage"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col items-center"
                  >
                    <div className="space-y-2">
                      {finalSurprise.finalHeadlineLines.map((line, idx) => (
                        <motion.h2
                          key={line}
                          initial={{ opacity: 0, y: 24 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + idx * 0.3, duration: 0.85 }}
                          className={`font-display text-2xl font-bold tracking-tight sm:text-4xl md:text-5xl ${
                            idx === 1 ? 'text-gradient-brotherhood' : 'text-white'
                          }`}
                        >
                          {line}
                        </motion.h2>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.95, duration: 0.8 }}
                      className="mt-10 rounded-3xl border border-cyanGlow-400/30 bg-white/[0.04] px-8 py-6 backdrop-blur-xl sm:px-12"
                    >
                      <p className="font-display text-3xl font-bold tracking-[0.22em] text-white sm:text-5xl">
                        {finalSurprise.brothersMark}
                      </p>
                      <p className="mt-3 font-display text-sm font-semibold tracking-[0.4em] text-cyanGlow-300 sm:text-base">
                        {finalSurprise.closingMotto}
                      </p>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.45, duration: 0.9 }}
                      className="mt-10 space-y-2 font-serif text-lg italic text-slate-300 sm:text-xl"
                    >
                      {finalSurprise.heartMessageLines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 2.0, duration: 0.7 }}
                      className="mt-10 flex items-center justify-center gap-3.5 sm:mt-11 sm:gap-4"
                    >
                      <button
                        type="button"
                        onClick={() => setIsOpen(false)}
                        aria-label="Back to our journey"
                        title="Back to our journey"
                        className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-cyanGlow-300/25 bg-midnight-900/75 text-slate-200 backdrop-blur-md transition hover:border-cyanGlow-200/50 hover:bg-midnight-800 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300"
                      >
                        <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setIsOpen(false);
                          onOpenLastWish();
                        }}
                        className="group relative inline-flex min-h-[50px] items-center justify-center gap-2.5 overflow-hidden rounded-full border border-cyanGlow-200/75 bg-gradient-to-r from-[#2c54a8] via-[#4a7fd1] to-[#7c74cf] px-8 py-3.5 font-display text-xs font-bold uppercase tracking-[0.22em] text-white shadow-[0_14px_40px_-10px_rgba(142,192,244,0.55),inset_0_1px_0_rgba(255,255,255,0.35)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-white/80 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-200 sm:px-10 sm:text-sm"
                      >
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        <Sparkles className="relative h-4 w-4 text-amberWarm-300" aria-hidden="true" />
                        <span className="relative">THE LAST WISH</span>
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
