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
          dark: '#0B132B',
          navy: '#1C2541',
          slate: '#3A506B',
          electric: '#3B82F6',
          cyan: '#5BC0BE',
          accent: '#F59E0B',
          light: '#F8FAFC',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'premium': '0 10px 30px -10px rgba(2, 6, 23, 0.3)',
        'glow-electric': '0 0 20px rgba(59, 130, 246, 0.15)',
        'glow-cyan': '0 0 20px rgba(91, 192, 190, 0.2)',
      }
    },
  },
  plugins: [],
}
