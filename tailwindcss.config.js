/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f5fbfb',
          100: '#eaf7f6',
          200: '#ccefe8',
          300: '#9fdfd0',
          400: '#54cbb9',
          500: '#22C7AA',
          600: '#1da48a',
          700: '#15745f',
          800: '#0f4b3f',
          900: '#07271f',
        },
      },
    },
  },
  plugins: [],
}
