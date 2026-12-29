/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#142B4A',
          light: '#1E3A5F',
        },
        royal: {
          DEFAULT: '#2563EB',
          hover: '#1D4ED8',
          soft: '#EFF6FF',
        },
        emeraldBrand: '#10B981',
        surface: '#FFFFFF',
        bgPage: '#F8FAFC',
        ink: '#172033',
        muted: '#64748B',
        line: '#E2E8F0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 8px 30px rgba(20, 43, 74, 0.06)',
        soft: '0 2px 12px rgba(20, 43, 74, 0.04)',
      },
    },
  },
  plugins: [],
};
