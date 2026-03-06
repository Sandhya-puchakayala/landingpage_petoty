import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary colors
        background: '#FFFFFF',
        foreground: '#1A1A1A',
        
        // Navigation colors
        'navbar-dark': '#F5E6D3',
        'navbar-light': '#F9F5F0',
        'navbar-accent': '#9B9B9B',
        
        // Hero section colors
        'hero-lavender': '#E8D5F2',
        'hero-swirl': '#D4C5E2',
        
        // Card and UI colors
        card: '#FFFFFF',
        border: '#E5E5E5',
        muted: {
          DEFAULT: '#F5F5F5',
          foreground: '#808080',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'sans-serif'],
        serif: ['var(--font-serif)', 'serif'],
      },
    },
  },
  plugins: [],
}
export default config
