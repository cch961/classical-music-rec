/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Playfair Display', 'Georgia', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        cream: '#F5F0E8',
        gold: '#C9A84C',
        'gold-light': '#E8D48B',
        charcoal: '#1A1A1A',
        'charcoal-light': '#2A2A2A',
        'charcoal-lighter': '#3A3A3A',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}
