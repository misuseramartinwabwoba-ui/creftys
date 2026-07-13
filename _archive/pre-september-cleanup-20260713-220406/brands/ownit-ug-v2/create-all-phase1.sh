#!/bin/bash
set -e
BASE="/x/creftys/brands/ownit-ug-v2/docs/phases/phase-1"
mkdir -p "$BASE"

# 01-design-principles.md
printf '%s\n' \
'# OwnIt UG – Design Principles' \
'' \
'## Document Information' \
'' \
'| Field | Value |' \
'|-------|-------|' \
'| Phase | Phase 1 |' \
'| Document | 01 – Design Principles |' \
'| Status | Draft |' \
'| Version | 1.0 |' \
'| Owner | OwnIt UG |' \
'| Architecture | Mobile First |' \
'| Last Updated | 2026-06-09 |' \
'' \
'## Purpose' \
'' \
'This document defines the fundamental design principles that guide every screen, component, interaction, and future feature in OwnIt UG.' \
'' \
'These principles take precedence over visual preferences, trends, and personal opinions. When design decisions conflict, these principles are the source of truth.' \
'' \
'## Product Philosophy' \
'' \
'OwnIt UG is not a property listing website. OwnIt UG is a Trust Marketplace.' \
'' \
'Therefore every experience must support:' \
'' \
'1. Trust' \
'2. Clarity' \
'3. Speed' \
'4. Decision Making' \
'5. Conversion' \
'' \
'In that order.' \
'' \
'## Core Principle: Trust First → Search Enabled → Social Amplified' \
'' \
'Before a user contacts an agent they must feel safe. Before a user feels safe they must understand why. Before a user understands why we must show evidence.' \
'' \
'Trust is therefore visible everywhere.' \
'' \
'## Principle 1 — Trust Must Be Visible' \
'' \
'Users should never have to search for trust signals. Trust indicators must appear on property cards, property details, agent profiles, professional profiles, and agency profiles. Badges must always appear above the fold.' \
'' \
'## Principle 2 — Mobile First' \
'' \
'OwnIt UG is designed for mobile users first. Desktop is an enhancement.' \
'' \
'Design order: 1. Mobile 2. Tablet 3. Desktop.' \
'' \
'Target widths: 375px, 390px, 414px, 768px, 1024px, 1440px.' \
'' \
'## Principle 3 — Thumb Reachability' \
'' \
'Primary actions (Search, Save, Share, WhatsApp, Call) must remain within comfortable thumb reach. Avoid placing primary actions only at the top of long pages.' \
'' \
'## Principle 4 — Decision Support' \
'' \
'Property decisions involve spouses, family, friends, business partners. Every property must support sharing, saving, comparing, discussion.' \
'' \
'## Principle 5 — Verification Before Contact' \
'' \
'Order on property pages: 1. Property 2. Verification 3. Agent 4. Contact. Not 1. Property 2. Contact.' \
'' \
'## Principle 6 — Progressive Disclosure' \
'' \
'Show only what users need first. Reveal complexity gradually.' \
'' \
'Property Card: Image, Price, Location, Verification Badge.' \
'Property Detail: Description, Features, Verification Report, Agent Profile.' \
'Advanced: Ownership Details, Intelligence Data, Market Data.' \
'' \
'## Principle 7 — Consistency Over Creativity' \
'' \
'Same card layouts, same badge styles, same button positions, same form behaviour. Consistency builds trust.' \
'' \
'## Principle 8 — Fast Perceived Performance' \
'' \
'Skeleton loaders, optimistic transitions, lazy loading, progressive images. Avoid blank screens.' \
'' \
'## Principle 9 — Accessibility By Default' \
'' \
'WCAG AA contrast, keyboard navigation, screen reader labels, visible focus states, touch targets ≥44px.' \
'' \
'## Principle 10 — Social Amplification' \
'' \
'OwnIt does not replace WhatsApp. Every property supports WhatsApp Share, Native Share, Copy Link.' \
'' \
'## Design Personality' \
'' \
'OwnIt UG should feel: Trustworthy, Modern, Professional, African, Premium, Clear, Efficient.' \
'It should never feel: Playful, Flashy, Noisy, Overcrowded, Corporate-bureaucratic.' \
'' \
'## Strategic Design Rule' \
'' \
'When uncertain between two design options: choose the option that increases trust. Trust beats aesthetics, novelty, complexity.' \
'' \
'## Success Metric' \
'' \
'A first-time visitor should answer within 10 seconds: 1. Is this property real? 2. Is this professional trustworthy? 3. Can I safely make contact?' \
'' \
'## Approval Status' \
'' \
'Status: Draft – Foundation for Design Tokens, Component Inventory, UI System, Screen Design, Future Features.' \
> "$BASE/01-design-principles.md"

