/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        "primary": "#46f20d", // Updated Neon Green
        "secondary": "#00e5ff", // Electric Blue
        "background-light": "#f6f8f5",
        "background-dark": "#142210", // Updated Dark Greenish Black
        "surface-dark": "#1E1E1E",
      },
      fontFamily: {
        "display": ["Lexend", "sans-serif"],
        "body": ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
