# ADR-001: Mobile‑First Design

## Status

**Accepted** (Phase 0)

## Context

OwnIt UG targets a market where the majority of users access the internet primarily via mobile devices (smartphones). Real‑estate search, property sharing, and communication often happen on mobile browsers and messaging apps (WhatsApp). The competitive landscape includes local portals that are often desktop‑optimised, leading to poor mobile experiences.

The architecture must prioritise mobile users without sacrificing the ability to eventually support desktop and tablet.

## Decision

We will adopt a **mobile‑first** design and development approach:

- All UI designs start at a viewport width of **375px** (iPhone SE) and scale upward using responsive breakpoints (`sm`, `md`, `lg`, `xl`).
- Touch targets must be **≥44×44px**.
- Navigation uses a **bottom tab bar** (Home, Search, Saved, Profile) on all main screens.
- Interactions favour **thumb reach** – primary actions (Save, Share, WhatsApp, Call) are in the bottom half of the screen.
- Desktop is treated as an **enhancement** – no desktop‑only features until mobile experience is validated.
- The frontend codebase is built with **React + Vite + Tailwind CSS**, using Tailwind’s mobile‑first breakpoints.

## Consequences

### Positive

- Users on low‑end devices and slow networks get a fast, usable experience.
- SEO benefits from responsive design (Google prioritises mobile‑friendly sites).
- Future tablet/desktop adaptations are additive, not rewrites.

### Negative

- Requires extra effort to ensure complex layouts (e.g., property detail with side panels) work well on both mobile and desktop.
- Some advanced desktop interactions (hover, multi‑column filtering) need graceful degradation.

### Mitigations

- Use **progressive disclosure** – show advanced options only when needed.
- Test on real devices (Android, iOS) continuously.
- Use **responsive design testing** in CI (e.g., Percy, Chromatic).

## Compliance

All Phase 3 frontend screens must be reviewed for mobile‑first compliance before merging. The design system (`phase-1/`) encodes these rules into tokens and components.

## References

- Phase 0 – Navigation Principles (`07-navigation-principles.md`)
- Phase 1 – Responsive Rules (`12-responsive-rules.md`), Trust Encoding (`14-trust-encoding.md`)
- [Google Mobile‑First Indexing](https://developers.google.com/search/mobile-sites/mobile-first-indexing)

## Changelog

- 2026-06-09 – Accepted as part of Phase 0/1 architecture freeze.
