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
      className="fixed left-0 right-0 top-3 z-40 flex justify-center px-3 sm:top-4 sm:px-4"
    >
      <nav
        aria-label="Story navigation"
        className="glass-panel flex max-w-full items-center gap-1 rounded-full px-2.5 py-1.5 sm:gap-2 sm:px-5 sm:py-2"
      >
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[11px] font-bold tracking-[0.18em] text-cyanGlow-300 transition hover:text-white sm:gap-2 sm:px-2.5 sm:text-xs"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>N×S</span>
        </a>
        <span className="h-4 w-px shrink-0 bg-white/10" aria-hidden="true" />
        <div className="flex items-center gap-0.5 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:px-3 sm:py-1 sm:text-xs"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
