import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  FolderOpen,
  Grid2X2,
  Image as ImageIcon,
  Layers,
  Maximize2,
  X,
} from 'lucide-react';
import { friendshipConfig, type MemoryPhoto } from '../data/friendship';
import { buildImageCandidates } from '../utils/photoLoader';

type LayoutMode = 'polaroid' | 'masonry';

interface ResolvedPhotoProps {
  photo: MemoryPhoto;
  className?: string;
  onStatusChange?: (loaded: boolean, activeUrl: string | null) => void;
}

function SmartMemoryImage({ photo, className = '', onStatusChange }: ResolvedPhotoProps) {
  const candidates = buildImageCandidates(photo.src);
  const [idx, setIdx] = useState(0);
  const [missing, setMissing] = useState(candidates.length === 0);

  if (missing) {
    return (
      <div
        className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0e1838] via-[#091026] to-[#131130] p-6 text-center ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-cyanGlow-400/15 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-nebula-500/15 blur-2xl"
        />
        <span className="font-display text-xs font-semibold uppercase tracking-[0.28em] text-cyanGlow-300/70">
          Frame {String(photo.id).padStart(2, '0')} / 10
        </span>
        <div className="mt-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyanGlow-400/25 bg-cyanGlow-400/10 text-cyanGlow-300">
          <ImageIcon className="h-6 w-6" aria-hidden="true" />
        </div>
        <p className="mt-4 font-display text-base font-semibold text-white">{photo.caption}</p>
        <p className="mt-1.5 text-xs text-slate-400">
          Add your real photo at{' '}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-cyanGlow-300">
            public/memories/{photo.filename}
          </code>
        </p>
      </div>
    );
  }

  return (
    <img
      src={candidates[idx]}
      alt={`${photo.caption} — Nokib and Sami memory ${photo.id}`}
      loading="lazy"
      decoding="async"
      onLoad={() => onStatusChange?.(true, candidates[idx])}
      onError={() => {
        if (idx + 1 < candidates.length) {
          setIdx((prev) => prev + 1);
        } else {
          setMissing(true);
          onStatusChange?.(false, null);
        }
      }}
      className={`h-full w-full object-cover object-top transition duration-700 group-hover:scale-[1.04] ${className}`}
    />
  );
}

