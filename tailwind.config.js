/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        midnight: {
          950: '#030612',
          900: '#060B1E',
          800: '#0C1430',
          700: '#132048',
        },
        royal: {
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
        },
        cyanGlow: {
          300: '#67E8F9',
          400: '#22D3EE',
          500: '#06B6D4',
        },
        nebula: {
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
        amberWarm: {
          300: '#FCD34D',
          400: '#FBBF24',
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
        'radial-midnight': 'radial-gradient(ellipse at top, rgba(37, 99, 235, 0.16), transparent 60%)',
        'radial-nebula': 'radial-gradient(ellipse at bottom right, rgba(139, 92, 246, 0.15), transparent 60%)',
      },
      boxShadow: {
        glass: '0 20px 60px -20px rgba(0, 0, 0, 0.75), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
        cyanGlow: '0 0 40px -8px rgba(34, 211, 238, 0.45)',
        royalGlow: '0 0 45px -10px rgba(59, 130, 246, 0.5)',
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
