/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        'fire-red': '#C62828',
        'orange-primary': '#F57C00',
        'dark-blue': '#0D47A1',
        'base-black': '#212121',
      },
    },
  },
  plugins: [],
}