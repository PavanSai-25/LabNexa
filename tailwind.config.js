/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#f0f9fa',
          100: '#d7f0f2',
          200: '#b2e1e5',
          300: '#7ecad1',
          400: '#46abb7',
          500: '#007e8a', // Aureon Teal Primary
          600: '#0a5c66', // Deep Teal Accent
          700: '#0c4c54',
          800: '#0f3f45',
          900: '#11353b',
        },
      },
    },
  },
  plugins: [],
}

