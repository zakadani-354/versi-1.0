/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FAF9F6',
          100: '#F5F4F0',
          200: '#EAE5DC',
          300: '#E3DDD3',
          500: '#8E9B82',
          600: '#8E9B82',
          700: '#7A876E',
          800: '#5C5852',
          900: '#33312E'
        },
        neutral: {
          50: '#FAF9F6',
          100: '#F5F4F0',
          200: '#EAE5DC',
          300: '#E3DDD3',
          500: '#8C8881',
          600: '#5C5852',
          700: '#5C5852',
          800: '#33312E',
          900: '#33312E'
        },
        gold: {
          400: '#E3DDD3',
          500: '#8E9B82',
          600: '#7A876E'
        }
      }
    }
  },
  plugins: []
};
