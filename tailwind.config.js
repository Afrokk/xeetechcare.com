/** @type {import('tailwindcss').Config} */
export default {
  content: [
    'components/**/*.{vue,js,ts}',
    'layouts/**/*.vue',
    'pages/**/*.vue',
    'composables/**/*.{js,ts}',
    'app.vue',
    'error.vue',
    'content/**/*.yml',
  ],
  theme: {
    extend: {
      colors: {
        ground: '#111215',
        panel: '#1a1b1f',
        line: '#2c2e34',
        ink: '#f5f0ee',
        muted: '#a3a4aa',
        accent: '#f97316',
      },
      spacing: {
        gutter: 'clamp(1.25rem, 4vw, 4rem)',
        section: 'clamp(5rem, 11vw, 10rem)',
      },
      fontFamily: {
        sans: ['Archivo', 'Arial', 'sans-serif'],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.2, 0.7, 0.1, 1)',
      },
    },
  },
  plugins: [],
};
