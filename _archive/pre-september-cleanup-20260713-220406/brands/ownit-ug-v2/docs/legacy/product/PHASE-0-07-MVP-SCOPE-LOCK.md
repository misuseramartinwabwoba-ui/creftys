This is a solid document, but there is one architectural inconsistency you should fix before freezing it.

You previously established:

Phase	Purpose
Phase 0	Strategy & Architecture
Phase 1	Design System
Phase 2	OwnIt API
Phase 3	Frontend Experience (screens with mock data)
Phase 4	Creftys Integration
Phase 5	Trust & Social Layer

Therefore this document should consistently refer to Phase 3 = Frontend Experience (Mock Data MVP).

Recommended Corrections
1. Rename the MVP

Current:

MVP Version: v1.0 – "Trusted Listings"

Recommended:

MVP Version: v1.0 – "Trusted Listings Experience"

Reason:

This phase is not a marketplace yet.

It is a frontend validation layer.

No real listings.
No real users.
No real verification.

Only experience validation.

2. Remove "Professional Directory"

Current:

Professional Directory
Professional Detail

I would move these to Phase 4.

Why?

Your MVP's primary trust object is:

Property
↓
Agent

not

Property
↓
Lawyer
↓
Surveyor
↓
Valuer
↓
Architect

Those screens add design work without validating the core user journey.

For Phase 3 I would keep:

Home
Search
Search Results
Property Detail
Agent Detail
Saved
Profile
Trust Center
Diaspora Landing

That's enough.

3. Add Explicit Mock Data Sources

Add:

## Mock Data Sources

All Phase 3 data originates from:

- src/data/properties.ts
- src/data/agents.ts
- src/data/locations.ts
- src/data/verification.ts

No API requests are permitted.
No React Query.
No backend dependencies.
No Creftys dependencies.

This prevents accidental integration creep.

4. Add Phase 3 Technical Lock

Add:

## Technical Constraints

Allowed:

- React
- TypeScript
- Tailwind
- React Router
- Local Storage

Forbidden:

- Backend integration
- API calls
- Authentication providers
- Database connections
- Event bus
- Creftys packages

This is extremely important.

Otherwise people start importing platform packages "just in case."

5. Strengthen the Success Criteria

Current criteria focus on screens.

Add:

Design Validation Success

A first-time user should understand:

1. What OwnIt UG does.
2. Why verification matters.
3. How to find a property.
4. How to contact an agent.
5. How to save a property.

Within 60 seconds of first visit.

That is the actual test of the MVP.

Final Assessment

If you apply those adjustments, your Phase 0 package becomes:

PHASE-0-01 Product Vision
PHASE-0-01A Audience Definition
PHASE-0-02 User Journeys
PHASE-0-03 Information Architecture
PHASE-0-04 Domain Model
PHASE-0-05 Trust & Verification Model
PHASE-0-06 Navigation & Interaction Principles
PHASE-0-07 MVP Scope Lock

At that point, Phase 0 is genuinely complete and you can begin:

Phase 1
→ Design System

Outputs:

tokens/
components/
layouts/
patterns/
design rules/

# OwnIt UG – MVP Scope Lock (Phase 0)

## Purpose

Explicitly define what is **IN** and what is **OUT** for **Phase 3 – Frontend Experience (Mock Data MVP)**.  
This lock prevents feature creep and keeps the team focused on validating the **trust‑first experience** before building backend or integrations.

**MVP Version:** v1.0 – “Trusted Listings Experience”  
**Target Launch:** 8 weeks from Phase 1 start.

> **Note:** Phase 3 is not a marketplace yet. It is a frontend validation layer with no real listings, users, or verification. Only experience validation.

---

## What is IN (Phase 3)

### Public Screens

| Screen | Description |
|--------|-------------|
| **Home** | Hero search, featured listings (mock), explore locations (mock), top agents (mock), diaspora CTA |
| **Search** | Full‑page search with filter chips |
| **Search Results** | Grid/list of property cards with verification badges |
| **Property Detail** | Images, price, description, agent info, verification badge, share, call, WhatsApp |
| **Agent Detail** | Agent profile, verification badge, listings (mock), contact |
| **Location Page** | Properties in a specific district (mock data for Kira, Ntinda, etc.) |
| **Trust Center** | Static educational content about verification, fraud prevention |
| **Diaspora Landing** | Static page with diaspora‑specific messaging and mock video tour |
| **About / Contact** | Static pages |
| **Login / Register** | Phone OTP UI (no backend integration in Phase 3 – mock only) |

### Authenticated Screens (with mock local storage)

| Screen | Description |
|--------|-------------|
| **Saved Properties** | Read/write to localStorage, no backend sync |
| **Profile (mock)** | Static profile page with login/out simulation |

### Professional Screens (mock data only, no real agent backend)

| Screen | Description |
|--------|-------------|
| **Agent Dashboard (mock)** | Static placeholder for leads, listings, views |
| **My Listings (mock)** | Pre‑populated with 2–3 sample listings, edit forms disabled |

### Admin Screens (design only, no backend)

