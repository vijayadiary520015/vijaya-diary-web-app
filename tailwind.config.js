/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Vijaya Brand Colors - Updated to match authentic brand palette
        vijaya: {
          red: '#DC2626',      // Authentic Vijaya red
          'red-dark': '#B91C1C', // Darker red for hover states
          'red-light': '#FEE2E2', // Light red for backgrounds
          'red-50': '#FEF2F2',
          green: '#16A34A',     // Authentic Vijaya green
          'green-dark': '#15803D', // Darker green
          'green-light': '#DCFCE7', // Light green
          'green-50': '#F0FDF4',
          yellow: '#EAB308',    // Golden yellow from branding
          'yellow-dark': '#CA8A04',
          'yellow-light': '#FEF3C7',
          cream: '#FFFBEB',     // Warm cream background
          'cream-dark': '#FEF3C7', // Darker cream
          beige: '#F5F5DC',     // Neutral beige
          gold: '#D97706',      // Gold accent color
        },
        primary: {
          50: '#FEF2F2',
          100: '#FEE2E2',
          200: '#FECACA',
          300: '#FCA5A5',
          400: '#F87171',
          500: '#DC2626',  // Main Vijaya red
          600: '#B91C1C',
          700: '#991B1B',
          800: '#7F1D1D',
          900: '#771D1D',
        },
        secondary: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#16A34A',  // Main Vijaya green
          600: '#15803D',
          700: '#166534',
          800: '#14532D',
          900: '#052E16',
        },
        milk: {
          50: '#fefefe',
          100: '#fdfdfd',
          200: '#fbfbfb',
          300: '#f8f8f8',
          400: '#f5f5f5',
          500: '#f2f2f2',
          600: '#e8e8e8',
          700: '#d1d1d1',
          800: '#b4b4b4',
          900: '#8a8a8a',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
