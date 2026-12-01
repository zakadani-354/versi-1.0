/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#EFECE6',
          100: '#E6ECE6',
          200: '#D9E1D9',
          300: '#D9E1D9',
          500: '#687F6E',
          600: '#687F6E',
          700: '#576B5C',
          800: '#2C302D',
          900: '#2C302D'
        },
        neutral: {
          50: '#EFECE6',
          100: '#ECE6DD',
          200: '#D9E1D9',
          300: '#D9E1D9',
          500: '#6E736F',
          600: '#6E736F',
          700: '#2C302D',
          800: '#2C302D',
          900: '#2C302D'
        },
        gold: {
          400: '#A7B8A7',
          500: '#A7B8A7',
          600: '#687F6E'
        }
      }
    }
  },
  plugins: []
};
