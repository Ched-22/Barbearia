/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: '#C9A84C',
        goldLight: '#D4B85C',
        cream: '#F5E6D3',
        black: '#0A0705',
        dark: '#1A1A1A',
        darker: '#0D0D0D',
        muted: '#9E9E9E',
      },
    },
  },
  plugins: [],
}