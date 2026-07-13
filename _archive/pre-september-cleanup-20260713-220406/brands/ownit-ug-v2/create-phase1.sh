#!/bin/bash
set -e
BASE_DIR="/x/creftys/brands/ownit-ug-v2/docs/phases/phase-1"
mkdir -p "$BASE_DIR"

cat > "$BASE_DIR/01-design-principles.md" << 'PRINCIPLES'
# OwnIt UG – Design Principles

## Document Information

| Field | Value |
|-------|-------|
| Phase | Phase 1 |
| Document | 01 – Design Principles |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Architecture | Mobile First |
| Last Updated | 2026-06-09 |

## Purpose

This document defines the fundamental design principles that guide every screen, component, interaction, and future feature in OwnIt UG.

These principles take precedence over visual preferences, trends, and personal opinions. When design decisions conflict, these principles are the source of truth.

## Product Philosophy

OwnIt UG is not a property listing website. OwnIt UG is a Trust Marketplace.

Therefore every experience must support:

1. Trust
2. Clarity
3. Speed
4. Decision Making
5. Conversion

In that order.

## Core Principle: Trust First → Search Enabled → Social Amplified

Before a user contacts an agent they must feel safe. Before a user feels safe they must understand why. Before a user understands why we must show evidence.

Trust is therefore visible everywhere.

## Principle 1 — Trust Must Be Visible

Users should never have to search for trust signals. Trust indicators must appear on property cards, property details, agent profiles, professional profiles, and agency profiles. Badges must always appear above the fold.

## Principle 2 — Mobile First

OwnIt UG is designed for mobile users first. Desktop is an enhancement.

Design order: 1. Mobile 2. Tablet 3. Desktop.

Target widths: 375px, 390px, 414px, 768px, 1024px, 1440px.

## Principle 3 — Thumb Reachability

Primary actions (Search, Save, Share, WhatsApp, Call) must remain within comfortable thumb reach. Avoid placing primary actions only at the top of long pages.

## Principle 4 — Decision Support

Property decisions involve spouses, family, friends, business partners. Every property must support sharing, saving, comparing, discussion.

## Principle 5 — Verification Before Contact

Order on property pages: 1. Property 2. Verification 3. Agent 4. Contact. Not 1. Property 2. Contact.

## Principle 6 — Progressive Disclosure

Show only what users need first. Reveal complexity gradually.

Property Card: Image, Price, Location, Verification Badge.  
Property Detail: Description, Features, Verification Report, Agent Profile.  
Advanced: Ownership Details, Intelligence Data, Market Data.

## Principle 7 — Consistency Over Creativity

Same card layouts, same badge styles, same button positions, same form behaviour. Consistency builds trust.

## Principle 8 — Fast Perceived Performance

Skeleton loaders, optimistic transitions, lazy loading, progressive images. Avoid blank screens.

## Principle 9 — Accessibility By Default

WCAG AA contrast, keyboard navigation, screen reader labels, visible focus states, touch targets ≥44px.

## Principle 10 — Social Amplification

OwnIt does not replace WhatsApp. Every property supports WhatsApp Share, Native Share, Copy Link.

## Design Personality

OwnIt UG should feel: Trustworthy, Modern, Professional, African, Premium, Clear, Efficient.  
It should never feel: Playful, Flashy, Noisy, Overcrowded, Corporate-bureaucratic.

## Strategic Design Rule

When uncertain between two design options: choose the option that increases trust. Trust beats aesthetics, novelty, complexity.

## Success Metric

A first-time visitor should answer within 10 seconds: 1. Is this property real? 2. Is this professional trustworthy? 3. Can I safely make contact?

## Approval Status

Status: Draft – Foundation for Design Tokens, Component Inventory, UI System, Screen Design, Future Features.
PRINCIPLES

cat > "$BASE_DIR/02-design-tokens.md" << 'TOKENS'
# OwnIt UG – Design Tokens

## Purpose

Design tokens are the atomic values of the design system: colors, spacing, typography, radius, shadows, breakpoints, and z-index. They ensure consistency across all platforms and are the single source of truth.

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
3. **Code (Tailwind, CSS-in-JS) must extend from these tokens.**
4. **Trust tokens take precedence over generic colors for trust signals.**
TOKENS

