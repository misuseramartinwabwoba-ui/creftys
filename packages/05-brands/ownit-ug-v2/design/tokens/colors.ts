// OwnIt UG – Design Tokens: Colors
// Trust-encoded color system

export const colors = {
  // Primary brand – trust, stability
  primary: {
    50: '#EFF1F5',
    100: '#E1E4EA',
    200: '#C5CAD4',
    300: '#A9B0BE',
    400: '#8D96A8',
    500: '#717C92',
    600: '#55627C',
    700: '#394866',
    800: '#1D2E50',
    900: '#0F172A',   // primary default
    950: '#080C17',
  },
  // Accent – action, verification, success
  accent: {
    50: '#E6F7EC',
    100: '#CCEED9',
    200: '#99DEB3',
    300: '#66CD8D',
    400: '#33BD67',
    500: '#16A34A',   // accent default (verified green)
    600: '#13823B',
    700: '#10622C',
    800: '#0C411D',
    900: '#08210F',
  },
  // Gold – premium, trusted
  gold: {
    50: '#FDF8E7',
    100: '#FBF0CF',
    200: '#F7E19F',
    300: '#F3D26F',
    400: '#EFC33F',
    500: '#D4AF37',   // gold default
    600: '#B8952E',
    700: '#9C7A25',
    800: '#80601C',
    900: '#644613',
  },
  // Neutral – background, surface, text
  neutral: {
    0: '#FFFFFF',      // white, background
    50: '#F8FAFC',     // surface
    100: '#F1F5F9',
    200: '#E2E8F0',    // border
    300: '#CBD5E1',
    400: '#94A3B8',    // text muted
    500: '#64748B',
    600: '#475569',    // text secondary
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A',    // text primary
    950: '#020617',
  },
  // Trust status (semantic)
  trust: {
    verified: '#16A34A',   // accent-500
    pending: '#EAB308',    // yellow-500
    expiring: '#F97316',   // orange-500 (warning)
    expired: '#6B7280',    // gray-500
    rejected: '#EF4444',   // red-500
    premium: '#D4AF37',    // gold-500
  },
  // Functional status
  status: {
    success: '#16A34A',
    warning: '#EAB308',
    error: '#EF4444',
    info: '#3B82F6',
  },
} as const;

export type ColorPalette = typeof colors;
export type TrustColor = keyof typeof colors.trust;