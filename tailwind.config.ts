import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        paper: '#F7F4EE',
        cream: '#FCFAF6',
        ink: '#1A191D',
        muted: '#716E73',
        line: '#DED8CE',
        rose: {
          50: '#FDF5F4',
          100: '#FBE9E7',
          200: '#F7CAC9',
          300: '#F0AAA8',
          400: '#E38C8A',
          500: '#CE6E6C',
        },
        serenity: {
          50: '#F3F6FA',
          100: '#E7EDF5',
          200: '#CFDAEA',
          300: '#B3C5DE',
          400: '#92A8D1',
          500: '#718BB9',
        },
        butter: '#F2D8A3',
        lilac: '#D9CBE4',
        sage: '#B9C9BA',
        cocoa: '#5E4638',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Iowan Old Style', 'Palatino Linotype', 'Georgia', 'Songti SC', 'STSong', 'serif'],
        sans: ['var(--font-sans)', 'Avenir Next', 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      letterSpacing: {
        widest: '0.22em',
        mega: '0.32em',
      },
      boxShadow: {
        soft: '0 24px 80px -40px rgba(26,25,29,0.28)',
        card: '0 2px 0 rgba(255,255,255,0.6) inset, 0 24px 60px -44px rgba(26,25,29,0.35)',
        lift: '0 30px 100px -50px rgba(26,25,29,0.45)',
      },
      transitionTimingFunction: {
        silk: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '200% 0' },
          '100%': { backgroundPosition: '-200% 0' },
        },
        spinSlow: {
          to: { transform: 'rotate(360deg)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        float: 'float 7s ease-in-out infinite',
        shimmer: 'shimmer 8s linear infinite',
        'spin-slow': 'spinSlow 28s linear infinite',
      },
    },
  },
  plugins: [],
};

export default config;
