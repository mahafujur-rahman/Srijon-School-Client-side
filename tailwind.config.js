/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: { 50: '#effaf5', 100: '#d9f3e5', 600: '#0d8a62', 700: '#08734f', 800: '#075b42' },
        navy: { 800: '#17364b', 900: '#102b3d', 950: '#0a1e2c' },
        sun: { 100: '#fff5d7', 400: '#f4c95d', 500: '#e8b943' },
      },
      fontFamily: {
        sans: ['DM Sans', 'Noto Sans Bengali', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Lora', 'Noto Serif Bengali', 'Noto Sans Bengali', 'Georgia', 'serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Consolas', 'Noto Sans Bengali', 'monospace'],
      },
      boxShadow: {
        soft: '0 16px 40px -24px rgba(16, 43, 61, 0.22)',
        nav: '0 10px 30px -22px rgba(16, 43, 61, 0.28)',
      },
      borderRadius: { '4xl': '2rem' },
    },
  },
  plugins: [],
};
