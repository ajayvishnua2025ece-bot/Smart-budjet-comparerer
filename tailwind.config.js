/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        sans: ['Figtree', 'system-ui', 'sans-serif'],
      },
      colors: {
        pista: {
          50: '#F6FBEF', 100: '#EAF5DA', 200: '#D4EBB5', 300: '#B9DE8E', 400: '#A3D26F',
          500: '#93C572', 600: '#6FA24C', 700: '#55803A', 800: '#43642F', 900: '#2E4620',
        },
        ink: { DEFAULT: '#18261A', soft: '#5B6B5C' },
        night: { DEFAULT: '#0E1810', card: '#16241A' },
      },
      boxShadow: {
        soft: '0 1px 2px rgba(24,38,26,.04), 0 8px 24px -8px rgba(46,70,32,.14)',
        lift: '0 2px 4px rgba(24,38,26,.05), 0 18px 36px -12px rgba(46,70,32,.28)',
      },
      keyframes: {
        dot: { '0%,80%,100%': { transform: 'scale(.6)', opacity: '.4' }, '40%': { transform: 'scale(1)', opacity: '1' } },
        pop: { from: { opacity: 0, transform: 'translateY(12px) scale(.97)' }, to: { opacity: 1, transform: 'none' } },
      },
      animation: { dot: 'dot 1.2s infinite ease-in-out', pop: 'pop .25s ease-out' },
    },
  },
  plugins: [],
}
