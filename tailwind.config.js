/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(230 10% 95%)',
        accent: 'hsl(160 70% 45%)',
        primary: 'hsl(210 90% 50%)',
        surface: 'hsl(0 0% 100%)',
        dark: {
          bg: 'hsl(230 15% 8%)',
          surface: 'hsl(230 12% 12%)',
          border: 'hsl(230 10% 20%)',
          text: 'hsl(0 0% 85%)',
          muted: 'hsl(0 0% 60%)'
        }
      },
      borderRadius: {
        'sm': '4px',
        'md': '8px',
        'lg': '12px'
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '32px'
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.1)',
        'modal': '0 16px 48px hsla(0, 0%, 0%, 0.24)'
      },
      animation: {
        'fade-in': 'fadeIn 200ms ease-in-out',
        'slide-up': 'slideUp 400ms ease-in-out'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        }
      }
    },
  },
  plugins: [],
}