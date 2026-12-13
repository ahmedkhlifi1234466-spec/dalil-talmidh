/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#0F2942',
          900: '#0B1E30',
          800: '#0F2942',
          700: '#153A5A',
        },
        teal: {
          DEFAULT: '#0D9488',
          500: '#0D9488',
          400: '#14B8A6',
        },
        offwhite: {
          DEFAULT: '#F8FAFC',
          50: '#F1F5F9',
          100: '#E2E8F0',
        },
      },
      fontFamily: {
        sans: ['Cairo', 'sans-serif'],
        arabic: ['"Cairo"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
