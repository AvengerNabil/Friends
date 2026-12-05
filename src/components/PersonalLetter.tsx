import { motion } from 'framer-motion';
import { Feather } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

function renderParagraphWithBengali(text: string, bengaliPhrase: string) {
  if (!text.includes(bengaliPhrase)) {
    return text;
  }
  const parts = text.split(bengaliPhrase);
  return (
    <>
      {parts[0]}
      <span className="font-bengali font-semibold text-amberWarm-300">{bengaliPhrase}</span>
      {parts.slice(1).join(bengaliPhrase)}
    </>
  );
}

export function PersonalLetter() {
  const { letter, meta } = friendshipConfig;

  return (
    <section id="letter" className="relative py-16 sm:py-28">
      {/* Subtle warm lamp spotlight */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[38rem] w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyanGlow-400/[0.06] blur-[150px]" />
      </div>

      <div className="section-container relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="eyebrow-pill">
            <Feather className="h-3.5 w-3.5" aria-hidden="true" />
            {letter.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ivory sm:text-5xl">
            {letter.title}
          </h2>
        </motion.div>

        {/* Deep Midnight-Indigo Stationery Card */}
        <motion.article
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative mt-10 overflow-hidden rounded-[1.75rem] border border-cyanGlow-300/15 bg-gradient-to-b from-[#122048]/95 via-[#0b1533]/98 to-[#070e22]/98 p-5 shadow-[0_28px_72px_-28px_rgba(3,7,18,0.9)] backdrop-blur-xl sm:mt-12 sm:rounded-[2rem] sm:p-12 md:p-16"
        >
          {/* Decorative stationery inner hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 rounded-[1.5rem] border border-ivory/[0.05]"
          />

          {/* Subtle top crest */}
          <div className="relative flex items-center justify-between border-b border-ivory/10 pb-6">
            <div>
              <p className="font-handwriting text-3xl font-semibold text-cyanGlow-300 sm:text-4xl">
                {letter.salutation}
              </p>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-cyanGlow-300/24 bg-cyanGlow-400/[0.08] font-display text-xs font-bold tracking-widest text-cyanGlow-300">
              N×S
            </div>
          </div>

          {/* Letter Body with staggered gentle reveal */}
          <div className="relative mt-7 space-y-5 font-serif text-[1.14rem] leading-[1.8] text-ivory/95 sm:mt-9 sm:space-y-6 sm:text-2xl sm:leading-[1.85]">
            {letter.paragraphs.map((paragraph, idx) => {
              const isShortPunch = paragraph.length < 36;
              const isBengaliParagraph =
                /[\u0980-\u09FF]/.test(paragraph) && !paragraph.includes(meta.specialPlaceBengali);
              return (
                <motion.p
                  key={`${idx}-${paragraph.slice(0, 18)}`}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{
                    duration: 0.6,
                    delay: Math.min(idx * 0.03, 0.25),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`whitespace-pre-line break-words ${
                    isBengaliParagraph
                      ? 'bengali-copy text-[1.04rem] text-ivory/90 sm:text-[1.22rem]'
                      : isShortPunch
                        ? 'font-medium text-ivory'
                        : 'text-slate-200/90'
                  }`}
                >
                  {renderParagraphWithBengali(paragraph, meta.specialPlaceBengali)}
                </motion.p>
              );
            })}
          </div>

          {/* Handwritten Signature */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8 }}
            className="relative mt-12 border-t border-ivory/10 pt-8 text-right"
          >
            <p className="font-serif text-lg italic text-slate-300">{letter.signOffLead}</p>
            <p className="mt-1 font-handwriting text-4xl font-bold text-gradient-brotherhood sm:text-5xl">
              {letter.signOffName}
            </p>
          </motion.div>
        </motion.article>
      </div>
    </section>
  );
}
