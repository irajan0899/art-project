/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        gallery: {
          ivory: '#FAF8F4',
          offwhite: '#F4F1EA',
          beige: '#E8E1D5',
          sand: '#D4CBB8',
          muted: '#7A7670',
          charcoal: '#242220',
          ink: '#161514',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
