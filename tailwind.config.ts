import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        ink: '#070b12',
      },
      boxShadow: {
        soft: '0 0 0 1px rgba(148,163,184,0.08), 0 24px 80px rgba(0,0,0,0.35)',
      },
    },
  },
  plugins: [],
} satisfies Config;
