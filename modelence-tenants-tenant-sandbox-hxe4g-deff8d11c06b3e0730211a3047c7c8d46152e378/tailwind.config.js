/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/client/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Luxury Black Theme
        black: {
          DEFAULT: '#000000',
          50: '#f7f7f7',
          100: '#e3e3e3',
          200: '#c8c8c8',
          300: '#a4a4a4',
          400: '#818181',
          500: '#666666',
          600: '#515151',
          700: '#434343',
          800: '#1a1a1a',
          900: '#0d0d0d',
          950: '#050505',
        },
        // Premium Gold
        gold: {
          DEFAULT: '#d4af37',
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#f7c948',
          500: '#d4af37',
          600: '#b8960c',
          700: '#92740c',
          800: '#78610c',
          900: '#5c4a0a',
        },
        // Champagne accent
        champagne: {
          DEFAULT: '#f7e7ce',
          50: '#fdfcfb',
          100: '#faf8f5',
          200: '#f7e7ce',
          300: '#efe1d2',
          400: '#e7d2bd',
          500: '#d4b896',
        },
        // Platinum/Silver
        platinum: {
          DEFAULT: '#e5e4e2',
          50: '#fafafa',
          100: '#f5f5f5',
          200: '#e5e4e2',
          300: '#d4d4d4',
          400: '#a3a3a3',
          500: '#737373',
        },
        // Keep legacy colors for compatibility
        primary: {
          400: '#d4af37',
          500: '#d4af37',
          600: '#b8960c',
        },
        accent: {
          400: '#f7e7ce',
          500: '#f7e7ce',
          600: '#d4b896',
        },
        dark: {
          800: '#1a1a1a',
          900: '#0d0d0d',
          950: '#050505',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Playfair Display', 'Georgia', 'serif'],
        luxury: ['Cormorant Garamond', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-gradient': 'linear-gradient(135deg, #d4af37 0%, #f4e4bc 25%, #d4af37 50%, #aa8c2c 75%, #d4af37 100%)',
        'gold-shimmer': 'linear-gradient(110deg, transparent 0%, transparent 40%, rgba(212, 175, 55, 0.3) 50%, transparent 60%, transparent 100%)',
        'luxury-gradient': 'linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0d0d0d 100%)',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 8s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 2s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 20s linear infinite',
        'gradient': 'gradient 8s ease infinite',
        'shimmer': 'shimmer 3s linear infinite',
        'glow-gold': 'glowGold 3s ease-in-out infinite alternate',
        'border-flow': 'borderFlow 4s ease infinite',
        'reveal': 'reveal 1s ease forwards',
        'slide-up': 'slideUp 0.8s ease forwards',
        'text-reveal': 'textReveal 1.2s ease forwards',
        'particle': 'particle 25s linear infinite',
        'sparkle': 'sparkle 2s ease-in-out infinite',
        'line-grow': 'lineGrow 1.5s ease forwards',
        'counter': 'counter 2s ease forwards',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        glowGold: {
          '0%': { boxShadow: '0 0 20px rgba(212, 175, 55, 0.15), 0 0 40px rgba(212, 175, 55, 0.05)' },
          '100%': { boxShadow: '0 0 40px rgba(212, 175, 55, 0.3), 0 0 80px rgba(212, 175, 55, 0.15)' },
        },
        borderFlow: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(60px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        textReveal: {
          '0%': { opacity: '0', transform: 'translateY(100%)', filter: 'blur(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)', filter: 'blur(0)' },
        },
        particle: {
          '0%': { transform: 'translateY(100vh) rotate(0deg)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(-100vh) rotate(720deg)', opacity: '0' },
        },
        sparkle: {
          '0%, 100%': { opacity: '0', transform: 'scale(0)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
        lineGrow: {
          '0%': { width: '0%' },
          '100%': { width: '100%' },
        },
        counter: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      boxShadow: {
        'luxury': '0 25px 50px -12px rgba(0, 0, 0, 0.8)',
        'luxury-lg': '0 35px 60px -15px rgba(0, 0, 0, 0.9)',
        'gold': '0 0 30px rgba(212, 175, 55, 0.2)',
        'gold-lg': '0 0 60px rgba(212, 175, 55, 0.3)',
        'gold-glow': '0 0 20px rgba(212, 175, 55, 0.4), 0 0 40px rgba(212, 175, 55, 0.2), 0 0 60px rgba(212, 175, 55, 0.1)',
        'inner-gold': 'inset 0 0 30px rgba(212, 175, 55, 0.05)',
        'glass': '0 8px 32px 0 rgba(0, 0, 0, 0.5)',
        'glass-gold': '0 8px 32px 0 rgba(212, 175, 55, 0.1)',
        'neon': '0 0 5px rgba(212, 175, 55, 0.4), 0 0 20px rgba(212, 175, 55, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderWidth: {
        '0.5': '0.5px',
      },
    },
  },
  plugins: [],
}
