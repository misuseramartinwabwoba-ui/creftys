# OwnIt UG – Navigation Patterns

## Purpose

Define the navigation hierarchy, bottom tab bar, and navigation patterns across screens.

## Bottom Navigation (Mobile)

Fixed at bottom, visible on all main screens.

| Tab | Label | Icon | Route | Access |
|-----|-------|------|-------|--------|
| 1 | Home | 🏠 | `/` | Public |
| 2 | Search | 🔍 | `/search` | Public |
| 3 | Saved | ❤️ | `/saved` | Public (guest: local storage) |
| 4 | Profile | 👤 | `/profile` | Public (login/register) |

**Rules:**
- Active tab: accent colour (`#16A34A`), filled icon.
- Inactive: `#94A3B8` (muted), outline icon.
- Bottom navigation does **not** appear on property detail, verification detail, or full‑screen modals.

## Top Navigation (Optional – Contextual)

Used on screens needing additional actions:
- Property detail: sticky header with back button, share, save.
- Search: sticky search bar with filter icon.
- Profile: back button when deep‑linked.

**Rules:**
- Back button always leads to previous screen (history stack).
- No hamburger menus.

## Navigation Hierarchy

```
Home
├── Search (from search bar)
│   └── Search Results
│       └── Property Detail
│           ├── Agent Detail
│           ├── Verification Detail
│           └── Similar Properties
├── Saved (from bottom nav)
│   └── Property Detail
├── Profile (from bottom nav)
│   ├── Login / Register
│   ├── My Listings (agent only)
│   ├── My Leads (agent only)
│   └── Settings
└── Explore Locations
    └── Location Page
        └── Property Detail
```

## Deep Links

- Property: `/property/:id`
- Agent: `/agent/:id`
- Verification: `/verification/:type/:id`
- Search: `/search?q=...&filters=...`

## Sticky Contact Bar (Property Detail)

On scroll, contact buttons (Call, WhatsApp) remain sticky at the bottom. Implementation: `position: sticky; bottom: 0;` with white background and top shadow. Bottom nav disappears on detail page.

## Gesture Navigation

- Swipe back from left edge on detail screens.
- Pull to refresh on search results and saved listings.

## Navigation Rules (from Phase 0‑06)

1. Search is always one tap away (home search bar or search tab).
2. Save before sign‑up (guests can save, login only for sync).
3. No dead ends – every screen has a back button or home link.
4. Trust before contact – ordering enforced.
