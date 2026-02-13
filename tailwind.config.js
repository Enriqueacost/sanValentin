/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'valentin': {
          light: '#ffcce0',
          DEFAULT: '#ff85b8',
          dark: '#e91e63',
        }
      },
      animation: {
        'heartbeat': 'heartbeat 1.2s ease-in-out infinite',
        'float': 'float 12s ease-in-out infinite',
      },
      keyframes: {
        heartbeat: {
          '0%, 100%': { transform: 'scale(1)' },
          '14%': { transform: 'scale(1.08)' },
          '28%': { transform: 'scale(1)' },
          '42%': { transform: 'scale(1.06)' },
          '70%': { transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '0.5' },
          '90%': { opacity: '0.3' },
          '100%': { transform: 'translate(var(--tx), -100vh) rotate(720deg)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
}
