import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, MapPin, RotateCcw, Upload } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';
import { buildImageCandidates } from '../utils/photoLoader';

export function CollegeCorner() {
  const { collegeCorner } = friendshipConfig;
  const candidates = buildImageCandidates(collegeCorner.photoSrc);

  const [candidateIdx, setCandidateIdx] = useState(0);
  const [configuredPhotoMissing, setConfiguredPhotoMissing] = useState(candidates.length === 0);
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
      ? candidates[candidateIdx]
      : null;

  return (
    <section id="college-corner" className="relative overflow-hidden py-24 sm:py-32">
      {/* Nostalgic warm twilight ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[32rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-amberWarm-400/[0.08] blur-[140px]" />
        <div className="absolute left-1/4 top-1/4 h-72 w-72 rounded-full bg-royal-600/15 blur-[110px]" />
      </div>

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[2rem] border border-amberWarm-300/25 bg-gradient-to-b from-[#0f1738]/92 via-[#090f26]/95 to-[#060918]/98 p-7 shadow-glass backdrop-blur-xl sm:p-12 lg:p-16"
        >
          {/* Warm nostalgic bokeh light orbs inside the card */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full bg-amberWarm-300/15 blur-3xl" />
            <div className="absolute bottom-8 left-12 h-40 w-40 rounded-full bg-cyanGlow-400/10 blur-3xl" />
          </div>

          <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Storytelling Copy */}
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-amberWarm-300/30 bg-amberWarm-300/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.26em] text-amberWarm-300">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {collegeCorner.eyebrow}
              </span>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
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

              <p className="mt-6 font-display text-lg font-medium text-blue-100 sm:text-xl">
                {collegeCorner.supportingText}
              </p>

              <p className="mt-5 border-l-2 border-amberWarm-300/60 pl-5 font-serif text-xl italic leading-relaxed text-amber-50/90 sm:text-2xl">
                “{collegeCorner.additionalLine}”
              </p>

              <p className="mt-6 text-sm leading-relaxed text-slate-300/85 sm:text-base">
                {collegeCorner.editableNote}
              </p>
            </div>

            {/* Real Photo Slot (No invented college image!) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-midnight-950/75 p-3 shadow-2xl">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#131d40] via-[#0a1026] to-[#1a1536]">
                  {activePhotoSrc ? (
                    <img
                      src={activePhotoSrc}
                      alt={collegeCorner.bengaliHeading}
                      onError={() => {
                        if (!uploadedPreviewUrl) {
                          if (candidateIdx + 1 < candidates.length) {
                            setCandidateIdx((prev) => prev + 1);
                          } else {
                            setConfiguredPhotoMissing(true);
                          }
                        }
                      }}
                      className="h-full w-full object-cover transition duration-700 hover:scale-[1.03]"
                    />
                  ) : (
                    /* Stylish nostalgic empty frame waiting for Nokib's real photo */
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      {/* Atmospheric lantern glow */}
                      <div
                        aria-hidden="true"
                        className="absolute top-12 h-36 w-36 rounded-full bg-amberWarm-300/20 blur-3xl"
                      />
                      <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-amberWarm-300/30 bg-amberWarm-300/10 text-amberWarm-300">
                        <Camera className="h-7 w-7" aria-hidden="true" />
                      </div>
                      <p className="relative mt-5 font-bengali text-lg font-semibold text-amber-100">
                        {collegeCorner.bengaliHeading}
                      </p>
                      <p className="relative mt-2 max-w-xs text-xs leading-relaxed text-slate-300/80">
                        Reserved for your real photograph of this corner. Save it as{' '}
                        <code className="rounded bg-white/10 px-1.5 py-0.5 text-amberWarm-300">
                          public/memories/college-corner.jpg
                        </code>{' '}
                        or preview one right now.
                      </p>
                    </div>
                  )}

                  {/* Subtle warm cinematic vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-transparent to-transparent"
                  />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="truncate font-bengali text-xs text-amber-100/90">
                      {collegeCorner.photoCaption}
                    </span>
                  </div>
                </div>

                {/* Optional local upload preview control */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    aria-label="Upload a real photo of the college corner"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-xl border border-amberWarm-300/30 bg-amberWarm-300/10 px-3.5 py-2 text-xs font-semibold text-amberWarm-300 transition hover:bg-amberWarm-300/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-amberWarm-300"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    {activePhotoSrc ? 'Preview Another Photo' : 'Add Your Photo'}
                  </button>

                  {uploadedPreviewUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        URL.revokeObjectURL(uploadedPreviewUrl);
                        setUploadedPreviewUrl(null);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300 transition hover:bg-white/10"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Reset
                    </button>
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
