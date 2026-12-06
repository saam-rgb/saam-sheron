import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // theme.colors (not extend) replaces the default palette: only named tokens exist.
  theme: {
    colors: {
      transparent: 'transparent',
      current: 'currentColor',
      bg: '#F4F1E9',
      surface: '#F9F7F2',
      'surface-2': '#FBFAF6',
      sand: '#E9E5DA',
      'sand-2': '#E7E3D8',
      ink: '#20211F',
      'ink-2': '#2B2C29',
      'ink-3': '#3A3B37',
      'ink-4': '#55564F',
      // Spec said #77786F, which fails WCAG AA for small text on #F4F1E9.
      muted: '#5E5F58',
      'muted-dark': '#B9BAB2',
      'muted-dark-2': '#9C9D94',
      line: '#DCD8CE',
      'line-strong': '#A9A79C',
      accent: '#B8EF68',
      warn: '#F2B880',
      // Mockup-only fills
      'mock-green': '#D9E7C4',
      'mock-stone': '#E2DDD0',
      'mock-paper': '#ECE9E1',
      viewer: '#141513',
    },
    fontFamily: {
      display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      sans: ['Inter', 'system-ui', 'sans-serif'],
      mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
    },
    borderRadius: {
      none: '0',
      bar: '2px',
      chip: '3px',
      tag: '4px',
      button: '6px',
      card: '8px',
      mockup: '10px',
      'mockup-lg': '12px',
      full: '9999px',
    },
    extend: {
      letterSpacing: {
        display: '-0.025em',
        label: '0.06em',
      },
      maxWidth: {
        container: '1200px',
      },
      minHeight: {
        touch: '44px',
        button: '48px',
      },
      minWidth: {
        touch: '44px',
      },
      spacing: {
        gutter: '24px',
        'section-sm': '64px',
        'section-lg': '112px',
      },
      gridTemplateColumns: {
        12: 'repeat(12, minmax(0, 1fr))',
      },
    },
  },
  plugins: [],
} satisfies Config
