import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { KeyRound, Lock, Unlock } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

export function SecretMessage() {
  const { secretMessage } = friendshipConfig;
  const [input, setInput] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  if (!secretMessage.enabled) return null;

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleaned = input.trim().toLowerCase();
    const expected = secretMessage.password.trim().toLowerCase();

    if (cleaned && cleaned === expected) {
      setUnlocked(true);
      setError('');
    } else {
      setError("Not quite, bro! Try again (or check the hint below).");
    }
  };

  return (
    <section id="secret" className="relative py-16 sm:py-24">
      <div className="section-container max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="glass-panel rounded-[2rem] p-7 text-center sm:p-10"
        >
          <span className="eyebrow-pill">
            {unlocked ? (
              <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {secretMessage.eyebrow}
          </span>

          <h2 className="mt-5 font-display text-2xl font-bold text-ivory sm:text-3xl">
            {secretMessage.title}
          </h2>

          <AnimatePresence mode="wait">
            {!unlocked ? (
              <motion.form
                key="locked-form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSubmit}
                className="mt-4"
              >
                <p className="text-sm leading-relaxed text-slate-400">
                  {secretMessage.subtitle}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <label htmlFor="brotherhood-passcode" className="sr-only">
                    Secret password
                  </label>
                  <div className="relative flex-1">
                    <KeyRound
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      id="brotherhood-passcode"
                      type="password"
                      value={input}
                      onChange={(e) => {
                        setInput(e.target.value);
                        if (error) setError('');
                      }}
                      placeholder="Enter secret word..."
                      autoComplete="off"
                      className="w-full rounded-2xl border border-ivory/12 bg-midnight-950/85 py-3.5 pl-11 pr-4 text-sm text-ivory placeholder:text-slate-400 focus:border-cyanGlow-300/45 focus:outline-none focus:ring-2 focus:ring-cyanGlow-400/20"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-2xl border border-cyanGlow-300/30 bg-gradient-to-r from-[#17285e] to-[#284592] px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.2em] text-ivory shadow-glass transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-300"
                  >
                    Unlock
                  </button>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-3 text-xs font-medium text-amberWarm-300"
                  >
                    {error}
                  </motion.p>
                )}

                <p className="mt-4 text-[11px] text-slate-400">{secretMessage.hint}</p>
              </motion.form>
            ) : (
              <motion.div
                key="unlocked-note"
                initial={{ opacity: 0, scale: 0.96, y: 12 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.55 }}
                className="mt-6 rounded-2xl border border-cyanGlow-300/22 bg-midnight-950/65 p-6 text-left"
              >
                <h3 className="font-display text-lg font-bold text-cyanGlow-300">
                  {secretMessage.revealedHeading}
                </h3>
                <div className="bengali-copy mt-3 space-y-3 text-base text-ivory/95 sm:text-lg">
                  {secretMessage.revealedMessage.map((line, idx) => (
                    <p key={`${idx}-${line}`}>{line}</p>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setUnlocked(false);
                    setInput('');
                  }}
                  className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400 transition hover:text-cyanGlow-300"
                >
                  Lock Again
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
