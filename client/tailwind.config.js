/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins, sans-serif'], // Adds a new `font-display` class
      },
      colors: {
        neutral: "#9DC88D",
        primary: "#E8E8E8",
        secondary: "#FFFFFF",
      }
    }
  },
  plugins: [require("daisyui")],
}

