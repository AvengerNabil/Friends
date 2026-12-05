import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

interface NavigationBarProps {
  visible: boolean;
}

const navItems = [
  { href: '#timeline', label: '7 Years' },
  { href: '#college-corner', label: 'The Corner' },
  { href: '#funny-memories', label: 'Laughs' },
  { href: '#gallery', label: '10 Photos' },
  { href: '#australia', label: 'BD → AU' },
  { href: '#letter', label: 'Letter' },
];

export function NavigationBar({ visible }: NavigationBarProps) {
  if (!visible) return null;

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed left-0 right-0 top-2.5 z-40 flex justify-center px-2.5 sm:top-4 sm:px-4"
    >
      <nav
        aria-label="Story navigation"
        className="glass-panel flex max-w-full items-center gap-1 rounded-full border-ivory/[0.1] bg-midnight-900/90 px-2 py-1 shadow-[0_14px_34px_-12px_rgba(8,6,7,0.82)] backdrop-blur-xl sm:gap-2 sm:px-4 sm:py-1.5"
      >
        <a
          href="#hero"
          className="inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold tracking-[0.16em] text-cyanGlow-300 transition hover:bg-ivory/5 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:gap-1.5 sm:px-2.5 sm:text-xs"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>N×S</span>
        </a>
        <span className="h-3.5 w-px shrink-0 bg-ivory/12" aria-hidden="true" />
        <div className="flex min-w-0 snap-x snap-mandatory items-center gap-0.5 overflow-x-auto pr-2 [mask-image:linear-gradient(90deg,#000_90%,transparent_100%)] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1 sm:pr-0 sm:[mask-image:none]">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex min-h-[32px] shrink-0 snap-start items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-ivory/10 hover:text-ivory focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:px-3 sm:py-1.5 sm:text-xs"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
