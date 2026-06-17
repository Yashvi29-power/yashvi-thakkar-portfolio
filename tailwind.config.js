/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        void: '#05070A',
        charcoal: '#0A0E14',
        navy: '#0D1B2A',
        'navy-light': '#13243A',
        cyan: {
          DEFAULT: '#22D3EE',
          dim: '#0E7490',
          glow: '#67E8F9',
        },
        violet: {
          DEFAULT: '#A78BFA',
          dim: '#7C3AED',
        },
        ink: '#E6F1FF',
        'ink-dim': '#8DA3BD',
        'ink-faint': '#4A5C73',
        line: '#1B2A3D',
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        body: ['var(--font-body)', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      backgroundImage: {
        'grid-pattern':
          'linear-gradient(rgba(34,211,238,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.06) 1px, transparent 1px)',
        'radial-fade':
          'radial-gradient(circle at 50% 0%, rgba(34,211,238,0.12), transparent 60%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(34,211,238,0.15)',
        'glow-violet': '0 0 40px rgba(167,139,250,0.15)',
        'glow-sm': '0 0 16px rgba(34,211,238,0.25)',
      },
      animation: {
        'scan-sweep': 'scan-sweep 4s ease-in-out infinite',
        'pulse-node': 'pulse-node 2.4s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s ease-out forwards',
        blink: 'blink 1.1s step-end infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        'scan-sweep': {
          '0%, 100%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '50%': { transform: 'translateY(100%)', opacity: '1' },
          '60%': { opacity: '0' },
        },
        'pulse-node': {
          '0%, 100%': { opacity: '0.4', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.4)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        blink: {
          '0%, 50%': { opacity: '1' },
          '50.01%, 100%': { opacity: '0' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
