# OwnIt UG – Iconography

## Purpose

Define the icon set, style, sizing, and usage rules. Icons should be clear, touch‑friendly, and support trust signals.

## Icon Library

**Primary:** `lucide-react` (open source, stroke‑based).  
**Fallback:** Emoji or UTF‑8 symbols for basic trust signals (✓, ★, ⏳, ⚠️, ✗).

## Icon Set (MVP)

| Icon | Name | Usage |
|------|------|-------|
| 🔍 | `Search` | Search bar, search tab |
| 🏠 | `Home` | Home tab |
| ❤️ | `Heart` | Save property (outline) / saved (filled) |
| 👤 | `User` | Profile tab |
| 📞 | `Phone` | Call button |
| 💬 | `MessageCircle` | WhatsApp button |
| ↻ | `Share2` | Share button |
| 🗺️ | `MapPin` | Location indicator |
| ✓ | `Check` | Verified badge |
| ⏳ | `Clock` | Pending verification |
| ⚠️ | `AlertTriangle` | Warning (expiring, error) |
| ✗ | `X` | Close, reject, error |
| ★ | `Star` | Trusted / premium badge |
| 🏢 | `Building` | Agency icon |

## Icon Sizes

| Size | Pixel | Usage |
|------|-------|-------|
| `xs` | 12px | Badges (inline) |
| `sm` | 16px | Inline with text |
| `md` | 20px | Standard icons (bottom nav, action buttons) |
| `lg` | 24px | Hero sections, modals |

## Touch Targets for Icon Buttons

- Icon‑only buttons: minimum touch area 44×44px – use `IconButton` wrapper.
- Text + icon buttons: padding provides touch area.

## Trust Icons (Specific)

| Signal | Icon | Colour |
|--------|------|--------|
| Verified | ✓ (check) | `#16A34A` |
| Pending | ⏳ (hourglass) | `#EAB308` |
| Expiring | ⚠️ (alert triangle) | `#F97316` |
| Expired | ✗ (cross) | `#6B7280` |
| Rejected | ✗ (cross) | `#EF4444` |
| Premium | ★ (star) | `#D4AF37` |

## Implementation

- React: `import { Search, Home, Heart, User, Phone, MessageCircle, Share2, MapPin, Check, Clock, AlertTriangle, X, Star } from 'lucide-react'`
- Tailwind: colour with `text-accent`, `text-trust-verified`, etc.
- Accessibility: all icon buttons must have `aria-label`.

## Do Not Use

- Custom icon fonts (inconsistent rendering, accessibility issues).
- Complex, detailed icons (don’t scale well on mobile).
- Colour alone to convey meaning – always pair with text or label.
