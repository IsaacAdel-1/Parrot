/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './data/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        // PARROT brand palette (pulled from the logo)
        parrot: {
          red: '#E2231A',
          'red-dark': '#B71810',
          green: '#43B649',
          'green-dark': '#2F9A36',
          navy: '#232B3E',
          'navy-light': '#2E3850',
        },
        ink: '#1A2030',
        cloud: '#F6F8FC',
        // Dark theme surfaces
        night: '#070A12',
        'night-2': '#0C111E',
        surface: '#121A2C',
        'surface-2': '#19223A',
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        arabic: ['var(--font-arabic)', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 20px 60px -18px rgba(0, 0, 0, 0.7)',
        glow: '0 0 0 1px rgba(67,182,73,0.25), 0 18px 50px -16px rgba(67,182,73,0.5)',
        'glow-red': '0 0 0 1px rgba(226,35,26,0.25), 0 18px 50px -16px rgba(226,35,26,0.5)',
        card: '0 10px 40px -16px rgba(0, 0, 0, 0.65)',
      },
      borderRadius: {
        '4xl': '2rem',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        shine: {
          '0%': { backgroundPosition: '200% center' },
          '100%': { backgroundPosition: '-200% center' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease forwards',
        shine: 'shine 6s linear infinite',
        marquee: 'marquee 28s linear infinite',
      },
    },
  },
  plugins: [],
};
