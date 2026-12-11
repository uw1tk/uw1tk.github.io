/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        mask: '#09090B',
        surface: '#111114',
        raised: '#16161A',
        trace: '#1F1F24',
        gold: {
          DEFAULT: '#D4AF37',
          soft: '#C5A059',
          dim: '#8A7334',
        },
        ink: '#F4F4F5',
        muted: '#A1A1AA',
        faint: '#71717A',
        signal: '#10B981',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Consolas', 'monospace'],
      },
      borderColor: {
        hair: 'rgba(255, 255, 255, 0.08)',
        hair2: 'rgba(255, 255, 255, 0.14)',
      },
      maxWidth: {
        rail: '1200px',
      },
      letterSpacing: {
        spec: '0.14em',
      },
    },
  },
  plugins: [],
};
