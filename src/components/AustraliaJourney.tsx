import { motion } from 'framer-motion';
import { Compass, Globe2, MapPin, Plane } from 'lucide-react';
import { friendshipConfig } from '../data/friendship';

export function AustraliaJourney() {
  const { australiaJourney } = friendshipConfig;

  return (
    <section id="australia" className="relative overflow-hidden py-16 sm:py-28">
      {/* Deep horizon glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-1/3 h-80 w-80 rounded-full bg-royal-600/20 blur-[130px]" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-cyanGlow-500/15 blur-[130px]" />
      </div>

      <div className="section-container relative z-10">
        {/* Route Banner */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <span className="eyebrow-pill">
            <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
            {australiaJourney.eyebrow}
          </span>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 font-display text-lg font-bold tracking-wider text-white sm:gap-5 sm:text-4xl">
            <span className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-2 text-emerald-200 sm:px-4">
              {australiaJourney.routeOrigin}
            </span>
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="text-cyanGlow-300"
              aria-hidden="true"
            >
              →
            </motion.span>
            <span className="rounded-2xl border border-cyanGlow-400/35 bg-cyanGlow-400/10 px-3.5 py-2 text-cyanGlow-200 shadow-cyanGlow sm:px-4">
              {australiaJourney.routeDestination}
            </span>
          </div>
        </motion.div>

        {/* Cinematic Dual-Country Visual Showcase: Bangladesh -> Australia */}
        <div className="relative mt-14 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:gap-8">
          {/* Connecting flying plane badge on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 md:flex"
          >
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="flex h-14 w-14 items-center justify-center rounded-full border border-cyanGlow-400/50 bg-midnight-950/90 text-cyanGlow-300 shadow-[0_0_32px_rgba(34,211,238,0.55)] backdrop-blur-xl"
            >
              <Plane className="h-6 w-6" />
            </motion.div>
          </div>

          {/* Bangladesh Card */}
          <motion.figure
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group glass-panel glass-card-hover relative overflow-hidden rounded-[2rem]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={australiaJourney.bangladeshPhotoSrc}
                alt="Twilight riverfront skyline of Bangladesh"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/25 to-transparent"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-midnight-950/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-emerald-300 backdrop-blur-md">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Origin · Home
              </span>
              <figcaption className="absolute bottom-5 left-5 right-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {australiaJourney.routeOrigin}
                </p>
                <p className="mt-1 text-xs text-emerald-100/90 sm:text-sm">
                  {australiaJourney.bangladeshCaption}
                </p>
              </figcaption>
            </div>
          </motion.figure>

          {/* Australia Card */}
          <motion.figure
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="group glass-panel glass-card-hover relative overflow-hidden rounded-[2rem] border-cyanGlow-400/25"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={australiaJourney.australiaPhotoSrc}
                alt="Illuminated Sydney Harbour night skyline in Australia"
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight-950 via-midnight-950/25 to-transparent"
              />
              <span className="absolute left-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-cyanGlow-400/45 bg-midnight-950/75 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-cyanGlow-300 backdrop-blur-md">
                <Plane className="h-3.5 w-3.5" aria-hidden="true" />
                Destination · New Chapter
              </span>
              <figcaption className="absolute bottom-5 left-5 right-5">
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {australiaJourney.routeDestination}
                </p>
                <p className="mt-1 text-xs text-cyan-100/90 sm:text-sm">
                  {australiaJourney.australiaCaption}
                </p>
              </figcaption>
            </div>
          </motion.figure>
        </div>

        {/* Stylized Globe + Destination Story */}
        <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Animated Cinematic Globe */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center lg:col-span-6"
          >
            <div className="relative aspect-square w-full max-w-[320px] sm:max-w-[430px]">
              {/* Outer atmospheric halo */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-royal-600/30 via-cyanGlow-400/20 to-nebula-500/30 blur-2xl"
              />

              <svg
                viewBox="0 0 420 420"
                className="relative h-full w-full drop-shadow-[0_0_40px_rgba(34,211,238,0.22)]"
                role="img"
                aria-label="Stylized illuminated Earth showing a glowing flight path from Bangladesh to Australia"
              >
                <defs>
                  <radialGradient id="globeSphere" cx="35%" cy="30%" r="70%">
                    <stop offset="0%" stopColor="#1d3b7a" />
                    <stop offset="52%" stopColor="#0b183d" />
                    <stop offset="100%" stopColor="#040817" />
                  </radialGradient>
                  <linearGradient id="flightRouteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#34D399" />
                    <stop offset="50%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#A78BFA" />
                  </linearGradient>
                  <clipPath id="globeClip">
                    <circle cx="210" cy="210" r="168" />
                  </clipPath>
                </defs>

                {/* Orbital dashed ring */}
                <circle
                  cx="210"
                  cy="210"
                  r="194"
                  fill="none"
                  stroke="rgba(103, 232, 249, 0.16)"
                  strokeWidth="1"
                  strokeDasharray="4 8"
                />

                {/* Globe Base */}
                <circle
                  cx="210"
                  cy="210"
                  r="168"
                  fill="url(#globeSphere)"
                  stroke="rgba(103, 232, 249, 0.35)"
                  strokeWidth="1.5"
                />

                {/* Latitude / Longitude Grid inside Globe */}
                <g clipPath="url(#globeClip)" opacity="0.22">
                  <ellipse cx="210" cy="210" rx="168" ry="52" fill="none" stroke="#93C5FD" strokeWidth="0.9" />
                  <ellipse cx="210" cy="210" rx="168" ry="108" fill="none" stroke="#93C5FD" strokeWidth="0.9" />
                  <ellipse cx="210" cy="210" rx="54" ry="168" fill="none" stroke="#93C5FD" strokeWidth="0.9" />
                  <ellipse cx="210" cy="210" rx="112" ry="168" fill="none" stroke="#93C5FD" strokeWidth="0.9" />
                  <line x1="42" y1="210" x2="378" y2="210" stroke="#93C5FD" strokeWidth="0.9" />
                  <line x1="210" y1="42" x2="210" y2="378" stroke="#93C5FD" strokeWidth="0.9" />

                  {/* Stylized South & Southeast Asia silhouette */}
                  <path
                    d="M 88 122 C 110 108, 152 104, 178 122 C 194 134, 196 154, 180 168 C 166 178, 152 174, 142 186 C 132 198, 118 192, 112 176 C 102 158, 76 142, 88 122 Z"
                    fill="rgba(52, 211, 153, 0.28)"
                    stroke="rgba(52, 211, 153, 0.55)"
                    strokeWidth="1.2"
                  />

                  {/* Stylized Indonesian archipelago dots */}
                  <circle cx="205" cy="218" r="5" fill="rgba(147, 197, 253, 0.35)" />
                  <circle cx="224" cy="224" r="6" fill="rgba(147, 197, 253, 0.35)" />
                  <circle cx="246" cy="228" r="5" fill="rgba(147, 197, 253, 0.35)" />

                  {/* Stylized Australia continent silhouette */}
                  <path
                    d="M 232 256 C 254 242, 294 244, 316 264 C 334 280, 336 308, 314 324 C 292 338, 260 334, 240 318 C 224 304, 214 274, 232 256 Z"
                    fill="rgba(34, 211, 238, 0.34)"
                    stroke="rgba(103, 232, 249, 0.7)"
                    strokeWidth="1.4"
                  />
                </g>

                {/* Glowing curved flight path from Bangladesh to Australia */}
                <path
                  id="bdToAuArc"
                  d="M 152 158 Q 252 156 286 288"
                  fill="none"
                  stroke="rgba(34, 211, 238, 0.22)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                <motion.path
                  d="M 152 158 Q 252 156 286 288"
                  fill="none"
                  stroke="url(#flightRouteGrad)"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeDasharray="260"
                  initial={{ strokeDashoffset: 260 }}
                  whileInView={{ strokeDashoffset: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Animated glowing beacon along the flight path */}
                <circle r="4.5" fill="#67E8F9">
                  <animateMotion
                    dur="6.5s"
                    repeatCount="indefinite"
                    path="M 152 158 Q 252 156 286 288"
                  />
                </circle>

                {/* Bangladesh Pin */}
                <g transform="translate(152, 158)">
                  <circle r="13" fill="rgba(52, 211, 153, 0.22)">
                    <animate attributeName="r" values="8;17;8" dur="2.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.65;0.1;0.65" dur="2.8s" repeatCount="indefinite" />
                  </circle>
                  <circle r="5" fill="#34D399" stroke="#ecfdf5" strokeWidth="1.5" />
                  <text
                    x="-14"
                    y="-14"
                    textAnchor="end"
                    fill="#D1FAE5"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="1.6"
                  >
                    BANGLADESH
                  </text>
                </g>

                {/* Australia Pin */}
                <g transform="translate(286, 288)">
                  <circle r="14" fill="rgba(34, 211, 238, 0.24)">
                    <animate attributeName="r" values="8;18;8" dur="2.8s" begin="0.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7;0.1;0.7" dur="2.8s" begin="0.8s" repeatCount="indefinite" />
                  </circle>
                  <circle r="5.5" fill="#22D3EE" stroke="#ecfeff" strokeWidth="1.5" />
                  <text
                    x="14"
                    y="22"
                    textAnchor="start"
                    fill="#CFFAFE"
                    fontSize="11"
                    fontWeight="700"
                    letterSpacing="1.6"
                  >
                    AUSTRALIA
                  </text>
                </g>
              </svg>

              {/* Floating flight badge */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="glass-panel absolute -bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-2.5 rounded-full px-4 py-2 text-xs font-semibold text-cyanGlow-300"
              >
                <Plane className="h-4 w-4" aria-hidden="true" />
                <span>Next Stop: Australia · Always Connected</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Inspirational Brotherhood Message */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel rounded-[1.75rem] p-5 sm:rounded-[2rem] sm:p-10 lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-cyanGlow-300">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Destination Reveal</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl">
              {australiaJourney.heading}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200/95 sm:text-lg">
              {australiaJourney.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={paragraph}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className={
                    index === 3
                      ? 'font-display font-semibold text-cyanGlow-300'
                      : index === australiaJourney.paragraphs.length - 1
                        ? 'rounded-2xl border border-royal-400/25 bg-royal-500/10 p-4 text-blue-100'
                        : ''
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
