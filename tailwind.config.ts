import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          white: '#ffffff',
          dark: '#0f172a',
          orange: '#f97316',
          'orange-dark': '#ea6c00',
          green: '#22c55e',
          gray: '#f1f5f9',
          lime: '#84cc16',
          watermelon: '#f43f5e',
          blueberry: '#6366f1',
          strawberry: '#ec4899',
          yogurt: '#fde68a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        thai: ['Sarabun', 'sans-serif'],
      },
      fontSize: {
        'fluid-sm': 'clamp(0.875rem, 2vw, 1rem)',
        'fluid-base': 'clamp(1rem, 2.5vw, 1.125rem)',
        'fluid-lg': 'clamp(1.125rem, 3vw, 1.5rem)',
        'fluid-xl': 'clamp(1.5rem, 4vw, 2rem)',
        'fluid-2xl': 'clamp(2rem, 5vw, 3rem)',
        'fluid-3xl': 'clamp(2.5rem, 6vw, 4rem)',
        'fluid-4xl': 'clamp(3rem, 8vw, 5rem)',
      },
      lineHeight: {
        thai: '1.85',
      },
      spacing: {
        'fluid-sm': 'clamp(0.5rem, 2vw, 1rem)',
        'fluid-md': 'clamp(1rem, 4vw, 2rem)',
        'fluid-lg': 'clamp(2rem, 6vw, 4rem)',
        'fluid-xl': 'clamp(3rem, 8vw, 6rem)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'bounce-in': {
          '0%': { opacity: '0', transform: 'scale(0.3)' },
          '50%': { opacity: '1', transform: 'scale(1.05)' },
          '70%': { transform: 'scale(0.9)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        sparkle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.4', transform: 'scale(0.6)' },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'slide-in-right': {
          '0%': { opacity: '0', transform: 'translateX(40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'slide-in-left': {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        'cap-pop': {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '1' },
          '30%': { transform: 'translateY(-30px) rotate(-15deg)', opacity: '1' },
          '60%': { transform: 'translateY(-80px) rotate(-30deg)', opacity: '0.8' },
          '100%': { transform: 'translateY(-150px) rotate(-50deg)', opacity: '0' },
        },
        'soda-burst': {
          '0%': { transform: 'scaleY(0)', opacity: '0', transformOrigin: 'bottom' },
          '30%': { transform: 'scaleY(0.3)', opacity: '0.6', transformOrigin: 'bottom' },
          '100%': { transform: 'scaleY(1)', opacity: '0', transformOrigin: 'bottom' },
        },
        'fruit-fly-1': {
          '0%': { transform: 'translate(0, 0) rotate(0deg) scale(0)', opacity: '0' },
          '20%': { opacity: '1', transform: 'translate(-20px, -20px) rotate(30deg) scale(1)' },
          '100%': { transform: 'translate(-80px, -120px) rotate(180deg) scale(0.7)', opacity: '0' },
        },
        'fruit-fly-2': {
          '0%': { transform: 'translate(0, 0) rotate(0deg) scale(0)', opacity: '0' },
          '20%': { opacity: '1', transform: 'translate(20px, -20px) rotate(-30deg) scale(1)' },
          '100%': { transform: 'translate(90px, -110px) rotate(-200deg) scale(0.7)', opacity: '0' },
        },
        'fruit-fly-3': {
          '0%': { transform: 'translate(0, 0) rotate(0deg) scale(0)', opacity: '0' },
          '20%': { opacity: '1', transform: 'translate(-10px, -30px) rotate(60deg) scale(1)' },
          '100%': { transform: 'translate(-50px, -140px) rotate(300deg) scale(0.5)', opacity: '0' },
        },
        'fruit-fly-4': {
          '0%': { transform: 'translate(0, 0) rotate(0deg) scale(0)', opacity: '0' },
          '20%': { opacity: '1', transform: 'translate(30px, -15px) rotate(-60deg) scale(1)' },
          '100%': { transform: 'translate(60px, -130px) rotate(-270deg) scale(0.6)', opacity: '0' },
        },
        'bubble-rise': {
          '0%': { transform: 'translateY(0) scale(1)', opacity: '0.8' },
          '100%': { transform: 'translateY(-200px) scale(1.5)', opacity: '0' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.6s ease-out forwards',
        'fade-up-delay-1': 'fade-up 0.6s 0.05s ease-out forwards',
        'fade-up-delay-2': 'fade-up 0.6s 0.1s ease-out forwards',
        'fade-up-delay-3': 'fade-up 0.6s 0.15s ease-out forwards',
        'bounce-in': 'bounce-in 0.6s ease-out forwards',
        float: 'float 3s ease-in-out infinite',
        'float-slow': 'float 5s ease-in-out infinite',
        sparkle: 'sparkle 2s ease-in-out infinite',
        'spin-slow': 'spin-slow 8s linear infinite',
        'slide-in-right': 'slide-in-right 0.6s ease-out forwards',
        'slide-in-left': 'slide-in-left 0.6s ease-out forwards',
        'cap-pop': 'cap-pop 0.8s 0.5s ease-out forwards',
        'soda-burst': 'soda-burst 1s 0.4s ease-out forwards',
        'fruit-fly-1': 'fruit-fly-1 1.2s 0.5s ease-out forwards',
        'fruit-fly-2': 'fruit-fly-2 1.2s 0.6s ease-out forwards',
        'fruit-fly-3': 'fruit-fly-3 1.2s 0.55s ease-out forwards',
        'fruit-fly-4': 'fruit-fly-4 1.2s 0.65s ease-out forwards',
        'bubble-rise': 'bubble-rise 1.5s ease-out infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
}

export default config