export function MemoryGallery() {
  const { gallery } = friendshipConfig;
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('polaroid');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [showGuide, setShowGuide] = useState(false);

  const openLightbox = (index: number) => setActiveIndex(index);
  const closeLightbox = useCallback(() => setActiveIndex(null), []);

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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeLightbox();
      if (event.key === 'ArrowLeft') showPrev();
      if (event.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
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
    <section id="gallery" className="relative py-24 sm:py-32">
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
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {gallery.title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {gallery.subtitle}
          </p>

          {/* Controls: Layout switch + Photo setup guide */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <div
              role="group"
              aria-label="Gallery layout"
              className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1"
            >
              <button
                type="button"
                onClick={() => setLayoutMode('polaroid')}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
                  layoutMode === 'polaroid'
                    ? 'bg-gradient-to-r from-royal-600 to-cyanGlow-500 text-white shadow-royalGlow'
                    : 'text-slate-400 hover:text-white'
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
                    ? 'bg-gradient-to-r from-royal-600 to-cyanGlow-500 text-white shadow-royalGlow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Grid2X2 className="h-3.5 w-3.5" aria-hidden="true" />
                Masonry View
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowGuide((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:border-cyanGlow-400/40 hover:text-cyanGlow-300"
            >
              <FolderOpen className="h-3.5 w-3.5" aria-hidden="true" />
              {showGuide ? 'Hide Photo Guide' : 'Where to Put 10 Photos'}
            </button>
          </div>

          {/* Collapsible Setup Instructions for Nokib */}
          <AnimatePresence>
            {showGuide && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="w-full max-w-3xl overflow-hidden text-left"
              >
                <div className="glass-panel rounded-3xl p-6 text-sm text-slate-300">
                  <h3 className="font-display text-base font-bold text-cyanGlow-300">
                    Quick Guide: Adding Your 10 Real Photographs
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-xs leading-relaxed sm:text-sm">
                    <li>
                      Open the folder{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyanGlow-300">
                        public/memories/
                      </code>{' '}
                      in your project.
                    </li>
                    <li>
                      Place your 10 photographs there and rename them{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyanGlow-300">
                        memory-01.jpg
                      </code>{' '}
                      through{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyanGlow-300">
                        memory-10.jpg
                      </code>{' '}
                      (extensions <code className="text-slate-200">.png</code>,{' '}
                      <code className="text-slate-200">.jpeg</code>, and{' '}
                      <code className="text-slate-200">.webp</code> also work automatically).
                    </li>
                    <li>
                      Customize captions or notes anytime in{' '}
                      <code className="rounded bg-white/10 px-1.5 py-0.5 text-cyanGlow-300">
                        src/data/friendship.ts
                      </code>
                      .
                    </li>
                  </ol>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* 10-Photo Layout */}
        {layoutMode === 'polaroid' ? (
          <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.photos.map((photo, index) => (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: (index % 3) * 0.08, duration: 0.6 }}
                whileHover={{ y: -8, rotate: 0 }}
                style={{ rotate: `${photo.tiltDeg}deg` }}
                className={`group polaroid-frame glass-card-hover relative overflow-hidden rounded-3xl p-3.5 pb-6 ${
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
                    className={`relative w-full overflow-hidden rounded-2xl bg-midnight-950 ${getAspectClass(photo, 'polaroid')}`}
                  >
                    <SmartMemoryImage photo={photo} />
                    <div className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-midnight-950/70 text-white opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <figcaption className="mt-4 flex items-start justify-between gap-3 px-1">
                    <div>
                      <p className="font-handwriting text-2xl font-semibold tracking-wide text-slate-100">
                        {photo.caption}
                      </p>
                      {photo.note.trim() && (
                        <p className="mt-0.5 font-bengali text-xs text-slate-400">{photo.note}</p>
                      )}
                    </div>
                    <span className="mt-1 shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-display text-[11px] font-semibold text-cyanGlow-300">
                      #{String(photo.id).padStart(2, '0')}
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="mt-14 columns-1 gap-6 space-y-6 sm:columns-2 lg:columns-3">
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
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/90 via-midnight-950/10 to-transparent opacity-80 transition group-hover:opacity-95" />
                    <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-cyanGlow-300">
                          Memory {String(photo.id).padStart(2, '0')}
                        </span>
                        <p className="mt-0.5 font-display text-lg font-bold text-white">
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

      {/* Fullscreen Cinema Lightbox */}
      <AnimatePresence>
        {activePhoto && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            role="dialog"
            aria-modal="true"
            aria-label={`Photo ${activePhoto.id}: ${activePhoto.caption}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-midnight-950/95 p-4 backdrop-blur-xl sm:p-8"
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-midnight-900/95 shadow-2xl"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <span className="font-display text-xs font-semibold uppercase tracking-[0.26em] text-cyanGlow-300">
                  Photo {String(activeIndex + 1).padStart(2, '0')} / {gallery.photos.length}
                </span>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close lightbox"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Image Stage */}
              <div className="relative flex min-h-[300px] flex-1 items-center justify-center overflow-hidden bg-black/50 sm:min-h-[460px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePhoto.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="flex h-[58vh] w-full items-center justify-center"
                  >
                    <SmartMemoryImage photo={activePhoto} className="!object-contain" />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Navigation */}
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous photograph"
                  className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-white backdrop-blur-md transition hover:border-cyanGlow-400/50 hover:bg-midnight-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:left-5"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photograph"
                  className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-midnight-950/75 text-white backdrop-blur-md transition hover:border-cyanGlow-400/50 hover:bg-midnight-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyanGlow-400 sm:right-5"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              {/* Caption Footer */}
              <div className="flex flex-col gap-1 border-t border-white/10 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                    {activePhoto.caption}
                  </h3>
                  {activePhoto.note.trim() && (
                    <p className="font-bengali text-xs text-slate-400 sm:text-sm">
                      {activePhoto.note}
                    </p>
                  )}
                </div>
                <span className="text-xs text-slate-500">Use ← / → keys or ESC</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
