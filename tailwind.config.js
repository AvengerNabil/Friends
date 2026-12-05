/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#F0F4FC',
        taupe: '#9FB3D6',
        /* Deep midnight-navy & indigo surfaces matching the night-sky illustration */
        midnight: {
          950: '#070E22',
          900: '#0D1836',
          800: '#15244D',
          700: '#1F3369',
        },
        /* Crisp moonlight & twilight periwinkle-silver text scale */
        slate: {
          100: '#F0F4FC',
          200: '#D8E3F6',
          300: '#B6C5E0',
          400: '#8FA5CB',
          500: '#6C84AE',
        },
        /* Horizon cobalt & sky-blue accents (like icons & eyebrows in reference) */
        royal: {
          400: '#7EB3EE',
          500: '#538ED6',
          600: '#356BB3',
        },
        /* Soft starlight sky-blue (calm luminous accent, zero harsh neon) */
        cyanGlow: {
          200: '#C8E1FB',
          300: '#8EC0F4',
          400: '#649FE2',
          500: '#427CC6',
        },
        /* Twilight indigo-violet (upper night-sky tone) */
        nebula: {
          400: '#A39BE8',
          500: '#7E74CF',
          600: '#5A50AD',
        },
        /* Soft crescent-moon & warm lantern-dot highlight */
        amberWarm: {
          300: '#F3E3B6',
          400: '#DEC582',
        },
        /* Quiet twilight teal-sage for origin badge */
        sage: {
          200: '#C3E4DA',
          300: '#89C4B3',
          400: '#5FA593',
          500: '#458374',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', '"Hind Siliguri"', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', '"Noto Serif Bengali"', 'Georgia', 'serif'],
        handwriting: ['"Caveat"', '"Hind Siliguri"', 'cursive'],
        bengali: ['"Noto Serif Bengali"', '"Hind Siliguri"', 'sans-serif'],
      },
      backgroundImage: {
        'radial-midnight': 'radial-gradient(ellipse at top, rgba(71, 61, 146, 0.2), transparent 64%)',
        'radial-nebula': 'radial-gradient(ellipse at bottom right, rgba(46, 97, 179, 0.16), transparent 64%)',
      },
      boxShadow: {
        glass: '0 22px 54px -26px rgba(3, 7, 18, 0.85), inset 0 1px 0 0 rgba(216, 227, 246, 0.08)',
        cyanGlow: '0 14px 34px -16px rgba(3, 7, 18, 0.82), 0 0 0 1px rgba(142, 192, 244, 0.2)',
        royalGlow: '0 14px 34px -16px rgba(3, 7, 18, 0.82), 0 0 0 1px rgba(126, 179, 238, 0.2)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        float: 'float 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
      },
    },
  },
  plugins: [],
};
