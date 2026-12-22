/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: '#FDF8F2',
          soft: '#FAF3EA',
          warm: '#F5ECE0',
        },
        blush: {
          light: '#F9E8EB',
          DEFAULT: '#F2D0D5',
          deep: '#D99CA5',
        },
        beige: {
          light: '#F6EFE6',
          DEFAULT: '#EFE4D6',
          warm: '#E5D3BE',
        },
        brown: {
          light: '#7D665B',
          muted: '#6E564B',
          DEFAULT: '#5C473D',
          dark: '#3E2E27',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        handwriting: ['"Caveat"', 'cursive'],
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        polaroid: '0 10px 30px -8px rgba(92, 71, 61, 0.14), 0 4px 10px -4px rgba(92, 71, 61, 0.08)',
        card: '0 8px 24px -6px rgba(92, 71, 61, 0.10)',
        soft: '0 2px 12px rgba(92, 71, 61, 0.06)',
      },
    },
  },
  plugins: [],
};
