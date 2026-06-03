import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/context/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F8F9FA',
        surface: '#FFFFFF',
        navy: '#0A1628',
        blue: '#1E40AF',
        gold: '#D4A017',
        muted: '#6B7280',
        border: '#E5E7EB'
      },
      boxShadow: {
        soft: '0 18px 50px rgba(10, 22, 40, 0.08)',
        lift: '0 24px 70px rgba(10, 22, 40, 0.12)'
      },
      keyframes: {
        grain: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '10%': { transform: 'translate3d(-1%, -2%, 0)' },
          '20%': { transform: 'translate3d(-3%, 1%, 0)' },
          '30%': { transform: 'translate3d(2%, -1%, 0)' },
          '40%': { transform: 'translate3d(-1%, 2%, 0)' },
          '50%': { transform: 'translate3d(-3%, 1%, 0)' },
          '60%': { transform: 'translate3d(2%, 0%, 0)' },
          '70%': { transform: 'translate3d(0%, 2%, 0)' },
          '80%': { transform: 'translate3d(-2%, 0%, 0)' },
          '90%': { transform: 'translate3d(1%, -1%, 0)' }
        },
        pulseSoft: {
          '0%, 100%': { transform: 'scale(1)', opacity: '0.9' },
          '50%': { transform: 'scale(1.08)', opacity: '1' }
        }
      },
      animation: {
        grain: 'grain 18s steps(10) infinite',
        pulseSoft: 'pulseSoft 2.4s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;