# OwnIt UG – Spacing & Grid System

## Purpose

Define the spacing scale (8px grid) and layout grid for responsive, consistent spacing across all screens.

## Spacing Scale (8px Base)

| Token | rem | px | Usage |
|-------|-----|----|-------|
| `spacing-0` | 0 | 0 | No gap |
| `spacing-1` | 0.25rem | 4px | Icon/text gap |
| `spacing-2` | 0.5rem | 8px | Between related elements |
| `spacing-3` | 0.75rem | 12px | Inside cards |
| `spacing-4` | 1rem | 16px | Standard padding |
| `spacing-5` | 1.25rem | 20px | Larger gaps |
| `spacing-6` | 1.5rem | 24px | Section separation |
| `spacing-8` | 2rem | 32px | Container padding |
| `spacing-10` | 2.5rem | 40px | Page margins (desktop) |
| `spacing-touch` | 44px | – | Min touch target |

## Safe Area Insets

| Token | Value | Usage |
|-------|-------|-------|
| `safe-top` | `env(safe-area-inset-top)` | Top padding for notched devices |
| `safe-bottom` | `env(safe-area-inset-bottom)` | Bottom padding for bottom nav |
| `safe-left/right` | `env(safe-area-inset-left/right)` | Side margins |

## Grid System

### Mobile (default) – Single column
- Container max-width: 100%
- Horizontal padding: `spacing-4` (16px)
- Cards: full width, gap `spacing-4`

### Tablet (≥768px) – Two columns
- Max container width: 768px, centered
- Padding: `spacing-6` (24px)
- Grid: `display: grid; grid-template-columns: 1fr 1fr; gap: spacing-4`

### Desktop (≥1024px) – Two or three columns
- Max container width: 1280px
- Grid: `repeat(2, 1fr)` or `repeat(3, 1fr)` for search results

## Layout Examples

**Home Page (Mobile)**
- Hero + Search Bar (padding: spacing-4)
- Popular Searches (margin-bottom: spacing-6)
- Featured Listings (grid, gap: spacing-4)
- Explore Locations
- Why OwnIt
- Bottom Navigation (padding-bottom: safe-bottom)

**Property Detail**
- Hero Image Gallery (height: 300px)
- TrustBadge, Price, Location (margin: spacing-4)
- Description (padding: spacing-4)
- Agent Card (margin: spacing-4)
- Sticky Contact Bar (position: sticky; bottom: 0)

## Spacing Rules

1. Vertical rhythm: multiples of `spacing-4` (16px) between major sections.
2. Card internal spacing: padding `spacing-4`, gap between elements `spacing-2` or `spacing-3`.
3. Form fields: gap between label and input `spacing-2`, between fields `spacing-4`.
4. No unnecessary margins – use `gap` in flex/grid.

## Implementation

- Tailwind: use `p-4`, `gap-4`, `mt-4` etc.
- Custom CSS only for complex layouts.
