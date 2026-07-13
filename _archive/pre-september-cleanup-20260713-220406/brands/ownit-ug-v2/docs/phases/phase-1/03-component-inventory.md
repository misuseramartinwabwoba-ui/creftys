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

```
TrustSurface (Page)
├── TrustHeader (sticky)
│   ├── TrustBadge (if entity-level)
│   └── VerificationDetailLink
├── MainContent
│   ├── PropertyCard (each has TrustBadge)
│   └── AgentCard (each has TrustBadge)
└── BottomNav (fixed)
```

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
