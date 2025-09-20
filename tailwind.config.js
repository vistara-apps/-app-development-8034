/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(220 20% 10%)',
        surface: 'hsl(220 20% 15%)',
        primary: 'hsl(220 80% 50%)',
        accent: 'hsl(170 70% 45%)',
        success: 'hsl(130 60% 45%)',
        error: 'hsl(0 70% 50%)',
        'text-primary': 'hsl(220 15% 95%)',
        'text-secondary': 'hsl(220 15% 70%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '16px',
        'xl': '24px',
        'xxl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0 0% 0% / 0.1)',
        'modal': '0 16px 48px hsla(0 0% 0% / 0.24)',
      },
    },
  },
  plugins: [],
}