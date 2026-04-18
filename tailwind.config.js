/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Using RGB channels so Tailwind opacity modifiers (bg-navy/90 etc.) work
        navy: 'rgb(10 26 58 / <alpha-value>)',
        blue: 'rgb(26 61 143 / <alpha-value>)',
        gold: 'rgb(226 185 69 / <alpha-value>)',
        'gold-light': 'rgb(245 217 139 / <alpha-value>)',
        'off-white':  'rgb(247 245 239 / <alpha-value>)',
        'text-dark':  'rgb(26 26 46 / <alpha-value>)',
        'text-muted': 'rgb(90 90 122 / <alpha-value>)',
      },
      fontFamily: {
        playfair: ['var(--font-playfair)', 'serif'],
        lato:     ['var(--font-lato)', 'sans-serif'],
      },
      animation: {
        fadeUp: 'fadeUp 1s ease 0.2s both',
      },
      keyframes: {
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to:   { opacity: '1', transform: 'translateY(0)'    },
        },
      },
    },
  },
  plugins: [],
}