// OwnIt UG – Design Tokens: Spacing
// 8px base grid system

export const spacing = {
  // Base unit: 8px
  0: '0px',
  1: '4px',    // 0.5x
  2: '8px',    // 1x
  3: '12px',   // 1.5x
  4: '16px',   // 2x
  5: '20px',   // 2.5x
  6: '24px',   // 3x
  8: '32px',   // 4x
  10: '40px',  // 5x
  12: '48px',  // 6x
  16: '64px',  // 8x
  20: '80px',  // 10x
  24: '96px',  // 12x
  32: '128px', // 16x

  // Touch target minimum (44px)
  touch: '44px',

  // Safe area insets (for notched devices)
  safe: {
    top: 'env(safe-area-inset-top)',
    bottom: 'env(safe-area-inset-bottom)',
    left: 'env(safe-area-inset-left)',
    right: 'env(safe-area-inset-right)',
  },
} as const;

export type Spacing = typeof spacing;