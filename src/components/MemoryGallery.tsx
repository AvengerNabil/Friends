import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Grid2X2,
  Image as ImageIcon,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { friendshipConfig, type MemoryPhoto } from '../data/friendship';

type LayoutMode = 'polaroid' | 'masonry';

interface ResolvedPhotoProps {
  photo: MemoryPhoto;
  className?: string;
}

function SmartMemoryImage({ photo, className = '' }: ResolvedPhotoProps) {
  const [missing, setMissing] = useState(!photo.src);

  useEffect(() => {
    setMissing(!photo.src);
  }, [photo.src]);

  if (missing) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#142350] via-[#0d1836] to-[#070e22] p-6 text-center ${className}`}
      >
        <span className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-cyanGlow-300/75">
          Frame {String(photo.id).padStart(2, '0')} / 10
        </span>
        <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyanGlow-300/20 bg-cyanGlow-400/10 text-cyanGlow-300">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-base font-semibold text-ivory">{photo.caption}</p>
      </div>
    );
  }

  return (
    <img
      src={photo.src}
      alt={`${photo.caption} — Nokib and Sami memory ${photo.id}`}
      loading="lazy"
      decoding="async"
      onError={() => setMissing(true)}
      className={`h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] ${className}`}
    />
  );
}

export function MemoryGallery() {
  const { gallery } = friendshipConfig;
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('polaroid');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openLightbox = (index: number) => {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    window.requestAnimationFrame(() => {
      previousFocusRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.photos.length) % gallery.photos.length
    );
  }, [gallery.photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % gallery.photos.length));
  }, [gallery.photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    // Focus close button immediately on open
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrev();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }
      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey) {
          if (document.activeElement === first || !dialogRef.current.contains(document.activeElement)) {
            event.preventDefault();
            last.focus();
          }
        } else if (document.activeElement === last || !dialogRef.current.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, closeLightbox, showNext, showPrev]);

  const activePhoto = activeIndex !== null ? gallery.photos[activeIndex] : null;

  const getAspectClass = (photo: MemoryPhoto, mode: LayoutMode) => {
    if (mode === 'polaroid') {
      return photo.orientation === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]';
    }
    if (photo.orientation === 'portrait') return 'aspect-[3/4]';
    if (photo.orientation === 'landscape') return 'aspect-[4/3]';
    return 'aspect-square';
  };

  return (
    <section id="gallery" className="relative py-16 sm:py-28">
      <div className="section-container">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center"
        >
          <span className="eyebrow-pill">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            {gallery.eyebrow}
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ivory sm:text-5xl">
            {gallery.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {gallery.subtitle}
          </p>

          {/* Layout Toggle */}
          <div className="mt-7 flex items-center justify-center">
            <div
              role="group"
              aria-label="Gallery layout"
              className="inline-flex rounded-full border border-ivory/10 bg-midnight-900/80 p-1"
            >
              <button
                type="button"
                onClick={() => setLayoutMode('polaroid')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  layoutMode === 'polaroid'
                    ? 'border border-cyanGlow-300/30 bg-gradient-to-r from-[#17285e] to-[#26428e] text-ivory shadow-glass'
                    : 'text-slate-400 hover:text-ivory'
                }`}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Polaroid View
              </button>
              <button
                type="button"
                onClick={() => setLayoutMode('masonry')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  layoutMode === 'masonry'
                    ? 'border border-cyanGlow-300/30 bg-gradient-to-r from-[#17285e] to-[#26428e] text-ivory shadow-glass'
                    : 'text-slate-400 hover:text-ivory'
                }`}
              >
                <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
                Masonry View
              </button>
            </div>
          </div>
        </motion.div>

        {/* 10-Photo Layout — Clean straight frames on narrow Android screens, subtle tilt on sm+ */}
        {layoutMode === 'polaroid' ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {gallery.photos.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (index % 3) * 0.06, duration: 0.55 }}
                whileHover={{ y: -6 }}
                className={`group polaroid-frame glass-card-hover relative overflow-hidden rounded-[1.65rem] p-3.5 pb-5 sm:p-4 sm:pb-6 ${
                  index % 2 === 0 ? 'sm:-rotate-[0.8deg]' : 'sm:rotate-[0.8deg]'
                } sm:hover:rotate-0 ${
                  index === 9 ? 'sm:col-span-2 lg:col-span-1 lg:col-start-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
                  aria-label={`Open photo ${photo.id}: ${photo.caption}`}
                >
                  <div
                    className={`relative w-full overflow-hidden rounded-2xl border border-white/[0.08] bg-midnight-950 ${getAspectClass(photo, 'polaroid')}`}
                  >
                    <SmartMemoryImage photo={photo} />
                    {/* Subtle bottom dark gradient scrim for visual depth */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/55 via-transparent to-midnight-950/20"
                    />
                    <div className="pointer-events-none absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-midnight-950/80 text-white opacity-90 shadow-[0_4px_14px_rgba(0,0,0,0.6)] backdrop-blur-md transition duration-300 sm:h-9 sm:w-9 sm:opacity-0 sm:group-hover:opacity-100">
                      <Maximize2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <figcaption className="mt-3 flex items-start justify-between gap-3 rounded-xl border border-white/[0.07] bg-midnight-950/75 px-3 py-2.5 backdrop-blur-md sm:mt-3.5">
                    <div className="min-w-0">
                      <p className="break-words font-handwriting text-xl font-semibold leading-snug tracking-wide text-slate-100 sm:text-2xl">
                        {photo.caption}
                      </p>
                      {photo.note.trim() && (
                        <p className="mt-1 bengali-copy text-xs text-slate-300/90">{photo.note}</p>
                      )}
                    </div>
                    <span className="mt-0.5 shrink-0 rounded-full border border-cyanGlow-400/25 bg-midnight-900/90 px-2.5 py-0.5 font-display text-[11px] font-semibold text-cyanGlow-300 backdrop-blur-md">
                      #{String(photo.id).padStart(2, '0')}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="mt-10 columns-1 gap-5 space-y-5 sm:mt-14 sm:columns-2 sm:gap-6 sm:space-y-6 lg:columns-3">
            {gallery.photos.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (index % 3) * 0.06, duration: 0.55 }}
                className="group glass-panel glass-card-hover break-inside-avoid overflow-hidden rounded-3xl"
              >
                <button
                  type="button"
                  onClick={() => openLightbox(index)}
                  className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
                  aria-label={`Open photo ${photo.id}: ${photo.caption}`}
                >
                  <div
                    className={`relative w-full overflow-hidden bg-midnight-950 ${getAspectClass(photo, 'masonry')}`}
                  >
                    <SmartMemoryImage photo={photo} />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/95 via-midnight-950/25 to-midnight-950/20 opacity-90 transition group-hover:opacity-100" />
                    <span className="pointer-events-none absolute left-3 top-3 rounded-full border border-white/15 bg-midnight-950/80 px-2.5 py-0.5 font-display text-[11px] font-semibold tracking-wider text-cyanGlow-300 shadow-[0_4px_14px_rgba(0,0,0,0.65)] backdrop-blur-md">
                      #{String(photo.id).padStart(2, '0')}
                    </span>
                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2.5 rounded-2xl border border-white/12 bg-midnight-950/78 px-3.5 py-2.5 shadow-[0_10px_28px_rgba(0,0,0,0.7)] backdrop-blur-md sm:bottom-3.5 sm:left-3.5 sm:right-3.5">
                      <div className="min-w-0">
                        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyanGlow-300">
                          Memory {String(photo.id).padStart(2, '0')}
                        </span>
                        <p className="mt-0.5 break-words font-display text-sm font-bold leading-snug text-white sm:text-base">
                          {photo.caption}
                        </p>
                      </div>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md">
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </button>
              </motion.figure>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Focus-Trapped, Touch-Swipeable Cinema Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            ref={dialogRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: Photo ${activePhoto.id} of ${gallery.photos.length} — ${activePhoto.caption}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/95 p-3 backdrop-blur-xl sm:p-8"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 14 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92svh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-midnight-900/95 shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5 sm:py-3.5">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.24em] text-cyanGlow-300">
                  Photo {String(activeIndex + 1).padStart(2, '0')} / {gallery.photos.length}
                </span>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Swipeable Image Stage */}
              <div
                onTouchStart={(e) => {
                  touchStartX.current = e.touches[0]?.clientX ?? null;
                }}
                onTouchEnd={(e) => {
                  if (touchStartX.current === null) return;
                  const delta = (e.changedTouches[0]?.clientX ?? 0) - touchStartX.current;
                  touchStartX.current = null;
                  if (delta > 45) showPrev();
                  if (delta < -45) showNext();
                }}
                className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden bg-[#050a19] sm:min-h-[460px]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    className="flex h-[56svh] w-full items-center justify-center sm:h-[60svh]"
                  >
                    <SmartMemoryImage photo={activePhoto} className="!object-contain" />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Navigation */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/80 text-white backdrop-blur-md transition hover:border-cyanGlow-400/50 hover:bg-midnight-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-2.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/80 text-white backdrop-blur-md transition hover:border-cyanGlow-400/50 hover:bg-midnight-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col gap-1 border-t border-white/10 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
                <div>
                  <h3 className="font-display text-base font-bold text-white sm:text-xl">
                    {activePhoto.caption}
                  </h3>
                  {activePhoto.note.trim() && (
                    <p className="font-bengali text-xs text-slate-400 sm:text-sm">
                      {activePhoto.note}
                    </p>
                  )}
                </div>
                <span className="text-[11px] text-slate-400">
                  <span className="sm:hidden">Swipe left / right or tap arrows</span>
                  <span className="hidden sm:inline">Use ← / → keys or ESC</span>
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
