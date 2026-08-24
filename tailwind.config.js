/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: '#0B0F17',
          deep: '#070A0F',
          surface: '#121824',
          card: '#182030',
          hover: '#1F293D',
        },
        border: {
          subtle: '#222D42',
          strong: '#334155',
          active: '#0284C7',
        },
        telemetry: {
          cyan: '#38BDF8',
          blue: '#0284C7',
          amber: '#F59E0B',
          orange: '#F97316',
          red: '#EF4444',
          emerald: '#10B981',
          purple: '#A855F7',
          gray: '#94A3B8',
        }
      },
      fontFamily: {
        sans: ['Inter', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'IBM Plex Mono', 'Menlo', 'monospace'],
      },
      boxShadow: {
        subtle: '0 1px 3px 0 rgba(0, 0, 0, 0.4), 0 1px 2px -1px rgba(0, 0, 0, 0.4)',
        panel: '0 4px 6px -1px rgba(0, 0, 0, 0.5), 0 2px 4px -2px rgba(0, 0, 0, 0.5)',
      }
    },
  },
  plugins: [],
}
