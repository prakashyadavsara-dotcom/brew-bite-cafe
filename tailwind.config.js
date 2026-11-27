/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50:  '#fdf8f0',
          100: '#f9edd8',
          200: '#f3d9af',
          300: '#eabf7c',
          400: '#e09f47',
          500: '#d4832a',
          600: '#b8681f',
          700: '#8B4513',
          800: '#6B3410',
          900: '#3D1A07',
          950: '#2C1205',
        },
        cream:  '#FDF6EC',
        orange: {
          400: '#FB923C',
          500: '#F97316',
          600: '#EA580C',
        },
        charcoal: '#1C1C1E',
        brand: {
          brown:  '#3D1A07',
          cream:  '#FDF6EC',
          orange: '#F97316',
          dark:   '#1C1C1E',
          red:    '#DC2626',
        },
      },
      fontFamily: {
        heading: ['Nunito', 'system-ui', 'sans-serif'],
        body:    ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
        '4xl': '2rem',
      },
      boxShadow: {
        card:   '0 4px 24px rgba(61,26,7,0.10)',
        'card-hover': '0 8px 40px rgba(61,26,7,0.18)',
      },
      animation: {
        'fade-up':   'fadeUp 0.5s ease both',
        'fade-in':   'fadeIn 0.4s ease both',
        'slide-in':  'slideIn 0.4s ease both',
        'bounce-in': 'bounceIn 0.4s cubic-bezier(.68,-0.55,.27,1.55) both',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
      },
      keyframes: {
        fadeUp:   { '0%': { opacity: 0, transform: 'translateY(24px)' }, '100%': { opacity: 1, transform: 'translateY(0)' } },
        fadeIn:   { '0%': { opacity: 0 }, '100%': { opacity: 1 } },
        slideIn:  { '0%': { opacity: 0, transform: 'translateX(-16px)' }, '100%': { opacity: 1, transform: 'translateX(0)' } },
        bounceIn: { '0%': { opacity: 0, transform: 'scale(0.6)' }, '100%': { opacity: 1, transform: 'scale(1)' } },
      },
    },
  },
  plugins: [],
}