# 02-design-tokens.md
printf '%s\n' \
'# OwnIt UG – Design Tokens' \
'' \
'## Purpose' \
'' \
'Design tokens are the atomic values of the design system: colors, spacing, typography, radius, shadows, breakpoints, and z‑index. They ensure consistency across all platforms and are the single source of truth.' \
'' \
'All UI components, screens, and future features must use these tokens – no hardcoded values.' \
'' \
'## Color Tokens' \
'' \
'### Primary (Trust & Stability)' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `color-primary-900` | `#0F172A` | Primary text, dark backgrounds |' \
'| `color-primary-800` | `#1D2E50` | Hover states, secondary surfaces |' \
'| `color-primary-50` | `#EFF1F5` | Light backgrounds |' \
'' \
'### Accent (Action & Verification)' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `color-accent-500` | `#16A34A` | Verified badges, primary CTA |' \
'| `color-accent-600` | `#13823B` | Hover states |' \
'| `color-accent-50` | `#E6F7EC` | Success backgrounds |' \
'' \
'### Gold (Premium & Trusted)' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `color-gold-500` | `#D4AF37` | Premium/Trusted badges |' \
'' \
'### Neutral (Backgrounds, Borders, Text)' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `color-neutral-0` | `#FFFFFF` | Page background |' \
'| `color-neutral-50` | `#F8FAFC` | Surface (cards, modals) |' \
'| `color-neutral-200` | `#E2E8F0` | Borders |' \
'| `color-neutral-400` | `#94A3B8` | Muted text |' \
'| `color-neutral-600` | `#475569` | Secondary text |' \
'| `color-neutral-900` | `#0F172A` | Primary text |' \
'' \
'### Trust Status (Semantic)' \
'' \
'| Token | Value | Meaning |' \
'|-------|-------|---------|' \
'| `color-trust-verified` | `#16A34A` | Verified listing/agent |' \
'| `color-trust-pending` | `#EAB308` | Verification pending |' \
'| `color-trust-expiring` | `#F97316` | Expiring soon |' \
'| `color-trust-expired` | `#6B7280` | Expired |' \
'| `color-trust-rejected` | `#EF4444` | Rejected / fraud |' \
'| `color-trust-premium` | `#D4AF37` | Premium trust level |' \
'' \
'## Spacing Tokens (8px base grid)' \
'' \
'| Token | Value | Use Case |' \
'|-------|-------|----------|' \
'| `spacing-0` | `0px` | No gap |' \
'| `spacing-1` | `4px` | Tight icon‑text gap |' \
'| `spacing-2` | `8px` | Between related elements |' \
'| `spacing-3` | `12px` | Inside cards, between sections |' \
'| `spacing-4` | `16px` | Standard padding |' \
'| `spacing-5` | `20px` | Larger gaps |' \
'| `spacing-6` | `24px` | Section separation |' \
'| `spacing-8` | `32px` | Container padding |' \
'| `spacing-10` | `40px` | Page margins |' \
'| `spacing-touch` | `44px` | Minimum touch target |' \
'' \
'## Typography Tokens' \
'' \
'| Token | Font Size | Line Height | Weight | Usage |' \
'|-------|-----------|-------------|--------|-------|' \
'| `text-xs` | 12px | 16px | 400 | Badges, legal text |' \
'| `text-sm` | 14px | 20px | 400 | Secondary info |' \
'| `text-base` | 16px | 24px | 400 | Body text |' \
'| `text-lg` | 18px | 28px | 500 | Card titles, descriptions |' \
'| `text-xl` | 20px | 28px | 600 | Section headings |' \
'| `text-2xl` | 24px | 32px | 600 | Page titles |' \
'| `text-3xl` | 28px | 36px | 700 | Hero headlines |' \
'' \
'**Font family:** `Inter`, system-ui, sans-serif.' \
'' \
'## Radius Tokens' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `radius-sm` | 4px | Badges, tags |' \
'| `radius-md` | 8px | Buttons, inputs |' \
'| `radius-lg` | 12px | Cards, modals |' \
'| `radius-xl` | 16px | Large containers |' \
'| `radius-full` | 9999px | Pills, avatars |' \
'' \
'## Shadow Tokens' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `shadow-sm` | `0 1px 2px 0 rgba(0,0,0,0.05)` | Cards (default) |' \
'| `shadow-md` | `0 4px 6px -1px rgba(0,0,0,0.1)` | Hover states |' \
'| `shadow-lg` | `0 10px 15px -3px rgba(0,0,0,0.1)` | Modals, dropdowns |' \
'| `shadow-inner` | `inset 0 2px 4px 0 rgba(0,0,0,0.06)` | Pressed states |' \
'| `shadow-glow` | `0 0 0 2px rgba(212,175,55,0.5)` | Premium badge glow |' \
'| `shadow-success` | `0 0 0 2px rgba(22,163,74,0.4)` | Verified badge glow |' \
'' \
'## Breakpoint Tokens (Mobile‑First)' \
'' \
'| Token | Min Width | Target |' \
'|-------|-----------|--------|' \
'| `breakpoint-sm` | 640px | Tablet portrait |' \
'| `breakpoint-md` | 768px | Tablet landscape |' \
'| `breakpoint-lg` | 1024px | Desktop |' \
'| `breakpoint-xl` | 1280px | Large desktop |' \
'| `breakpoint-2xl` | 1536px | Extra large |' \
'' \
'## Z‑Index Tokens' \
'' \
'| Token | Value | Layer |' \
'|-------|-------|-------|' \
'| `z-negative` | -1 | Behind content |' \
'| `z-normal` | 1 | Default content |' \
'| `z-dropdown` | 1000 | Dropdowns, selects |' \
'| `z-sticky` | 1020 | Sticky headers |' \
'| `z-fixed` | 1030 | Bottom navigation |' \
'| `z-backdrop` | 1040 | Modal backdrops |' \
'| `z-modal` | 1050 | Modals, bottom sheets |' \
'| `z-tooltip` | 1070 | Tooltips |' \
'| `z-loader` | 1080 | Loading overlays |' \
'| `z-max` | 9999 | Emergency overlays |' \
'' \
'## Usage Rules' \
'' \
'1. **No hardcoded values** – always reference tokens.' \
'2. **Design tools must mirror these tokens.**' \
'3. **Code (Tailwind, CSS‑in‑JS) must extend from these tokens.**' \
'4. **Trust tokens take precedence over generic colors for trust signals.**' \
> "$BASE/02-design-tokens.md"

