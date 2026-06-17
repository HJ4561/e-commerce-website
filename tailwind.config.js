// tailwind.config.js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        fern: '#1f7a3e',
        terra: '#e84c1e',
        amber: '#d9a91a',
        ink: '#0c1c10',
        'ink-mid': '#2b4030',
        'ink-mute': '#7a9485',
        cream: '#f9f4ed',
        'bg-primary': '#f2f7f1',
        'bg-secondary': '#e8f2e6',
      },
      fontFamily: {
        playfair: ['Fraunces', 'serif'],
        sans: ['Plus Jakarta Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}