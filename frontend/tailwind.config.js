/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Barlow Condensed"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Barlow', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        // Vibrant & Block-based — energy orange + success green on dark slate.
        // No AI-slop purple/pink/cyan, no glow aesthetics.
        primary: '#F97316',
        'primary-foreground': '#0F172A',
        'primary-glow': '#FB923C',
        secondary: '#FB923C',
        'secondary-glow': '#FDBA74',
        accent: '#22C55E',
        'accent-glow': '#4ADE80',
        'elite-gold': '#FBBF24',
        'elite-gold-glow': '#FCD34D',
        muted: '#374151',
        'muted-foreground': '#94A3B8',
        card: '#1F2937',
        border: '#374151',
        background: '#0B1120',
        foreground: '#F8FAFC',
        destructive: '#EF4444',
        'destructive-foreground': '#FFFFFF',
        glass: 'rgba(255, 255, 255, 0.06)',
      },
      boxShadow: {
        // Solid elevation shadows — no neon glow
        elite: '0 20px 40px -12px rgba(2, 6, 23, 0.6)',
        glow: '0 10px 20px -8px rgba(2, 6, 23, 0.5)',
        primary: '0 4px 12px rgba(249, 115, 22, 0.35)',
        secondary: '0 4px 12px rgba(251, 146, 60, 0.30)',
        accent: '0 4px 12px rgba(34, 197, 94, 0.30)',
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
        'gradient-secondary': 'linear-gradient(135deg, #FB923C 0%, #F97316 100%)',
        'gradient-hero': 'linear-gradient(135deg, #F97316 0%, #FB923C 100%)',
        'gradient-nft': 'linear-gradient(135deg, #FBBF24 0%, #F97316 100%)',
      },
      keyframes: {
        // Constant linear motion for the marquee strip (react-bits audit rule)
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(calc(-100% - var(--gap)))' },
        },
      },
      animation: {
        marquee: 'marquee var(--duration, 28s) linear infinite',
      },
    },
  },
  plugins: [],
};
