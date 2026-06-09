// OwnIt UG – Design Tokens: Z-Index
// Layering system for consistent stacking context

export const zIndex = {
  // Base content
  auto: 'auto',
  0: 0,

  // Background layers (behind content)
  background: -10,
  negative: -1,

  // Default content
  normal: 1,

  // Dropdowns, select menus, tooltips
  dropdown: 1000,

  // Sticky headers, sticky elements
  sticky: 1020,

  // Fixed navigation (bottom nav, headers)
  fixed: 1030,

  // Modal backdrops (overlays)
  backdrop: 1040,

  // Modals, dialogs, bottom sheets
  modal: 1050,

  // Popovers, toasts, notifications
  popover: 1060,

  // Tooltips
  tooltip: 1070,

  // Loaders, spinners (above everything)
  loader: 1080,

  // Highest priority (emergency alerts, etc.)
  max: 9999,
} as const;

export type ZIndex = typeof zIndex;