# 03-component-inventory.md
printf '%s\n' \
'# OwnIt UG – Component Inventory' \
'' \
'## Purpose' \
'' \
'This document lists all UI components required for Phase 3 (Frontend Experience with mock data). Each component is categorised by trust layer and functional group.' \
'' \
'Components are built using React + TypeScript + Tailwind CSS, following the design tokens and trust encoding rules.' \
'' \
'## Component Categories' \
'' \
'### 1. Trust Signal Components' \
'' \
'| Component | Description | Variants | Trust Encoding |' \
'|-----------|-------------|----------|----------------|' \
'| `TrustBadge` | Displays verification status | `verified`, `pending`, `expiring`, `expired`, `rejected`, `premium`, `trusted` | Maps verification level + status |' \
'| `TrustScore` | Shows numerical trust score (0‑100) | – | Colour‑gradient, optional label |' \
'| `VerificationDetailLink` | Link to full verification report | – | Always placed below trust badge |' \
'| `TrustIndicator` | Small icon for compact spaces | – | Green check, warning, etc. |' \
'' \
'### 2. Core UI Components (Layout & Interaction)' \
'' \
'| Component | Description | Variants |' \
'|-----------|-------------|----------|' \
'| `Button` | Primary, secondary, ghost | Size: sm, md, lg; full width |' \
'| `Input` | Text, number, email, tel | With/without icon, error state |' \
'| `SearchBar` | Search input with optional filter button | – |' \
'| `BottomNav` | Fixed bottom navigation (4 tabs) | Active state |' \
'| `Modal` | Dialog overlay | – |' \
'| `Drawer` | Side panel (right or left) | – |' \
'| `Container` | Max‑width wrapper with safe area | – |' \
'| `IconButton` | Touch‑friendly icon button | – |' \
'| `Skeleton` | Loading placeholder | Card, text, image |' \
'' \
'### 3. Card Components (Trust Surfaces)' \
'' \
'| Component | Description | Key Props |' \
'|-----------|-------------|-----------|' \
'| `PropertyCard` | Property listing summary | image, price, title, location, trustState, agentName, onSave, onCall, onWhatsApp |' \
'| `AgentCard` | Agent/Professional summary | name, role, avatar, trustState, onContact |' \
'| `LocationCard` | Location (district/parish) with property count | name, propertyCount, onClick |' \
'' \
'### 4. Navigation & Content Components' \
'' \
'| Component | Description |' \
'|-----------|-------------|' \
'| `SearchBar` | Combined with filters |' \
'| `FilterSheet` | Bottom sheet with filters (purpose, price, bedrooms, verified only) |' \
'| `TabBar` | Top tabs (e.g., property details: Photos, Description, Amenities, Verification) |' \
'| `Carousel` (future) | Image gallery for property detail |' \
'' \
'### 5. Form & Input Components' \
'' \
'| Component | Description |' \
'|-----------|-------------|' \
'| `Input` | Standard text input |' \
'| `PhoneInput` | Phone number with country code (for OTP) |' \
'| `Select` | Dropdown for location, property type |' \
'| `Checkbox` | Verified only toggle |' \
'| `RadioGroup` | Purpose (buy/rent) |' \
'| `RangeSlider` | Price range (future) |' \
'' \
'### 6. Feedback & Status' \
'' \
'| Component | Description |' \
'|-----------|-------------|' \
'| `Toast` | Temporary notification (success, error, warning) |' \
'| `Alert` | Inline message for errors or warnings |' \
'| `LoadingSpinner` | For inline loading |' \
'| `EmptyState` | No results / no saved properties – with CTA |' \
'' \
'## Component Hierarchy (Trust‑Aware)' \
'' \
'```' \
'TrustSurface (Page)' \
'├── TrustHeader (sticky)' \
'│   ├── TrustBadge (if entity-level)' \
'│   └── VerificationDetailLink' \
'├── MainContent' \
'│   ├── PropertyCard (each has TrustBadge)' \
'│   └── AgentCard (each has TrustBadge)' \
'└── BottomNav (fixed)' \
'```' \
'' \
'## Trust Encoding Rules per Component' \
'' \
'- Any component displaying a property or person must receive a `trustState` prop and display the appropriate trust signal.' \
'- `Button` – use `primary` variant for trusted actions (WhatsApp, verification request), `secondary` for neutral actions.' \
'- `BottomNav` – no trust encoding, but must be sticky and respect safe area.' \
'- `Modal` / `Drawer` – must not hide trust badges of the underlying entity.' \
'' \
'## Component Status (Phase 3)' \
'' \
'| Component | Status | Implementation Path |' \
'|-----------|--------|---------------------|' \
'| `Button` | ✅ Spec ready | `apps/ownit-web/src/components/ui/Button.tsx` |' \
'| `TrustBadge` | ✅ Spec ready | With `TrustState` interface |' \
'| `PropertyCard` | ✅ Spec ready | Includes trust badge, save, call, WhatsApp |' \
'| `AgentCard` | ✅ Spec ready | |' \
'| `SearchBar` | ✅ Spec ready | |' \
'| `BottomNav` | ✅ Spec ready | |' \
'| `FilterSheet` | ✅ Spec ready | |' \
'| `Skeleton` | ✅ Spec ready | |' \
'| `Modal`, `Drawer` | ❌ Pending | After core components |' \
'| `Input`, `PhoneInput` | ❌ Pending | |' \
> "$BASE/03-component-inventory.md"

