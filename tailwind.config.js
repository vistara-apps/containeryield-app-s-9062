/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(222, 47%, 11%)',
        text: 'hsl(210, 40%, 98%)',
        error: 'hsl(0, 72%, 51%)',
        accent: 'hsl(142, 71%, 45%)',
        border: 'hsl(217, 33%, 25%)',
        primary: 'hsl(210, 95%, 48%)',
        success: 'hsl(142, 71%, 45%)',
        surface: 'hsl(217, 33%, 17%)',
        warning: 'hsl(38, 92%, 50%)',
        textMuted: 'hsl(215, 20%, 65%)',
        accentHover: 'hsl(142, 71%, 38%)',
        primaryHover: 'hsl(210, 95%, 42%)',
        surfaceHover: 'hsl(217, 33%, 22%)',
      },
      borderRadius: {
        'lg': '16px',
        'md': '10px',
        'sm': '6px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(210, 95%, 12%, 0.12)',
        'button': '0 4px 12px hsla(210, 95%, 48%, 0.24)',
        'cardHover': '0 12px 32px hsla(210, 95%, 12%, 0.18)',
      },
      spacing: {
        'xs': '4px',
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
        '2xl': '48px',
      },
    },
  },
  plugins: [],
}