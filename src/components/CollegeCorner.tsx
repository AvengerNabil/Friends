import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, RotateCcw, Upload } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

export function CollegeCorner() {
  const { collegeCorner } = friendshipConfig;

  const [configuredPhotoMissing, setConfiguredPhotoMissing] = useState(!collegeCorner.photoSrc);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    return () => {
      if (uploadedPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
    };
  }, [uploadedPreviewUrl]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    const objectUrl = URL.createObjectURL(file);
    setUploadedPreviewUrl(objectUrl);
  };

  const activePhotoSrc = uploadedPreviewUrl
    ? uploadedPreviewUrl
    : !configuredPhotoMissing
      ? collegeCorner.photoSrc
      : null;

  return (
    <section id="college-corner" className="relative overflow-hidden py-16 sm:py-28">
      {/* Soft twilight indigo & crescent-light backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-nebula-500/[0.1] blur-[140px]" />
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-royal-500/[0.1] blur-[110px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[1.75rem] border border-cyanGlow-300/18 bg-gradient-to-b from-[#13224e]/94 via-[#0d1838]/96 to-[#081128]/98 p-5 shadow-glass backdrop-blur-xl sm:rounded-[2rem] sm:p-12 lg:p-16"
        >
          {/* Soft warm evening-lamp ambient light inside the card */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amberWarm-300/[0.08] blur-3xl" />
            <div className="absolute bottom-8 left-12 h-40 w-40 rounded-full bg-nebula-400/[0.06] blur-3xl" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Storytelling Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amberWarm-300/24 bg-amberWarm-300/[0.08] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amberWarm-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {collegeCorner.eyebrow}
              </span>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-ivory sm:text-4xl">
                {collegeCorner.title}
              </h2>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.18, duration: 0.75 }}
                className="mt-5 font-bengali text-3xl font-bold leading-snug text-gradient-gold-nostalgia sm:text-5xl sm:leading-tight"
              >
                {collegeCorner.bengaliHeading}
              </motion.p>

              <p className="mt-6 font-display text-lg font-medium text-ivory/88 sm:text-xl">
                {collegeCorner.supportingText}
              </p>

              <p className="mt-5 border-l-2 border-amberWarm-300/45 pl-5 font-serif text-xl italic leading-relaxed text-ivory/85 sm:text-2xl">
                “{collegeCorner.additionalLine}”
              </p>

              <p className="bengali-copy mt-6 whitespace-pre-line break-words text-[0.96rem] text-slate-200/95 sm:text-[1.06rem]">
                {collegeCorner.editableNote}
              </p>
            </div>

            {/* Real Photo Slot — Cohesive Deep Midnight-Indigo Frame With Soft Twilight Vignette */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-[1.85rem] border border-cyanGlow-300/20 bg-gradient-to-b from-[#142454]/96 via-[#0c1736]/98 to-[#070e22] p-3.5 shadow-[0_24px_60px_-24px_rgba(3,7,18,0.88)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[1.35rem] bg-[#070e22] ring-1 ring-inset ring-ivory/10">
                  {activePhotoSrc ? (
                    <>
                      <img
                        src={activePhotoSrc}
                        alt={collegeCorner.bengaliHeading}
                        onError={() => {
                          if (!uploadedPreviewUrl) {
                            setConfiguredPhotoMissing(true);
                          }
                        }}
                        className="h-full w-full scale-[1.015] object-cover brightness-[0.92] contrast-[1.02] saturate-[0.92] transition duration-700 hover:scale-[1.03]"
                      />
                      {/* Soft midnight edge dissolve so bright paper edges blend into the dark navy card */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[1.35rem] shadow-[inset_0_0_38px_14px_rgba(7,14,34,0.74)]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070e22]/55 via-transparent to-[#070e22]/30"
                      />
                    </>
                  ) : (
                    /* Stylish nostalgic empty frame waiting for Nokib's real photo */
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      {/* Atmospheric lantern glow */}
                      <div
                        aria-hidden="true"
                        className="absolute top-12 h-36 w-36 rounded-full bg-amberWarm-300/12 blur-3xl"
                      />
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-amberWarm-300/24 bg-amberWarm-300/[0.08] text-amberWarm-300">
                        <Camera className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <p className="relative mt-5 font-bengali text-lg font-semibold text-ivory">
                        {collegeCorner.bengaliHeading}
                      </p>
                      <p className="relative mt-2 max-w-xs text-xs leading-relaxed text-slate-400">
                        Reserved for your real photograph of this place. Save it as{' '}
                        <code className="rounded bg-ivory/10 px-1.5 py-0.5 text-amberWarm-300">
                          public/memories/badhon-school-building.webp
                        </code>{' '}
                        or preview one right now.
                      </p>
                    </div>
                  )}
                </div>

                {/* Caption footer (upload button only shown if no configured photo exists) */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1.5">
                  <span className="font-bengali text-xs font-medium text-ivory/85">
                    {collegeCorner.photoCaption}
                  </span>
                  {(!activePhotoSrc || uploadedPreviewUrl) && (
                    <div className="flex items-center gap-2">
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                        aria-label="Upload a real photo for Chapter of Nostalgia"
                      />
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-2 rounded-xl border border-amberWarm-300/30 bg-amberWarm-300/10 px-3 py-1.5 text-xs font-semibold text-amberWarm-300 transition hover:bg-amberWarm-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amberWarm-300"
                      >
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        Add Your Photo
                      </button>

                      {uploadedPreviewUrl && (
                        <button
                          type="button"
                          onClick={() => {
                            URL.revokeObjectURL(uploadedPreviewUrl);
                            setUploadedPreviewUrl(null);
                          }}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-300 transition hover:bg-white/10"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          Reset
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
