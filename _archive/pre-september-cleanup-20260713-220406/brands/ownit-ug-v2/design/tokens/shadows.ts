// OwnIt UG – Design Tokens: Shadows
// Used for depth, elevation, and hover states

export const shadows = {
  none: 'none',

  // Small – cards, subtle elevation
  sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',

  // Medium – default card hover, dropdowns
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',

  // Large – modals, dialogs, bottom sheets
  lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',

  // Extra large – full-screen overlays
  xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',

  // Inner – inset for pressed states
  inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',

  // Trust badge glow – for premium/trusted badges
  glow: '0 0 0 2px rgba(212, 175, 55, 0.5)', // gold glow
  success: '0 0 0 2px rgba(22, 163, 74, 0.4)', // green glow for verified
  warning: '0 0 0 2px rgba(234, 179, 8, 0.4)', // yellow for expiring
} as const;

export type Shadows = typeof shadows;