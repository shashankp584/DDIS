const { fontFamily } = require('tailwindcss/defaultTheme');

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#003366',
        secondary: '#FFD700',
        accent: '#F2F2F2',
      },
      fontFamily: {
        sans: ['"Lato"', ...fontFamily.sans],
        serif: ['"Montserrat"', ...fontFamily.serif],
      },
    },
  },
  plugins: [],
};
