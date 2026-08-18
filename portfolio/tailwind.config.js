/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#05060c',
        navy: '#0a0e1f',
        panel: '#0d1226',
        cyan: {
          glow: '#5eead4',
        },
        violet: {
          glow: '#a78bfa',
        },
        azure: {
          glow: '#60a5fa',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'aurora': 'radial-gradient(60% 60% at 20% 20%, rgba(96,165,250,0.20) 0%, rgba(0,0,0,0) 60%), radial-gradient(50% 50% at 80% 30%, rgba(167,139,250,0.18) 0%, rgba(0,0,0,0) 60%), radial-gradient(60% 60% at 50% 90%, rgba(94,234,212,0.14) 0%, rgba(0,0,0,0) 60%)',
        'grid': 'linear-gradient(rgba(148,163,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,255,0.06) 1px, transparent 1px)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 10s ease-in-out infinite',
        'pulse-glow': 'pulseGlow 3s ease-in-out infinite',
        'spin-slow': 'spin 14s linear infinite',
        'blob': 'blob 12s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-18px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
          '50%': { opacity: 1, transform: 'scale(1.05)' },
        },
        blob: {
          '0%, 100%': { borderRadius: '42% 58% 65% 35% / 45% 45% 55% 55%', transform: 'translate(0,0) scale(1)' },
          '33%': { borderRadius: '65% 35% 45% 55% / 35% 65% 35% 65%', transform: 'translate(20px,-15px) scale(1.05)' },
          '66%': { borderRadius: '35% 65% 55% 45% / 65% 35% 65% 35%', transform: 'translate(-15px,20px) scale(0.97)' },
        },
      },
    },
  },
  plugins: [],
}
