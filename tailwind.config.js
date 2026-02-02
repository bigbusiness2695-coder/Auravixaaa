/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        trust: {
          50: '#F5F5F0',  // Matte Linen/Paper (Background) - Less yellow, more earthy
          100: '#EBE5D9', // Soft Taupe (Cards)
          700: '#B45309', // Antique Bronze
          800: '#433422', // Deep Coffee Brown (Body Text) - "Brown type"
          900: '#9C4221', // Terracotta Red / Rust (Headings) - "Red mix"
        },
        spiritual: {
          900: '#3E2723', // Deepest Brown
          800: '#5D4037', // Cocoa
          100: '#D7CCC8',
        },
        cosmic: {
          950: '#1a100a', // Deep Brown/Black
          900: '#2d1f18',
          800: '#453229',
          100: '#efebe9',
        },
        gold: {
          500: '#B8860B', // Dark Goldenrod (Matte Gold)
          400: '#D4AF37', // Metallic Gold
          600: '#A0522D', // Sienna
          300: '#E5C454',
          200: '#F9F1D8',
        }
      },
      fontFamily: {
        serif: ['Crimson Pro', 'serif'],
        sans: ['Outfit', 'sans-serif'],
        display: ['Crimson Pro', 'serif'], // Unify display font
      },
      fontSize: {
        'base': ['1.125rem', { lineHeight: '1.75rem' }], // Increase base text (18px)
        'lg': ['1.25rem', { lineHeight: '1.75rem' }],    // 20px
        'xl': ['1.5rem', { lineHeight: '2rem' }],        // 24px
      }
    },
  },
  plugins: [],
}
