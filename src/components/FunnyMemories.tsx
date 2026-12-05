import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, EyeOff, Laugh, Sparkles } from 'lucide-react';
import { friendshipConfig, type FunnyMemoryItem } from '../data/friendship';

function FunnyCard({
  item,
  index,
  revealed,
  onToggle,
}: {
  item: FunnyMemoryItem;
  index: number;
  revealed: boolean;
  onToggle: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ delay: index * 0.07, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="h-full"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={revealed}
        className={`glass-panel glass-card-hover group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl p-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:p-6 ${
          revealed ? 'border-cyanGlow-400/45 shadow-cyanGlow' : ''
        }`}
      >
        {/* Top subtle glow strip */}
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 top-0 h-1 transition-opacity duration-300 ${
            revealed
              ? 'bg-gradient-to-r from-cyanGlow-400 via-royal-500 to-nebula-500 opacity-100'
              : 'bg-gradient-to-r from-royal-500/40 to-nebula-500/40 opacity-50 group-hover:opacity-100'
          }`}
        />

        <div>
          <div className="flex items-center justify-between gap-3">
            <motion.span
              whileHover={{ rotate: [0, -14, 14, -8, 0], scale: 1.2 }}
              transition={{ duration: 0.5 }}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.05] text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
              aria-hidden="true"
            >
              {item.emoji}
            </motion.span>
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
              {item.tag}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-white transition-colors group-hover:text-cyanGlow-300">
            {item.category}
          </h3>

          <AnimatePresence mode="wait">
            {!revealed ? (
              <motion.p
                key="teaser"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25 }}
                className="mt-3 text-sm leading-relaxed text-slate-300/90"
              >
                {item.teaser}
              </motion.p>
            ) : (
              <motion.div
                key="reveal"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="mt-3 rounded-2xl border border-cyanGlow-400/25 bg-cyanGlow-400/[0.07] p-4"
              >
                <p className="whitespace-pre-line break-words text-sm leading-relaxed text-cyan-50">
                  {item.revealNote}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold">
          <span className={revealed ? 'text-cyanGlow-300' : 'text-slate-400 group-hover:text-slate-200'}>
            {revealed ? 'Memory Unlocked' : 'Click to reveal memory'}
          </span>
          <span className="inline-flex items-center gap-1 text-cyanGlow-300">
            {revealed ? (
              <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export function FunnyMemories() {
  const { funnyMemories } = friendshipConfig;
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  const toggleCard = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allRevealed = funnyMemories.items.every((item) => revealedIds[item.id]);

  const toggleAll = () => {
    if (allRevealed) {
      setRevealedIds({});
    } else {
      const next: Record<string, boolean> = {};
      funnyMemories.items.forEach((item) => {
        next[item.id] = true;
      });
      setRevealedIds(next);
    }
  };

  return (
    <section id="funny-memories" className="relative py-16 sm:py-28">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <span className="eyebrow-pill">
            <Laugh className="h-3.5 w-3.5" aria-hidden="true" />
            {funnyMemories.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {funnyMemories.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {funnyMemories.subtitle}
          </p>

          <button
            type="button"
            onClick={toggleAll}
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-300 transition hover:border-cyanGlow-400/40 hover:text-cyanGlow-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {allRevealed ? 'Hide All Notes' : 'Reveal All Cards'}
          </button>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {funnyMemories.items.map((item, idx) => (
            <FunnyCard
              key={item.id}
              item={item}
              index={idx}
              revealed={Boolean(revealedIds[item.id])}
              onToggle={() => toggleCard(item.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
