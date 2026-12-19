import type { Config } from 'tailwindcss';

// BuduTech Academy palette. Brand navy is #082A5E, sampled from the
// BuduTech logo in the 18 December 2026 brand pack. Green is the
// accent colour for calls to action and highlights on navy.
const config: Config = {
  darkMode: ['class'],
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        btnavy: {
          DEFAULT: '#082A5E',
          50: '#EEF3FA',
          100: '#DCE7F5',
          200: '#B9CDE8',
          300: '#8AADD6',
          400: '#5B84BC',
          500: '#1D4E89',
          600: '#06234D',
          700: '#051C3E',
          800: '#041631',
          900: '#031024',
        },
        btdark: {
          DEFAULT: '#041631',
          50: '#F2F5F9',
          100: '#E1E8F0',
          200: '#C3D0DF',
          500: '#1D4E89',
          800: '#06234D',
          900: '#020D1F',
        },
        btmuted: {
          DEFAULT: '#5B6B7F',
          light: '#8494A7',
        },
        btlight: {
          DEFAULT: '#F2F5F9',
          alt: '#FFFFFF',
        },
        btgreen: {
          DEFAULT: '#15965C',
          light: '#E6F7F0',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        primary: {
          DEFAULT: '#082A5E',
          foreground: '#FFFFFF',
        },
        secondary: {
          DEFAULT: '#041631',
          foreground: '#FFFFFF',
        },
        muted: {
          DEFAULT: '#F2F5F9',
          foreground: '#5B6B7F',
        },
        accent: {
          DEFAULT: '#15965C',
          foreground: '#FFFFFF',
        },
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        bt: '22px',
        pill: '999px',
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      boxShadow: {
        btcard: '0 12px 35px rgba(4, 22, 49, 0.06)',
        bthover: '0 20px 45px rgba(4, 22, 49, 0.12)',
        btnavy: '0 8px 24px rgba(8, 42, 94, 0.25)',
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #041631 0%, #082A5E 55%, #0B3B6E 100%)',
        'card-gradient': 'linear-gradient(180deg, #FFFFFF 0%, #F8FAFD 100%)',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
};

export default config;
