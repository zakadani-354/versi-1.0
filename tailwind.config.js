/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html'],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#F6F3ED',
          100: '#EDE8DF',
          200: '#E6E0D5',
          500: '#234B54',
          600: '#234B54',
          700: '#1B3B42',
          800: '#163036',
          900: '#24292A'
        },
        neutral: {
          50: '#F6F3ED',
          100: '#EFECE6',
          200: '#E6E0D5',
          300: '#D8D2C7',
          500: '#6C6B66',
          600: '#6C6B66',
          700: '#24292A',
          800: '#24292A',
          900: '#24292A'
        },
        taupe: {
          400: '#C5B9A5',
          500: '#C5B9A5',
          600: '#A39A8C'
        },
        gold: {
          400: '#C5B9A5',
          500: '#C5B9A5',
          600: '#A39A8C'
        }
      },
      borderRadius: {
        '4': '4px',
        '8': '8px',
        '12': '12px',
        '16': '16px',
        '24': '24px'
      }
    }
  },
  plugins: []
};
