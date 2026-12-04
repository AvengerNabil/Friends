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
      className="fixed left-0 right-0 top-4 z-40 flex justify-center px-4"
    >
      <nav
        aria-label="Story navigation"
        className="glass-panel flex items-center gap-1 rounded-full px-3 py-2 sm:gap-2 sm:px-5"
      >
        <a
          href="#hero"
          className="flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-bold tracking-[0.2em] text-cyanGlow-300 transition hover:text-white"
        >
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          <span>N×S</span>
        </a>
        <span className="h-4 w-px bg-white/10" aria-hidden="true" />
        <div className="flex items-center gap-0.5 overflow-x-auto sm:gap-1">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium text-slate-300 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:px-3 sm:text-xs"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </motion.header>
  );
}
