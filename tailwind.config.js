/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        jewelry: {
          primary: '#0F4C3A',
          'primary-light': '#4CAF50',
          'primary-dark': '#0A3428',
          secondary: '#FFFFFF',
          accent: {
            pink: '#E8B4B8',
            red: '#C5282F',
            gold: '#D4AF37',
            'gold-light': '#F4E4A6',
            black: '#1A1A1A',
            silver: '#E5E7EB'
          },
          background: '#FAFBFC',
          surface: '#FFFFFF',
          text: '#1F2937',
          'text-light': '#6B7280',
          'text-muted': '#9CA3AF',
          border: '#F3F4F6',
          'border-light': '#E5E7EB',
          shadow: 'rgba(15, 76, 58, 0.08)',
          'shadow-hover': 'rgba(15, 76, 58, 0.12)'
        }
      },
      backgroundImage: {
        'jewelry-gradient': 'linear-gradient(135deg, #0F4C3A 0%, #4CAF50 100%)',
      },
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'roboto': ['Roboto', 'sans-serif']
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-out',
        'bounce-gentle': 'bounceGentle 0.6s ease-out',
        'scale-in': 'scaleIn 0.3s ease-out',
        'shimmer': 'shimmer 2s infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        bounceGentle: {
          '0%, 20%, 50%, 80%, 100%': { transform: 'translateY(0)' },
          '40%': { transform: 'translateY(-4px)' },
          '60%': { transform: 'translateY(-2px)' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' }
        }
      }
    },
  },
  plugins: [],
};