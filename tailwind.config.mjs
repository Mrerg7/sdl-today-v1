/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Newsreader', 'Georgia', 'serif'],
      },
      colors: {
        ink: {
          DEFAULT: '#0c1222',
          soft: '#1a2336',
        },
        paper: {
          DEFAULT: '#f4f6f8',
          elevated: '#ffffff',
        },
        accent: {
          DEFAULT: '#0f766e',
          bright: '#14b8a6',
          deep: '#0d5c56',
        },
        gold: '#c4a35a',
      },
      maxWidth: {
        content: '68rem',
      },
      boxShadow: {
        soft: '0 18px 40px -24px rgb(12 18 34 / 0.35)',
      },
    },
  },
  plugins: [],
};