cat > "$BASE_DIR/03-component-inventory.md" << 'INVENTORY'
# OwnIt UG – Component Inventory

## Purpose

This document lists all UI components required for Phase 3 (Frontend Experience with mock data). Each component is categorised by trust layer and functional group.

Components are built using React + TypeScript + Tailwind CSS, following the design tokens and trust encoding rules.

## Component Categories

### 1. Trust Signal Components

| Component | Description | Variants | Trust Encoding |
|-----------|-------------|----------|----------------|
| `TrustBadge` | Displays verification status | `verified`, `pending`, `expiring`, `expired`, `rejected`, `premium`, `trusted` | Maps verification level + status |
| `TrustScore` | Shows numerical trust score (0‑100) | – | Colour‑gradient, optional label |
| `VerificationDetailLink` | Link to full verification report | – | Always placed below trust badge |
| `TrustIndicator` | Small icon for compact spaces | – | Green check, warning, etc. |

### 2. Core UI Components (Layout & Interaction)

| Component | Description | Variants |
|-----------|-------------|----------|
| `Button` | Primary, secondary, ghost | Size: sm, md, lg; full width |
| `Input` | Text, number, email, tel | With/without icon, error state |
| `SearchBar` | Search input with optional filter button | – |
| `BottomNav` | Fixed bottom navigation (4 tabs) | Active state |
| `Modal` | Dialog overlay | – |
| `Drawer` | Side panel (right or left) | – |
| `Container` | Max‑width wrapper with safe area | – |
| `IconButton` | Touch‑friendly icon button | – |
| `Skeleton` | Loading placeholder | Card, text, image |

### 3. Card Components (Trust Surfaces)

| Component | Description | Key Props |
|-----------|-------------|-----------|
| `PropertyCard` | Property listing summary | image, price, title, location, trustState, agentName, onSave, onCall, onWhatsApp |
| `AgentCard` | Agent/Professional summary | name, role, avatar, trustState, onContact |
| `LocationCard` | Location (district/parish) with property count | name, propertyCount, onClick |

### 4. Navigation & Content Components

| Component | Description |
|-----------|-------------|
| `SearchBar` | Combined with filters |
| `FilterSheet` | Bottom sheet with filters (purpose, price, bedrooms, verified only) |
| `TabBar` | Top tabs (e.g., property details: Photos, Description, Amenities, Verification) |
| `Carousel` (future) | Image gallery for property detail |

### 5. Form & Input Components

| Component | Description |
|-----------|-------------|
| `Input` | Standard text input |
| `PhoneInput` | Phone number with country code (for OTP) |
| `Select` | Dropdown for location, property type |
| `Checkbox` | Verified only toggle |
| `RadioGroup` | Purpose (buy/rent) |
| `RangeSlider` | Price range (future) |

### 6. Feedback & Status

| Component | Description |
|-----------|-------------|
| `Toast` | Temporary notification (success, error, warning) |
| `Alert` | Inline message for errors or warnings |
| `LoadingSpinner` | For inline loading |
| `EmptyState` | No results / no saved properties – with CTA |

## Component Hierarchy (Trust‑Aware)


## Trust Encoding Rules per Component

- Any component displaying a property or person must receive a `trustState` prop and display the appropriate trust signal.
- `Button` – use `primary` variant for trusted actions (WhatsApp, verification request), `secondary` for neutral actions.
- `BottomNav` – no trust encoding, but must be sticky and respect safe area.
- `Modal` / `Drawer` – must not hide trust badges of the underlying entity.

## Component Status (Phase 3)

| Component | Status | Implementation Path |
|-----------|--------|---------------------|
| `Button` | ✅ Spec ready | `apps/ownit-web/src/components/ui/Button.tsx` |
| `TrustBadge` | ✅ Spec ready | With `TrustState` interface |
| `PropertyCard` | ✅ Spec ready | Includes trust badge, save, call, WhatsApp |
| `AgentCard` | ✅ Spec ready | |
| `SearchBar` | ✅ Spec ready | |
| `BottomNav` | ✅ Spec ready | |
| `FilterSheet` | ✅ Spec ready | |
| `Skeleton` | ✅ Spec ready | |
| `Modal`, `Drawer` | ❌ Pending | After core components |
| `Input`, `PhoneInput` | ❌ Pending | |
INVENTORY
