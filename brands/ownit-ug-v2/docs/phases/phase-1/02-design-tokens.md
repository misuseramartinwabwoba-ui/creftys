# OwnIt UG – Design Tokens

## Purpose

Design tokens are the atomic values of the design system: colors, spacing, typography, radius, shadows, breakpoints, and z‑index. They ensure consistency across all platforms and are the single source of truth.

All UI components, screens, and future features must use these tokens – no hardcoded values.

## Color Tokens

### Primary (Trust & Stability)

| Token | Value | Usage |
|-------|-------|-------|
| `color-primary-900` | `#0F172A` | Primary text, dark backgrounds |
| `color-primary-800` | `#1D2E50` | Hover states, secondary surfaces |
| `color-primary-50` | `#EFF1F5` | Light backgrounds |

### Accent (Action & Verification)

| Token | Value | Usage |
|-------|-------|-------|
| `color-accent-500` | `#16A34A` | Verified badges, primary CTA |
| `color-accent-600` | `#13823B` | Hover states |
| `color-accent-50` | `#E6F7EC` | Success backgrounds |

### Gold (Premium & Trusted)

| Token | Value | Usage |
|-------|-------|-------|
| `color-gold-500` | `#D4AF37` | Premium/Trusted badges |

### Neutral (Backgrounds, Borders, Text)

| Token | Value | Usage |
|-------|-------|-------|
| `color-neutral-0` | `#FFFFFF` | Page background |
| `color-neutral-50` | `#F8FAFC` | Surface (cards, modals) |
| `color-neutral-200` | `#E2E8F0` | Borders |
| `color-neutral-400` | `#94A3B8` | Muted text |
| `color-neutral-600` | `#475569` | Secondary text |
| `color-neutral-900` | `#0F172A` | Primary text |

### Trust Status (Semantic)

| Token | Value | Meaning |
|-------|-------|---------|
| `color-trust-verified` | `#16A34A` | Verified listing/agent |
| `color-trust-pending` | `#EAB308` | Verification pending |
| `color-trust-expiring` | `#F97316` | Expiring soon |
| `color-trust-expired` | `#6B7280` | Expired |
| `color-trust-rejected` | `#EF4444` | Rejected / fraud |
| `color-trust-premium` | `#D4AF37` | Premium trust level |

## Spacing Tokens (8px base grid)

| Token | Value | Use Case |
|-------|-------|----------|
| `spacing-0` | `0px` | No gap |
| `spacing-1` | `4px` | Tight icon‑text gap |
| `spacing-2` | `8px` | Between related elements |
| `spacing-3` | `12px` | Inside cards, between sections |
| `spacing-4` | `16px` | Standard padding |
| `spacing-5` | `20px` | Larger gaps |
| `spacing-6` | `24px` | Section separation |
| `spacing-8` | `32px` | Container padding |
| `spacing-10` | `40px` | Page margins |
| `spacing-touch` | `44px` | Minimum touch target |

## Typography Tokens

| Token | Font Size | Line Height | Weight | Usage |
|-------|-----------|-------------|--------|-------|
| `text-xs` | 12px | 16px | 400 | Badges, legal text |
| `text-sm` | 14px | 20px | 400 | Secondary info |
| `text-base` | 16px | 24px | 400 | Body text |
| `text-lg` | 18px | 28px | 500 | Card titles, descriptions |
| `text-xl` | 20px | 28px | 600 | Section headings |
| `text-2xl` | 24px | 32px | 600 | Page titles |
| `text-3xl` | 28px | 36px | 700 | Hero headlines |

**Font family:** `Inter`, system-ui, sans-serif.

## Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `radius-sm` | 4px | Badges, tags |
| `radius-md` | 8px | Buttons, inputs |
| `radius-lg` | 12px | Cards, modals |
| `radius-xl` | 16px | Large containers |
| `radius-full` | 9999px | Pills, avatars |

## Shadow Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `shadow-sm` | `0 1px 2px 0 rgba(0,0,0,0.05)` | Cards (default) |
| `shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1)` | Hover states |
| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `shadow-inner` | `inset 0 2px 4px 0 rgba(0,0,0,0.06)` | Pressed states |
| `shadow-glow` | `0 0 0 2px rgba(212,175,55,0.5)` | Premium badge glow |
| `shadow-success` | `0 0 0 2px rgba(22,163,74,0.4)` | Verified badge glow |

## Breakpoint Tokens (Mobile‑First)

| Token | Min Width | Target |
|-------|-----------|--------|
| `breakpoint-sm` | 640px | Tablet portrait |
| `breakpoint-md` | 768px | Tablet landscape |
| `breakpoint-lg` | 1024px | Desktop |
| `breakpoint-xl` | 1280px | Large desktop |
| `breakpoint-2xl` | 1536px | Extra large |

## Z‑Index Tokens

| Token | Value | Layer |
|-------|-------|-------|
| `z-negative` | -1 | Behind content |
| `z-normal` | 1 | Default content |
| `z-dropdown` | 1000 | Dropdowns, selects |
| `z-sticky` | 1020 | Sticky headers |
| `z-fixed` | 1030 | Bottom navigation |
| `z-backdrop` | 1040 | Modal backdrops |
| `z-modal` | 1050 | Modals, bottom sheets |
| `z-tooltip` | 1070 | Tooltips |
| `z-loader` | 1080 | Loading overlays |
| `z-max` | 9999 | Emergency overlays |

## Usage Rules

1. **No hardcoded values** – always reference tokens.
2. **Design tools must mirror these tokens.**
3. **Code (Tailwind, CSS‑in‑JS) must extend from these tokens.**
4. **Trust tokens take precedence over generic colors for trust signals.**