| Screen | Description |
|--------|-------------|
| **Verification Queue (mock)** | Static placeholder with fake pending items |

### Core Features

- ✅ Property search with filters (Buy/Rent, Price, Location, Bedrooms, Verified only) – **mock data**
- ✅ Property detail page with verification badge
- ✅ WhatsApp share button (opens native share sheet or WhatsApp pre‑filled)
- ✅ Call button (opens phone dialer)
- ✅ Lead capture simulation (console log only; no API in Phase 3)
- ✅ Save to Saved Properties (localStorage)
- ✅ Responsive mobile‑first design (375px to desktop)
- ✅ Bottom navigation (Home, Search, Saved, Profile)
- ✅ Verification badge on cards and detail pages (mock data flag)
- ✅ Trust Center static page

### Mock Data Sources

All Phase 3 data originates from:

- `src/data/properties.ts`
- `src/data/agents.ts`
- `src/data/locations.ts`
- `src/data/verification.ts`

No API requests are permitted. No React Query. No backend dependencies. No Creftys dependencies.

---

## What is OUT (Phase 3 – Post‑MVP / Future Phases)

### Absolutely Excluded

| Feature | Reason |
|---------|--------|
| Real API calls | Phase 4 |
| Backend database | Phase 4 |
| User authentication with real OTP | Phase 4 |
| Real lead storage | Phase 4 |
| Admin verification workflows (real) | Phase 4+ |
| Property creation/editing by agents | Phase 4 |
| Agent dashboard with real data | Phase 4 |
| **Professional Directory** | Phase 4 (lawyer, surveyor, valuer) |
| **Professional Detail** | Phase 4 |
| Payment or escrow | Phase 5+ |
| Video upload or streaming | Phase 4+ |
| Social feed / reels | Phase 4+ |
| Requirement videos (buyer demand) | Phase 4+ |
| Live video tours | Phase 5+ |
| Trust score calculation | Phase 5+ |
| Professional verification (lawyer, surveyor) | Phase 4+ |
| Agency verification | Phase 4+ |
| Map view / geolocation | Phase 4+ |
| Email or push notifications | Phase 5+ |
| Analytics dashboard | Phase 5+ |
| Multi-language | Future |
| Dark mode | Future |

### Design & Content Excluded

- No real user‑generated content (all mock data)
- No real leads (console log only)
- No real agent profiles (mock JSON)
- No real property listings (mock JSON)
- No real verification cases (mock statuses)

---

## Technical Constraints (Phase 3)

### Allowed

- React
- TypeScript
- Tailwind CSS
- React Router DOM
- Local Storage

### Forbidden

- Backend integration of any kind
- API calls (fetch, axios, etc.)
- Authentication providers (Firebase, Supabase, Auth0)
- Database connections (SQL, Prisma, etc.)
- Event bus or message queues
- Any Creftys platform packages
- React Query (no server state to manage)

**Rationale:** If you import platform packages “just in case,” you will accidentally create integration dependencies. Phase 3 must be a pure, standalone frontend.

---

## MVP Success Criteria (Phase 3)

### Functional Success

A user can:

1. Open OwnIt UG on mobile browser.
2. Search for a “3 bedroom house in Kira” and see mock results with verification badges.
3. Tap a property → view detail page with verification badge and agent mock profile.
4. Tap **WhatsApp** → opens WhatsApp with pre‑filled property link (console logs lead mock).
5. Tap **Save** → property appears in Saved tab (localStorage).
6. Tap **Share** → share property via WhatsApp to spouse.
7. Read Trust Center to understand how verification works.
8. Navigate between Home, Search, Saved, Profile without confusion.

**All without a backend, without login, without real data.**

### Design Validation Success

A first‑time user should **understand within 60 seconds**:

1. What OwnIt UG does.
2. Why verification matters.
3. How to find a property.
4. How to contact an agent.
5. How to save a property.

**That is the actual test of the MVP.** If the mock experience fails to communicate these five things, the design needs revision before moving to Phase 4.

---

## Phase 3 Deliverables Checklist

- [ ] Mobile‑first responsive layout (Tailwind CSS)
- [ ] Bottom navigation (4 tabs)
- [ ] Home page (search bar, featured mock listings, locations, top agents)
- [ ] Search page (filters, mock results)
- [ ] Property detail page (mock data)
- [ ] Agent detail page (mock)
- [ ] Saved properties (localStorage)
- [ ] Profile page (mock login/logout UI, no real auth)
- [ ] Trust Center static page
- [ ] Diaspora landing page static
- [ ] WhatsApp share button on every property
- [ ] Call button on every property
- [ ] Lead mock (console log only)
- [ ] Verification badge visible on cards and detail
- [ ] Skeleton loading states
- [ ] Offline fallback (basic PWA manifest + service worker placeholder)

---

## Strategic Warning

> Building anything outside this list delays launch.  
> Every “nice to have” added to MVP increases risk of never shipping.

If a feature is not explicitly listed as **IN**, it is **OUT** until Phase 4 or later.

---

## Document Status


