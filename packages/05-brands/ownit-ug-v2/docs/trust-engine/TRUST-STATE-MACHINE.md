# Trust State Machine

## Document Information

| Field | Value |
|-------|-------|
| Phase | Cross‑cutting (Trust Engine) |
| Document | Trust State Machine |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

Define the finite state machine that governs trust levels for users, properties, and professionals. This state machine drives badge display, search ranking, lead routing, fraud detection, and platform visibility.

## Core States

| State | Level | Name | Badge | Visibility |
|-------|-------|------|-------|-------------|
| 0 | 0 | UNVERIFIED | None | Basic listing visibility |
| 1 | 1 | PHONE_VERIFIED | ✓ Phone | Verified identity (basic) |
| 2 | 2 | IDENTITY_VERIFIED | ✓ Identity | Government ID checked |
| 3 | 3 | PROFESSIONAL_VERIFIED | ✓ Professional | Licence verified |
| 4 | 4 | PROPERTY_VERIFIED | ✓ Verified Listing | Ownership & document check |
| 5 | 5 | VIDEO_VERIFIED | ✓ Video | Introduction video reviewed |
| 6 | 6 | TRUST_CERTIFIED | ★ Trusted | High transaction volume + positive history |
| 7 | 7 | PREMIUM_TRUSTED | ★★ Premium | Paid enhanced due diligence |

## Transition Rules

- Each state requires completion of specific verification steps.
- States can regress if verification expires or is revoked.
- Minimum state for features: posting a listing requires PROFESSIONAL_VERIFIED.

## Related Documents

- `docs/trust/TRUST-AND-VERIFICATION-MODEL.md`
- `docs/search/SEARCH-RANKING-ALGORITHM.md`
