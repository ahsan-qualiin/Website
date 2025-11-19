/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#2d006b',
          primary: '#36007c',
          light: '#4a0099', // Lighter purple for gradients
          accent: '#82eba3', // The green button color
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Ensure you import Inter or system fonts
      }
    },
  },
  plugins: [],
}
