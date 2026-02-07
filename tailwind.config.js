/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gps: {
          gold: '#C2A769',
          'gold-light': '#D4B87A',
          'gold-dark': '#A0864B',
          black: '#111111',
          'black-rich': '#0A0A0A',
          white: '#F5F5F5',
          'gray-dark': '#1A1A1A',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['"Inter"', 'sans-serif'],
      },
      backgroundImage: {
        'hero-pattern': "url('/assets/hero-bg.jpg')", // Placeholder for City BG
      }
    },
  },
  plugins: [],
}
