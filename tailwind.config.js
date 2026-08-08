/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'bg-dark': '#0a0a0f',
        'accent-purple': '#7c3aed',
        'accent-light': '#a855f7',
        'text-primary': '#f1f1f1',
        'text-muted': '#9ca3af',
        'border-custom': 'rgba(255, 255, 255, 0.08)',
        'btn-border': 'rgba(255, 255, 255, 0.25)',
      },
      fontFamily: {
        sans: ['Poppins', 'Inter', 'sans-serif'],
      },
      boxShadow: {
        'glow-accent': '0 4px 20px rgba(124, 58, 237, 0.35)',
        'glow-accent-lg': '0 6px 28px rgba(124, 58, 237, 0.45)',
        'glow-orb': '0 0 35px rgba(90, 80, 255, 0.6)',
        '3d-card': '0 20px 40px rgba(0, 0, 0, 0.5), 0 0 20px rgba(124, 58, 237, 0.15)',
      },
      keyframes: {
        floatBg: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-15px) rotate(3deg)' },
        },
        floatPerson: {
          '0%, 100%': { transform: 'translateY(0px) scale(1)' },
          '50%': { transform: 'translateY(-12px) scale(1.02)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.85)' },
        },
        spinSlow: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          '0%': { transform: 'rotate(360deg)' },
          '100%': { transform: 'rotate(0deg)' },
        },
        wave: {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '20%, 60%': { transform: 'rotate(14deg)' },
          '40%, 80%': { transform: 'rotate(-8deg)' },
        }
      },
      animation: {
        'float-bg': 'floatBg 6s ease-in-out infinite',
        'float-person': 'floatPerson 4s ease-in-out infinite',
        'pulse-dot': 'pulseDot 2s infinite',
        'spin-slow': 'spinSlow 20s linear infinite',
        'spin-reverse': 'spinReverse 25s linear infinite',
        'wave': 'wave 2s infinite',
      },
    },
  },
  plugins: [],
}
