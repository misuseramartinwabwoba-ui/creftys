// OwnIt UG – Design Tokens: Border Radius

export const radius = {
  none: '0px',
  sm: '4px',      // small elements: badges, tags
  md: '8px',      // medium: buttons, inputs
  lg: '12px',     // large: cards, modals
  xl: '16px',     // extra large: containers, bottom sheets
  '2xl': '20px',  // large modals, dialogs
  full: '9999px', // pills, avatars, round buttons
} as const;

export type Radius = typeof radius;