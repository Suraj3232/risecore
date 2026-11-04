/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: '#F7F7F5',
        surface: '#FFFFFF',
        'surface-elevated': '#FAFAF9',
        dark: '#111111',
        'dark-surface': '#18181B',
        'dark-muted': '#27272A',
        accent: {
          DEFAULT: '#C8FF00',
          hover: '#B5E800',
          glow: 'rgba(200, 255, 0, 0.25)',
        },
        body: '#111111',
        muted: '#666666',
        border: '#E5E5E2',
        'border-dark': '#2E2E32',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        'subtle': '0 1px 3px rgba(0,0,0,0.04), 0 1px 2px rgba(0,0,0,0.02)',
        'premium': '0 20px 40px -15px rgba(0,0,0,0.07), 0 0 1px rgba(0,0,0,0.1)',
        'elevated': '0 25px 50px -12px rgba(0,0,0,0.15)',
        'accent-glow': '0 0 30px rgba(200, 255, 0, 0.35)',
      },
      letterSpacing: {
        tighter: '-0.04em',
        tight: '-0.02em',
      },
    },
  },
  plugins: [],
}

