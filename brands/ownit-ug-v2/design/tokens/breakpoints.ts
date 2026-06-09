// OwnIt UG – Design Tokens: Breakpoints
// Mobile-first, min-width media queries

export const breakpoints = {
  // Mobile (default) – no query needed
  // Target: 320px - 640px

  // Tablet portrait
  sm: '640px',
  // Tablet landscape / small desktop
  md: '768px',
  // Desktop
  lg: '1024px',
  // Large desktop
  xl: '1280px',
  // Extra large
  '2xl': '1536px',
} as const;

// Helper: generate media query strings
export const mediaQueries = {
  sm: `(min-width: ${breakpoints.sm})`,
  md: `(min-width: ${breakpoints.md})`,
  lg: `(min-width: ${breakpoints.lg})`,
  xl: `(min-width: ${breakpoints.xl})`,
  '2xl': `(min-width: ${breakpoints['2xl']})`,
} as const;

export type Breakpoints = typeof breakpoints;
export type MediaQueries = typeof mediaQueries;