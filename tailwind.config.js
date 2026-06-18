/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        palm: {
          orange: '#FF8739',
          green: '#5C994C',
          cream: '#FCFAF6',
          dark: '#1C2417',
          gold: '#C5A880',
          accent: '#FFF2E6',
        }
      },
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
}

