import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      colors: {
        navy: {
          50: '#eaeff8',
          100: '#dce5f4',
          200: '#bdd0eb',
          300: '#91b1de',
          400: '#5f8ccc',
          500: '#3e6fb8',
          600: '#2d5595',
          700: '#25447a',
          800: '#213a65',
          900: '#1e3254',
          950: '#142038',
        },
        gold: {
          50: '#fbf8eb',
          100: '#f6efcd',
          200: '#ecda9b',
          300: '#dfbe5f',
          400: '#d4a535',
          500: '#c58e27',
          600: '#a96e20',
          700: '#87521c',
          800: '#70421d',
          900: '#60381c',
          950: '#371d0e',
        }
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      keyframes: {
        'gradient-mesh': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '25%': { transform: 'translate(5%, 5%) scale(1.05)' },
          '50%': { transform: 'translate(-5%, 10%) scale(1)' },
          '75%': { transform: 'translate(-10%, -5%) scale(0.95)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(5deg)' },
        },
        'glow': {
          '0%, 100%': { opacity: '0.8', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.1)' },
        }
      },
      animation: {
        'gradient-mesh': 'gradient-mesh 20s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'glow': 'glow 3s ease-in-out infinite',
      }
    },
  },
  plugins: [],
};
export default config;
