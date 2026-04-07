/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        electric: {
          purple: '#7B2EFF',
          light: '#9D5CFF',
          dark: '#5A1DBF',
        },
        brand: {
          dark: '#0A0A0A',
          mid: '#1A1A1A',
          primary: '#FFFFFF',
          secondary: 'rgba(255, 255, 255, 0.7)',
          muted: 'rgba(255, 255, 255, 0.5)',
        }
      },
      animation: {
        'glitch': 'glitch 0.3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
      },
      keyframes: {
        glitch: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-2px)' },
          '75%': { transform: 'translateX(2px)' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 5px 0 rgba(123, 46, 255, 0.5)' },
          '50%': { boxShadow: '0 0 20px 5px rgba(123, 46, 255, 0.8)' },
        }
      }
    },
  },
  plugins: [],
}
