import type { Config } from 'tailwindcss'

// La page publique a son propre CSS (app/globals.css) ; ces couleurs servent à l'espace propriétaire.
const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}', './components/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12303B',
        navy: { DEFAULT: '#12303B', 2: '#1F6474' },
        mist: '#E3EFF1',
        paper: '#F4F8F7',
        line: '#D3DFE0',
        amber: { DEFAULT: '#E6B364', deep: '#8A5A14', tint: '#FBF0DA' },
        ok: '#2E8B57',
      },
      fontFamily: {
        display: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(18,48,59,0.06), 0 10px 30px -12px rgba(18,48,59,0.25)',
        lift: '0 20px 50px -20px rgba(18,48,59,0.45)',
      },
      keyframes: { fadeUp: { '0%': { opacity: '0', transform: 'translateY(16px)' }, '100%': { opacity: '1', transform: 'none' } } },
      animation: { 'fade-up': 'fadeUp .7s cubic-bezier(.22,1,.36,1) both' },
    },
  },
  plugins: [],
}

export default config
