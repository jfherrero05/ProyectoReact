/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#00ffff', // Teal/Cyan per requirement
        action: '#dc143c',  // Red/Pink per requirement
      },
    },
  },
  plugins: [],
}