# 04-color-system.md
printf '%s\n' \
'# OwnIt UG – Color System' \
'' \
'## Purpose' \
'' \
'Define the complete color palette, semantic meanings, contrast requirements, and usage rules. The color system is the most visible expression of trust.' \
'' \
'## Primary Palette (Trust & Stability)' \
'' \
'| Name | Hex | Usage | Contrast on White |' \
'|------|-----|-------|-------------------|' \
'| Primary 900 | `#0F172A` | Primary text, dark backgrounds | 12.6:1 (pass) |' \
'| Primary 800 | `#1D2E50` | Secondary text, hover | 9.8:1 (pass) |' \
'| Primary 100 | `#E1E4EA` | Borders, light surfaces | decorative |' \
'| Primary 50 | `#EFF1F5` | Background tint | – |' \
'' \
'## Accent Palette (Action & Verification)' \
'' \
'| Name | Hex | Usage | Contrast on White |' \
'|------|-----|-------|-------------------|' \
'| Accent 500 | `#16A34A` | Verified badge, primary CTA | 4.5:1 (pass) |' \
'| Accent 600 | `#13823B` | Hover states | 5.1:1 (pass) |' \
'| Accent 100 | `#CCEED9` | Success backgrounds | decorative |' \
'' \
'## Gold Palette (Premium & Trusted)' \
'' \
'| Name | Hex | Usage | Contrast on White |' \
'|------|-----|-------|-------------------|' \
'| Gold 500 | `#D4AF37` | Premium/Trusted badge | 2.4:1 (fail – must use dark text or outline) |' \
'' \
'**Rule:** Gold badges must have dark text (`#0F172A`) or a dark outline.' \
'' \
'## Neutral Palette' \
'' \
'| Name | Hex | Usage | Contrast on White |' \
'|------|-----|-------|-------------------|' \
'| Neutral 0 | `#FFFFFF` | Background | – |' \
'| Neutral 50 | `#F8FAFC` | Surface (cards, modals) | 1.1:1 (decorative) |' \
'| Neutral 200 | `#E2E8F0` | Borders | decorative |' \
'| Neutral 400 | `#94A3B8` | Muted text | 2.8:1 (fail – do not use for body) |' \
'| Neutral 600 | `#475569` | Secondary text | 6.1:1 (pass) |' \
'| Neutral 900 | `#0F172A` | Primary text | 12.6:1 (pass) |' \
'' \
'## Trust Status Colors' \
'' \
'| Status | Hex | Usage | Contrast Fix |' \
'|--------|-----|-------|--------------|' \
'| Verified | `#16A34A` | Badge, icon | white text (4.5:1) |' \
'| Pending | `#EAB308` | Badge, warning | dark text (`#0F172A`) |' \
'| Expiring | `#F97316` | Warning badge | dark text |' \
'| Expired | `#6B7280` | Grey badge | white text (4.1:1) |' \
'| Rejected | `#EF4444` | Error badge | white text (4.0:1) |' \
'| Premium | `#D4AF37` | Gold badge | dark text + outline |' \
'' \
'## Background & Surface Combinations' \
'' \
'| Surface | Background | Text | Border |' \
'|---------|------------|------|--------|' \
'| Page | `#FFFFFF` | `#0F172A` | – |' \
'| Card | `#FFFFFF` | `#0F172A` | `#E2E8F0` |' \
'| Modal | `#FFFFFF` | `#0F172A` | `#E2E8F0` |' \
'| Bottom Nav | `#FFFFFF` | `#475569` / `#16A34A` (active) | `#E2E8F0` top |' \
'| Surface (alt) | `#F8FAFC` | `#0F172A` | `#E2E8F0` |' \
'| Verification Detail | `#F8FAFC` | `#0F172A` | `#E2E8F0` |' \
'' \
'## Accessibility (WCAG AA)' \
'' \
'- Normal text (≥16px): contrast ≥4.5:1 – passes for primary/secondary text.' \
'- Large text (≥18px bold): contrast ≥3:1 – passes.' \
'- UI components: contrast ≥3:1 against adjacent background.' \
'- Trust badges on white: green passes, gold/pending must use dark text.' \
'' \
'## Do Not Use' \
'' \
'- `#94A3B8` (Neutral 400) for body text.' \
'- Colour alone to convey status – always pair with icon or label.' \
'- Gold without dark outline on white background.' \
'' \
'## Implementation' \
'' \
'- Tailwind config extends these colors.' \
'- CSS variables optional for theming.' \
'- Figma color styles must match hex values exactly.' \
> "$BASE/04-color-system.md"

# 05-typography-system.md
printf '%s\n' \
'# OwnIt UG – Typography System' \
'' \
'## Purpose' \
'' \
'Define the type scale, font family, line heights, weights, and usage rules. Typography must be highly legible on mobile devices and express trust through clarity.' \
'' \
'## Font Family' \
'' \
'| Role | Font Stack |' \
'|------|------------|' \
'| Primary | `Inter`, `system-ui`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, `sans-serif` |' \
'| Mono (code, numbers) | `SF Mono`, `Monaco`, `Inconsolata`, `Fira Code`, `monospace` |' \
'' \
'## Type Scale (Mobile‑First)' \
'' \
'| Style | Font Size | Line Height | Weight | Usage |' \
'|-------|-----------|-------------|--------|-------|' \
'| Display (H1) | 28px | 36px | 700 | Hero headlines, page titles |' \
'| Heading 1 (H2) | 24px | 32px | 600 | Section titles |' \
'| Heading 2 (H3) | 20px | 28px | 600 | Card titles |' \
'| Heading 3 (H4) | 18px | 26px | 500 | Subcard titles |' \
'| Body Large | 18px | 28px | 400 | Long descriptions |' \
'| Body | 16px | 24px | 400 | Standard text |' \
'| Small | 14px | 20px | 400 | Secondary info, metadata |' \
'| Fine Print | 12px | 16px | 400 | Footer, disclaimers, badges |' \
'| Button Label | 16px | 24px | 500 | Buttons |' \
'| Badge Label | 12px | 16px | 600 | Uppercase recommended |' \
'' \
'## Font Weights' \
'' \
'| Weight | Token | Usage |' \
'|--------|-------|-------|' \
'| 400 | normal | Body, descriptions |' \
'| 500 | medium | Subheadings, button labels |' \
'| 600 | semibold | Card titles, section headings |' \
'| 700 | bold | Hero, trust badge numbers |' \
'' \
'## Line Length (Measure)' \
'' \
'- Mobile: 60–75 characters per line.' \
'- Desktop: 75–90 characters per line.' \
'' \
'## Letter Spacing' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `tight` | `-0.02em` | Headings (H1, H2) |' \
'| `normal` | `0` | Body text |' \
'| `wide` | `0.05em` | Badges, uppercase labels |' \
'' \
'## Responsive Typography' \
'' \
'Use Tailwind responsive prefixes:' \
'```html' \
'<h1 class="text-2xl md:text-3xl lg:text-4xl">Headline</h1>' \
'```' \
'' \
'## Accessibility' \
'' \
'- Minimum font size: 12px (fine print only).' \
'- Line height: ≥1.4 for body, ≥1.2 for headings.' \
'- Contrast: body text `#0F172A` on `#FFFFFF` passes AAA.' \
'' \
'## Implementation' \
'' \
'- Tailwind: extend `fontFamily`, `fontSize` with custom line heights.' \
'- Use `rem` (1rem = 16px) for scalability.' \
'- Figma text styles must match exact sizes and line heights.' \
'' \
'## Do Not Use' \
'' \
'- Underline for emphasis (reserved for links).' \
'- All caps for long text.' \
'- Font sizes below 12px.' \
'- More than 2 typefaces (only Inter + mono).' \
> "$BASE/05-typography-system.md"

