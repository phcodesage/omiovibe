/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        lilac: { DEFAULT: '#F1ECFF', 2: '#E6DEFF' },
        grape: { DEFAULT: '#6C4CF5', 2: '#5636E0', soft: '#EEE9FF' },
        peach: '#FF9E7A',
        butter: '#FFE27A',
        mint: '#7BE0B4',
        ink: '#2A2440',
        soft: '#8C84A8',
        rose: '#E2556E',
      },
      fontFamily: {
        display: ['"Fredoka Variable"', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['"Nunito Variable"', 'ui-rounded', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        bubble: '1.4rem',
      },
      boxShadow: {
        soft: '0 10px 24px -14px rgba(80, 60, 160, 0.5)',
        float: '0 24px 50px -18px rgba(80, 60, 160, 0.55)',
        clay: 'inset 0 -6px 0 rgba(0,0,0,.18), inset 0 3px 0 rgba(255,255,255,.25), 0 16px 30px -12px rgba(108,76,245,.6)',
      },
      animation: {
        rise: 'rise 0.35s cubic-bezier(.2,.8,.2,1) both',
        fade: 'fade 0.4s ease both',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fade: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
      },
    },
  },
  plugins: [],
};
