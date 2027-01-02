import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#0D1933',
          900: '#14264B',
          800: '#162B4E',
          700: '#1E3A6E',
        },
        saffron: {
          400: '#F7A61C',
          500: '#F28A18',
          600: '#DC4715',
        },
        royal: {
          500: '#1D6AE5',
          600: '#1552B8',
        },
        cream: {
          50: '#FBF6EA',
          100: '#F5EFE0',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      backgroundImage: {
        'abhyudaya-gradient':
          'linear-gradient(135deg, #F7A61C 0%, #F15A24 40%, #1D6AE5 100%)',
        'abhyudaya-cta':
          'linear-gradient(135deg, #F7A61C 0%, #F15A24 55%, #DC2626 100%)',
        'abhyudaya-navy':
          'linear-gradient(145deg, #0D1933 0%, #162B4E 55%, #1D4ED8 100%)',
      },
    },
  },
  plugins: [],
} satisfies Config;