# 06-spacing-grid-system.md
printf '%s\n' \
'# OwnIt UG – Spacing & Grid System' \
'' \
'## Purpose' \
'' \
'Define the spacing scale (8px grid) and layout grid for responsive, consistent spacing across all screens.' \
'' \
'## Spacing Scale (8px Base)' \
'' \
'| Token | rem | px | Usage |' \
'|-------|-----|----|-------|' \
'| `spacing-0` | 0 | 0 | No gap |' \
'| `spacing-1` | 0.25rem | 4px | Icon/text gap |' \
'| `spacing-2` | 0.5rem | 8px | Between related elements |' \
'| `spacing-3` | 0.75rem | 12px | Inside cards |' \
'| `spacing-4` | 1rem | 16px | Standard padding |' \
'| `spacing-5` | 1.25rem | 20px | Larger gaps |' \
'| `spacing-6` | 1.5rem | 24px | Section separation |' \
'| `spacing-8` | 2rem | 32px | Container padding |' \
'| `spacing-10` | 2.5rem | 40px | Page margins (desktop) |' \
'| `spacing-touch` | 44px | – | Min touch target |' \
'' \
'## Safe Area Insets' \
'' \
'| Token | Value | Usage |' \
'|-------|-------|-------|' \
'| `safe-top` | `env(safe-area-inset-top)` | Top padding for notched devices |' \
'| `safe-bottom` | `env(safe-area-inset-bottom)` | Bottom padding for bottom nav |' \
'| `safe-left/right` | `env(safe-area-inset-left/right)` | Side margins |' \
'' \
'## Grid System' \
'' \
'### Mobile (default) – Single column' \
'- Container max-width: 100%' \
'- Horizontal padding: `spacing-4` (16px)' \
'- Cards: full width, gap `spacing-4`' \
'' \
'### Tablet (≥768px) – Two columns' \
'- Max container width: 768px, centered' \
'- Padding: `spacing-6` (24px)' \
'- Grid: `display: grid; grid-template-columns: 1fr 1fr; gap: spacing-4`' \
'' \
'### Desktop (≥1024px) – Two or three columns' \
'- Max container width: 1280px' \
'- Grid: `repeat(2, 1fr)` or `repeat(3, 1fr)` for search results' \
'' \
'## Layout Examples' \
'' \
'**Home Page (Mobile)**' \
'- Hero + Search Bar (padding: spacing-4)' \
'- Popular Searches (margin-bottom: spacing-6)' \
'- Featured Listings (grid, gap: spacing-4)' \
'- Explore Locations' \
'- Why OwnIt' \
'- Bottom Navigation (padding-bottom: safe-bottom)' \
'' \
'**Property Detail**' \
'- Hero Image Gallery (height: 300px)' \
'- TrustBadge, Price, Location (margin: spacing-4)' \
'- Description (padding: spacing-4)' \
'- Agent Card (margin: spacing-4)' \
'- Sticky Contact Bar (position: sticky; bottom: 0)' \
'' \
'## Spacing Rules' \
'' \
'1. Vertical rhythm: multiples of `spacing-4` (16px) between major sections.' \
'2. Card internal spacing: padding `spacing-4`, gap between elements `spacing-2` or `spacing-3`.' \
'3. Form fields: gap between label and input `spacing-2`, between fields `spacing-4`.' \
'4. No unnecessary margins – use `gap` in flex/grid.' \
'' \
'## Implementation' \
'' \
'- Tailwind: use `p-4`, `gap-4`, `mt-4` etc.' \
'- Custom CSS only for complex layouts.' \
> "$BASE/06-spacing-grid-system.md"

