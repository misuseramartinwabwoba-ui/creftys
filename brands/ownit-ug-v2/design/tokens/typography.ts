// OwnIt UG – Design Tokens: Typography
// Mobile-first font scale (base: 16px on mobile)

export const typography = {
  // Font family
  fontFamily: {
    sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
    mono: ['SF Mono', 'Monaco', 'Inconsolata', 'Fira Code', 'monospace'],
  },

  // Font size, line height, weight tuples
  fontSize: {
    xs: {
      fontSize: '12px',
      lineHeight: '16px',
      fontWeight: 400,
    },
    sm: {
      fontSize: '14px',
      lineHeight: '20px',
      fontWeight: 400,
    },
    base: {
      fontSize: '16px',
      lineHeight: '24px',
      fontWeight: 400,
    },
    lg: {
      fontSize: '18px',
      lineHeight: '28px',
      fontWeight: 500,
    },
    xl: {
      fontSize: '20px',
      lineHeight: '28px',
      fontWeight: 600,
    },
    '2xl': {
      fontSize: '24px',
      lineHeight: '32px',
      fontWeight: 600,
    },
    '3xl': {
      fontSize: '28px',
      lineHeight: '36px',
      fontWeight: 700,
    },
    '4xl': {
      fontSize: '32px',
      lineHeight: '40px',
      fontWeight: 700,
    },
  },

  // Font weights
  fontWeight: {
    thin: 100,
    extralight: 200,
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    black: 900,
  },

  // Letter spacing
  letterSpacing: {
    tighter: '-0.05em',
    tight: '-0.025em',
    normal: '0em',
    wide: '0.025em',
    wider: '0.05em',
    widest: '0.1em',
  },
} as const;

export type Typography = typeof typography;