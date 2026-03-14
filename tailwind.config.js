/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#8b5cf6', // violet-500
          dark: '#7c3aed', // violet-600
        },
        secondary: {
          DEFAULT: '#f472b6', // pink-400
          rose: '#fb7185', // rose-400
        },
        accent: {
          amber: '#fbbf24', // amber-400
          yellow: '#fde047', // yellow-300
        }
      },
      animation: {
        'heartBeat': 'heartBeat 1.3s ease-in-out infinite',
      },
      keyframes: {
        heartBeat: {
          '0%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.1)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.1)' },
          '70%': { transform: 'scale(1)' },
        }
      }
    },
  },
  plugins: [],
}
