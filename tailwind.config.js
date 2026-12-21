/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#110E19',
          2: '#1A1624',
          3: '#252033',
          4: '#332C45',
        },
        cream: '#F4EFE6',
        muted: '#A49DB5',
        ember: '#FF6F4E',
        mint: '#6FF0C9',
        sun: '#FFC857',
        rose: '#FF5C7A',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"DM Sans Variable"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        bubble: '1.35rem',
      },
      animation: {
        'rise': 'rise 0.35s cubic-bezier(.2,.8,.2,1) both',
        'fade': 'fade 0.4s ease both',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(10px) scale(.98)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        fade: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
};