# 07-iconography.md
printf '%s\n' \
'# OwnIt UG – Iconography' \
'' \
'## Purpose' \
'' \
'Define the icon set, style, sizing, and usage rules. Icons should be clear, touch‑friendly, and support trust signals.' \
'' \
'## Icon Library' \
'' \
'**Primary:** `lucide-react` (open source, stroke‑based).' \
'**Fallback:** Emoji or UTF‑8 symbols for basic trust signals (✓, ★, ⏳, ⚠️, ✗).' \
'' \
'## Icon Set (MVP)' \
'' \
'| Icon | Name | Usage |' \
'|------|------|-------|' \
'| 🔍 | `Search` | Search bar, search tab |' \
'| 🏠 | `Home` | Home tab |' \
'| ❤️ | `Heart` | Save property (outline) / saved (filled) |' \
'| 👤 | `User` | Profile tab |' \
'| 📞 | `Phone` | Call button |' \
'| 💬 | `MessageCircle` | WhatsApp button |' \
'| ↻ | `Share2` | Share button |' \
'| 🗺️ | `MapPin` | Location indicator |' \
'| ✓ | `Check` | Verified badge |' \
'| ⏳ | `Clock` | Pending verification |' \
'| ⚠️ | `AlertTriangle` | Warning (expiring, error) |' \
'| ✗ | `X` | Close, reject, error |' \
'| ★ | `Star` | Trusted / premium badge |' \
'| 🏢 | `Building` | Agency icon |' \
'' \
'## Icon Sizes' \
'' \
'| Size | Pixel | Usage |' \
'|------|-------|-------|' \
'| `xs` | 12px | Badges (inline) |' \
'| `sm` | 16px | Inline with text |' \
'| `md` | 20px | Standard icons (bottom nav, action buttons) |' \
'| `lg` | 24px | Hero sections, modals |' \
'' \
'## Touch Targets for Icon Buttons' \
'' \
'- Icon‑only buttons: minimum touch area 44×44px – use `IconButton` wrapper.' \
'- Text + icon buttons: padding provides touch area.' \
'' \
'## Trust Icons (Specific)' \
'' \
'| Signal | Icon | Colour |' \
'|--------|------|--------|' \
'| Verified | ✓ (check) | `#16A34A` |' \
'| Pending | ⏳ (hourglass) | `#EAB308` |' \
'| Expiring | ⚠️ (alert triangle) | `#F97316` |' \
'| Expired | ✗ (cross) | `#6B7280` |' \
'| Rejected | ✗ (cross) | `#EF4444` |' \
'| Premium | ★ (star) | `#D4AF37` |' \
'' \
'## Implementation' \
'' \
'- React: `import { Search, Home, Heart, User, Phone, MessageCircle, Share2, MapPin, Check, Clock, AlertTriangle, X, Star } from '"'"'lucide-react'"'"'`' \
'- Tailwind: colour with `text-accent`, `text-trust-verified`, etc.' \
'- Accessibility: all icon buttons must have `aria-label`.' \
'' \
'## Do Not Use' \
'' \
'- Custom icon fonts (inconsistent rendering, accessibility issues).' \
'- Complex, detailed icons (don’t scale well on mobile).' \
'- Colour alone to convey meaning – always pair with text or label.' \
> "$BASE/07-iconography.md"

# 08-navigation-patterns.md
printf '%s\n' \
'# OwnIt UG – Navigation Patterns' \
'' \
'## Purpose' \
'' \
'Define the navigation hierarchy, bottom tab bar, and navigation patterns across screens.' \
'' \
'## Bottom Navigation (Mobile)' \
'' \
'Fixed at bottom, visible on all main screens.' \
'' \
'| Tab | Label | Icon | Route | Access |' \
'|-----|-------|------|-------|--------|' \
'| 1 | Home | 🏠 | `/` | Public |' \
'| 2 | Search | 🔍 | `/search` | Public |' \
'| 3 | Saved | ❤️ | `/saved` | Public (guest: local storage) |' \
'| 4 | Profile | 👤 | `/profile` | Public (login/register) |' \
'' \
'**Rules:**' \
'- Active tab: accent colour (`#16A34A`), filled icon.' \
'- Inactive: `#94A3B8` (muted), outline icon.' \
'- Bottom navigation does **not** appear on property detail, verification detail, or full‑screen modals.' \
'' \
'## Top Navigation (Optional – Contextual)' \
'' \
'Used on screens needing additional actions:' \
'- Property detail: sticky header with back button, share, save.' \
'- Search: sticky search bar with filter icon.' \
'- Profile: back button when deep‑linked.' \
'' \
'**Rules:**' \
'- Back button always leads to previous screen (history stack).' \
'- No hamburger menus.' \
'' \
'## Navigation Hierarchy' \
'' \
'```' \
'Home' \
'├── Search (from search bar)' \
'│   └── Search Results' \
'│       └── Property Detail' \
'│           ├── Agent Detail' \
'│           ├── Verification Detail' \
'│           └── Similar Properties' \
'├── Saved (from bottom nav)' \
'│   └── Property Detail' \
'├── Profile (from bottom nav)' \
'│   ├── Login / Register' \
'│   ├── My Listings (agent only)' \
'│   ├── My Leads (agent only)' \
'│   └── Settings' \
'└── Explore Locations' \
'    └── Location Page' \
'        └── Property Detail' \
'```' \
'' \
'## Deep Links' \
'' \
'- Property: `/property/:id`' \
'- Agent: `/agent/:id`' \
'- Verification: `/verification/:type/:id`' \
'- Search: `/search?q=...&filters=...`' \
'' \
'## Sticky Contact Bar (Property Detail)' \
'' \
'On scroll, contact buttons (Call, WhatsApp) remain sticky at the bottom. Implementation: `position: sticky; bottom: 0;` with white background and top shadow. Bottom nav disappears on detail page.' \
'' \
'## Gesture Navigation' \
'' \
'- Swipe back from left edge on detail screens.' \
'- Pull to refresh on search results and saved listings.' \
'' \
'## Navigation Rules (from Phase 0‑06)' \
'' \
'1. Search is always one tap away (home search bar or search tab).' \
'2. Save before sign‑up (guests can save, login only for sync).' \
'3. No dead ends – every screen has a back button or home link.' \
'4. Trust before contact – ordering enforced.' \
> "$BASE/08-navigation-patterns.md"

