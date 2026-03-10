/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: '#0a0a0a',
          raised: '#111111',
          overlay: '#181818',
          highlight: '#1f1f1f',
        },
        text: {
          primary: '#e5e5e5',
          secondary: '#a3a3a3',
          tertiary: '#525252',
        },
        subtle: {
          DEFAULT: 'rgba(255, 255, 255, 0.06)',
          hover: 'rgba(255, 255, 255, 0.1)',
          strong: 'rgba(255, 255, 255, 0.12)',
        },
        accent: {
          DEFAULT: '#e5e5e5',
          dim: '#a3a3a3',
          muted: '#525252',
        },
      },
      fontFamily: {
        mono: ['var(--font-mono)', 'IBM Plex Mono', 'monospace'],
      },
      borderRadius: {
        card: '6px',
        button: '4px',
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.2)',
      },
    },
  },
  plugins: [],
}
