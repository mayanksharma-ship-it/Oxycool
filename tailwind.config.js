/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ocean: {
          50: '#EAF8FF',
          100: '#D3F0FF',
          200: '#A9E4FA',
          300: '#6FD2F3',
          400: '#39D9E8',
          500: '#0EA5D9',
          600: '#087FC3',
          700: '#0A649A',
          800: '#084A73',
          900: '#06345B',
          950: '#04203A',
        },
      },
      fontFamily: {
        display: ['"Sora"', 'sans-serif'],
        body: ['"Manrope"', 'sans-serif'],
      },
      boxShadow: {
        aqua: '0 20px 60px -15px rgba(8, 127, 195, 0.35)',
        'aqua-sm': '0 10px 30px -10px rgba(8, 127, 195, 0.25)',
        glass: 'inset 0 1px 0 rgba(255,255,255,0.6), 0 24px 48px -20px rgba(6, 52, 91, 0.25)',
      },
      keyframes: {
        'float-slow': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        'bubble-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0' },
          '10%': { opacity: '0.7' },
          '100%': { transform: 'translateY(-110vh) scale(1.3)', opacity: '0' },
        },
        'ripple': {
          '0%': { transform: 'scale(0.6)', opacity: '0.6' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
      },
      animation: {
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'bubble-rise': 'bubble-rise linear infinite',
        ripple: 'ripple 2.4s ease-out infinite',
      },
    },
  },
  plugins: [],
};
