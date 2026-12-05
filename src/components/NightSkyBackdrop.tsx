/**
 * Subtle, non-interactive global night-sky & horizon atmosphere layer.
 * Provides twilight indigo/violet depth, fine static stars, faint constellation lines,
 * and distant rolling horizon silhouettes without blocking clicks or distracting from reading.
 */
export function NightSkyBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Layered twilight indigo-to-midnight vertical atmosphere */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 88% 46% at 24% 8%, rgba(72, 58, 152, 0.24) 0%, transparent 64%), radial-gradient(ellipse 74% 48% at 84% 38%, rgba(42, 86, 170, 0.16) 0%, transparent 62%), radial-gradient(ellipse 92% 44% at 50% 96%, rgba(36, 86, 178, 0.24) 0%, transparent 68%), linear-gradient(180deg, #0b1232 0%, #070e22 36%, #08122d 72%, #0c1d4b 100%)',
        }}
      />

      {/* Fine scattered starlight & delicate constellation lines */}
      <svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-75"
      >
        <defs>
          <radialGradient id="nsStarGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5E6B8" stopOpacity="0.85" />
            <stop offset="45%" stopColor="#C8E1FB" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#8EC0F4" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Fine scattered stars across the deep sky */}
        <g fill="#F0F4FC">
          <circle cx="92" cy="118" r="1.1" opacity="0.45" />
          <circle cx="176" cy="242" r="0.9" opacity="0.32" />
          <circle cx="238" cy="88" r="1.3" opacity="0.5" />
          <circle cx="318" cy="196" r="0.9" opacity="0.28" />
          <circle cx="412" cy="134" r="1.1" opacity="0.38" />
          <circle cx="524" cy="76" r="1.2" opacity="0.42" />
          <circle cx="642" cy="162" r="0.9" opacity="0.3" />
          <circle cx="774" cy="114" r="1.1" opacity="0.4" />
          <circle cx="886" cy="212" r="0.9" opacity="0.32" />
          <circle cx="984" cy="96" r="1.3" opacity="0.48" />
          <circle cx="1116" cy="176" r="1" opacity="0.36" />
          <circle cx="1238" cy="108" r="1.2" opacity="0.44" />
          <circle cx="1348" cy="226" r="1" opacity="0.34" />

          <circle cx="128" cy="412" r="1" opacity="0.3" />
          <circle cx="274" cy="488" r="1.2" opacity="0.36" />
          <circle cx="458" cy="392" r="0.9" opacity="0.24" />
          <circle cx="692" cy="448" r="1" opacity="0.28" />
          <circle cx="912" cy="382" r="1.1" opacity="0.34" />
          <circle cx="1174" cy="456" r="1" opacity="0.32" />
          <circle cx="1364" cy="418" r="1.2" opacity="0.38" />

          <circle cx="164" cy="662" r="1" opacity="0.34" />
          <circle cx="342" cy="718" r="0.9" opacity="0.28" />
          <circle cx="586" cy="642" r="1.1" opacity="0.34" />
          <circle cx="826" cy="684" r="1" opacity="0.32" />
          <circle cx="1044" cy="612" r="1.2" opacity="0.4" />
          <circle cx="1288" cy="692" r="1" opacity="0.34" />
        </g>

        {/* Faint lower-right constellation polyline echoing "connect the dots" */}
        <g opacity="0.42">
          <polyline
            points="842,576 968,618 1094,654 1236,612 1358,538"
            stroke="rgba(174, 206, 246, 0.48)"
            strokeWidth="0.9"
            fill="none"
          />
          <circle cx="842" cy="576" r="1.8" fill="#C8E1FB" />
          <circle cx="968" cy="618" r="2.2" fill="#F0F4FC" />
          <circle cx="1094" cy="654" r="12" fill="url(#nsStarGlow)" />
          <circle cx="1094" cy="654" r="2.4" fill="#F5E6B8" />
          <circle cx="1236" cy="612" r="2" fill="#F0F4FC" />
          <circle cx="1358" cy="538" r="1.8" fill="#C8E1FB" />
        </g>

        {/* Subtle distant upper-left constellation whisper */}
        <g opacity="0.26">
          <polyline
            points="92,312 198,286 286,334"
            stroke="rgba(163, 155, 232, 0.45)"
            strokeWidth="0.8"
            fill="none"
          />
          <circle cx="92" cy="312" r="1.5" fill="#C8E1FB" />
          <circle cx="198" cy="286" r="1.8" fill="#F0F4FC" />
          <circle cx="286" cy="334" r="1.5" fill="#B7B0F0" />
        </g>
      </svg>

      {/* Soft distant rolling horizon silhouettes along bottom viewport edge */}
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-28 w-full opacity-70 sm:h-36"
      >
        <path
          d="M0 142 Q 290 74 620 124 T 1220 96 Q 1345 86 1440 108 L1440 200 L0 200 Z"
          fill="#0d2257"
          opacity="0.42"
        />
        <path
          d="M0 156 Q 420 108 820 152 T 1440 126 L1440 200 L0 200 Z"
          fill="#07122e"
          opacity="0.72"
        />
      </svg>
    </div>
  );
}