# 09-trust-components.md
printf '%s\n' \
'# OwnIt UG – Trust Components' \
'' \
'## Purpose' \
'' \
'Define components that explicitly display trust signals: badges, scores, verification details, and trust surfaces.' \
'' \
'## TrustBadge' \
'' \
'**Props:** `trustState` (TrustState object), `size` (sm/md), `showLabel` (bool).' \
'' \
'**Variants (mapped from trustState):**' \
'' \
'| Status + Level | Badge Text | Icon | Colour |' \
'|----------------|------------|------|--------|' \
'| verified + level 3 | “Verified Listing” | ✓ | green |' \
'| verified + level 2 | “Verified Professional” | ✓ | green |' \
'| verified + level 4 | “OwnIt Trusted” | ★ | gold |' \
'| verified + level 5 | “Premium Trusted” | ★★ | gold |' \
'| pending | “Verification Pending” | ⏳ | yellow |' \
'| expiring | “Verified – Expires soon” | ✓⚠️ | orange |' \
'| expired | “Verification Expired” | ✗ | gray |' \
'| rejected | “Verification Failed” | ✗ | red |' \
'' \
'**Placement:** Top‑right of property card, next to agent name, above fold on detail pages.' \
'' \
'## TrustScore' \
'' \
'**Props:** `score` (0‑100), `size` (sm/md), `showLabel` (bool).' \
'' \
'**Colour gradient:** 0‑39 red, 40‑69 yellow, 70‑100 green.' \
'' \
'**Label mapping:** 80‑100 “Excellent”, 60‑79 “Good”, 40‑59 “Verified”, 0‑39 “Limited”.' \
'' \
'## VerificationDetailLink' \
'' \
'**Props:** `targetId`, `targetType` (property/agent/professional). Navigates to `/verification/:targetType/:targetId`.' \
'' \
'## TrustState (Canonical Object)' \
'' \
'```typescript' \
'interface TrustState {' \
'  verificationLevel: 0 | 1 | 2 | 3 | 4 | 5;' \
'  verificationStatus: '"'"'pending'"'"' | '"'"'verified'"'"' | '"'"'rejected'"'"' | '"'"'expired'"'"' | '"'"'expiring'"'"';' \
'  trustScore?: number;' \
'  isVerified: boolean;' \
'  expiresAt?: string;' \
'  warnings?: string[];' \
'}' \
'```' \
'' \
'All components that display trust receive this object.' \
'' \
'## VerificationDetailScreen' \
'' \
'**Content:** Current status, verified by, date and expiry, list of checks performed, warnings, verification history, link to download report (future).' \
'' \
'**Entry points:** From `VerificationDetailLink` on property card, agent card, detail pages.' \
'' \
'## TrustSurfaceWrapper' \
'' \
'Layout component ensuring trust signals are never hidden. Wraps page content, provides safe areas, enforces that any card or entity displayed has a trust badge above the fold.' \
> "$BASE/09-trust-components.md"

# 10-property-components.md
printf '%s\n' \
'# OwnIt UG – Property Components' \
'' \
'## Purpose' \
'' \
'Define components specifically for displaying properties: cards, detail view, image gallery, and related listings.' \
'' \
'## PropertyCard' \
'' \
'**Props:** `id`, `image`, `price`, `title`, `location`, `trustState`, `agentName`, `onSave`, `onCall`, `onWhatsApp`.' \
'' \
'**Layout (mobile):** Image (16:9, 160px) with heart top‑right and TrustBadge top‑left; below: Price, Title, Location, Agent name, [Call] [WhatsApp] buttons.' \
'' \
'**Rules:**' \
'- Trust badge always visible without scrolling.' \
'- Save button works for guests (localStorage).' \
'- Call/WhatsApp buttons create a lead (mock in Phase 3).' \
'' \
'## PropertyDetail' \
'' \
'**Layout (mobile):**' \
'- Image Gallery (carousel)' \
'- TrustBadge, Price, Title, Location' \
'- Key Facts (bedrooms, bathrooms, land size, property type)' \
'- Description' \
'- Agent Card' \
'- Verification Detail Link' \
'- Similar Properties' \
'- Sticky Contact Bar: [Call] [WhatsApp] [Save] (fixed at bottom when scrolling)' \
'' \
'## AgentCard (on property detail)' \
'' \
'**Props:** `id`, `name`, `avatar`, `trustState`, `agencyName` (optional), `onContact`.' \
'' \
'**Layout:** Avatar | Agent Name (TrustBadge), Agency, [Contact] button.' \
'' \
'## PropertyGallery (Image Carousel)' \
'' \
'- Swipe‑able images.' \
'- Pagination dots.' \
'- Thumbnails (optional Phase 4).' \
'- Full‑screen lightbox on tap (Phase 4).' \
'' \
'## SimilarProperties' \
'' \
'- Horizontal scrollable list of property cards (simplified).' \
'- Shows 4–6 properties.' \
'- Each card uses `PropertyCard` (compact variant may hide agent name).' \
> "$BASE/10-property-components.md"

