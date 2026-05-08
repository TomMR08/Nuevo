/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      colors: {
        primary: '#163572',
        'dark-blue': '#162056',
        'secondary-bg': '#F5F5F5',
      },
      transitionProperty: {
        'standard': 'all 0.3s ease-in-out',
      }
    },
  },
  plugins: [],
}
