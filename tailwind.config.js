/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F5F7FB',
          50: '#FBFCFE',
          100: '#F5F7FB',
          200: '#EBEEF6',
          300: '#DDE2EE',
          400: '#C5CDE0',
          500: '#A5B0CC',
          deep: '#EBEEF6',
          warm: '#E2E7F0',
          sunk: '#F0F3F9',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          sunk: '#F8FAFD',
          raised: '#FFFFFF',
        },
        ink: {
          DEFAULT: '#0B1029',
          soft: '#1E2447',
          muted: '#5A6080',
          faint: '#8E96B0',
          line: '#DCDFEC',
        },
        iris: {
          DEFAULT: '#384CFF',
          50: '#EEF0FF',
          100: '#D8DEFF',
          200: '#B1BCFF',
          300: '#8B9BFF',
          400: '#6479FF',
          500: '#384CFF',
          600: '#2438DB',
          700: '#1A2BB0',
          800: '#132186',
          900: '#0C165C',
        },
        sage: {
          50: '#F1F4EE',
          100: '#DDE6D5',
          200: '#BCCDAE',
          300: '#9BB387',
          400: '#7A9961',
          500: '#5B8C5A',
          600: '#487248',
          700: '#365836',
          800: '#243E24',
          900: '#152414',
        },
        dusk: {
          50: '#EEF1F5',
          100: '#D5DCE6',
          200: '#A8B7CC',
          300: '#7B91B2',
          400: '#506E97',
          500: '#314F7E',
          600: '#243D67',
          700: '#182C4F',
          800: '#0F1D37',
          900: '#070F20',
        },
        risk: {
          high: '#B91C1C',
          medium: '#C2410C',
          low: '#5B8C5A',
        },
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Manrope', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      fontSize: {
        '2xs': ['0.6875rem', { lineHeight: '1rem', letterSpacing: '0.04em' }],
      },
      letterSpacing: {
        eyebrow: '0.14em',
      },
      boxShadow: {
        paper: '0 1px 2px 0 rgba(20, 30, 60, 0.05), 0 1px 1px 0 rgba(20, 30, 60, 0.03)',
        lifted: '0 4px 12px -2px rgba(20, 30, 60, 0.08), 0 2px 4px -1px rgba(20, 30, 60, 0.04)',
        floating: '0 16px 40px -8px rgba(20, 30, 60, 0.12), 0 4px 8px -2px rgba(20, 30, 60, 0.06)',
        inner: 'inset 0 1px 2px 0 rgba(20, 30, 60, 0.05)',
        focus: '0 0 0 3px rgba(56, 76, 255, 0.30)',
      },
      borderRadius: {
        card: '14px',
        chunk: '20px',
      },
      transitionTimingFunction: {
        smooth: 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      animation: {
        'fade-up': 'fadeUp 480ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'fade-in': 'fadeIn 360ms ease both',
        'scale-in': 'scaleIn 240ms cubic-bezier(0.32, 0.72, 0, 1) both',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
        marquee: 'marquee 28s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