# 11-responsive-rules.md
printf '%s\n' \
'# OwnIt UG – Responsive Rules' \
'' \
'## Purpose' \
'' \
'Define how the design adapts from mobile (default) to tablet and desktop. Mobile‑first approach.' \
'' \
'## Breakpoints (Tailwind)' \
'' \
'| Breakpoint | Min Width | Target |' \
'|------------|-----------|--------|' \
'| `sm` | 640px | Tablet portrait |' \
'| `md` | 768px | Tablet landscape |' \
'| `lg` | 1024px | Desktop |' \
'| `xl` | 1280px | Large desktop |' \
'| `2xl` | 1536px | Extra large |' \
'' \
'## Mobile (Default, <640px)' \
'' \
'- Single column layout.' \
'- Container padding: `spacing-4` (16px).' \
'- Cards: full width, gap `spacing-4` vertical.' \
'- Font size: body 16px, headings per scale.' \
'- Bottom navigation visible.' \
'- Sticky contact bar visible on property detail.' \
'' \
'## Tablet (640px – 1023px)' \
'' \
'- Max container width: 768px, centered.' \
'- Two columns for search results and home listings.' \
'- Font size: body 16px, headings +2px.' \
'- Side margins increased to `spacing-6`.' \
'' \
'## Desktop (≥1024px)' \
'' \
'- Max container width: 1280px.' \
'- Two or three columns for listings (grid: `repeat(3, 1fr)` on search results).' \
'- Property detail: optional two‑column layout (gallery left, details right) – Phase 4.' \
'' \
'## Responsive Typography' \
'' \
'Use Tailwind responsive prefixes: `<h1 class="text-2xl md:text-3xl lg:text-4xl">`.' \
'' \
'## Responsive Spacing' \
'' \
'| Element | Mobile | Tablet+ |' \
'|---------|--------|---------|' \
'| Page padding | `p-4` | `p-6` |' \
'| Card gap | `gap-4` | `gap-6` |' \
'| Section margin | `mb-6` | `mb-8` |' \
'' \
'## Images' \
'' \
'Use `srcSet` or Tailwind responsive image classes to serve appropriate sizes.' \
'' \
'## Testing Target Devices' \
'' \
'| Device | Width | Breakpoint |' \
'|--------|-------|------------|' \
'| iPhone SE | 375px | default |' \
'| iPhone 14 Pro | 390px | default |' \
'| iPad Mini | 768px | `md` |' \
'| Laptop | 1024px | `lg` |' \
'| Desktop | 1440px | `xl` |' \
'' \
'## Do Not Use' \
'' \
'- Fixed width containers (e.g., `w-[375px]`). Use `max-w` and `w-full`.' \
'- `px` values for layout width – use `%`, `vw`, or flexbox.' \
'- Horizontal scroll on body (overflow‑x hidden).' \
> "$BASE/11-responsive-rules.md"

# 12-accessibility-standards.md
printf '%s\n' \
'# OwnIt UG – Accessibility Standards' \
'' \
'## Purpose' \
'' \
'Define mandatory accessibility requirements to ensure OwnIt UG is usable by people with disabilities, including visual, motor, and cognitive impairments.' \
'' \
'All UI components and screens must conform to **WCAG 2.1 Level AA**.' \
'' \
'## Perceivable' \
'' \
'### Text Contrast' \
'- Normal text (≥16px): contrast ratio ≥4.5:1.' \
'- Large text (≥18px bold / ≥24px regular): contrast ratio ≥3:1.' \
'- UI components: contrast ≥3:1 against adjacent background.' \
'' \
'### Non‑text Contrast' \
'- UI components (buttons, focus indicators): contrast ≥3:1.' \
'' \
'### Images' \
'- All informative images must have `alt` text.' \
'- Decorative images must have empty `alt` (or be CSS background).' \
'' \
'### Reflow (Zoom)' \
'- Content must reflow to a single column when zoomed to 400%. No horizontal scroll (except data tables).' \
'' \
'## Operable' \
'' \
'### Keyboard Navigation' \
'- All interactive elements focusable via Tab/Shift+Tab.' \
'- Visible focus indicator: `outline: 2px solid #16A34A`, offset 2px.' \
'- Focus order logical (left to right, top to bottom).' \
'' \
'### Touch Targets' \
'- Minimum size: 44×44px.' \
'- Adjacent touch targets must have at least 8px gap.' \
'' \
'### No Timing' \
'- No time limits; if session times out, user must be warned and able to extend.' \
'' \
'### Skip to Content (desktop)' \
'- “Skip to main content” link provided (hidden until focused).' \
'' \
'## Understandable' \
'' \
'### Language' \
'- HTML `lang` attribute: `<html lang="en">`.' \
'- Text clear, simple, no jargon.' \
'' \
'### Consistent Navigation' \
'- Navigation components appear in same order on every screen. Same icon for same action.' \
'' \
'### Error Identification' \
'- Form errors described in text (not just colour). Error messages suggest how to fix.' \
'' \
'### Input Assistance' \
'- Labels for all form fields (visible or `aria-label`). `autocomplete` attributes where appropriate.' \
'' \
'## Robust' \
'' \
'### Semantic HTML' \
'- Use `button`, `a`, `h1`–`h6` appropriately. Do not use `div` with click handlers.' \
'' \
'### ARIA' \
'- Use `aria-label` for icon‑only buttons, `aria-expanded` for collapsible sections. Prefer semantic HTML over ARIA.' \
'' \
'## Testing Requirements' \
'' \
'- **Keyboard:** Navigate entire site using Tab only.' \
'- **Zoom:** Zoom to 400% – no content loss.' \
'- **Contrast:** Automated tools (Axe, Lighthouse).' \
'- **Screen reader:** NVDA (Windows) or VoiceOver (macOS/iOS).' \
'' \
'## Implementation Checklist (per screen)' \
'' \
'- [ ] Focus indicator visible' \
'- [ ] Touch targets ≥44px' \
'- [ ] Alt text for images' \
'- [ ] Form labels present' \
'- [ ] Colour not used alone for meaning' \
'- [ ] Contrast passes (check gold badges)' \
'- [ ] Heading hierarchy (`h1` then `h2`)' \
'- [ ] Bottom nav keyboard accessible' \
'- [ ] Modal traps focus correctly' \
'' \
'## Tools' \
'' \
'- Lighthouse, Axe DevTools, WAVE, screen readers.' \
> "$BASE/12-accessibility-standards.md"

echo "✅ All 12 Phase 1 files created in $BASE"