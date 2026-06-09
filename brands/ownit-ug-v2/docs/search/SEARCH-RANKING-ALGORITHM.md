# Search Ranking Algorithm

## Document Information

| Field | Value |
|-------|-------|
| Phase | Cross‑cutting (Search) |
| Document | Search Ranking Algorithm |
| Status | Draft |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | 2026-06-09 |

## Purpose

Define the trust‑weighted ranking algorithm that orders property search results.

## Core Formula

Final Score = 
    (LocationMatch × 0.25)
    + (FreshnessScore × 0.15)
    + (TrustScore × 0.30)
    + (VerificationScore × 0.20)
    + (ProfessionalScore × 0.05)
    + (EngagementScore × 0.05)

## Score Components

| Component | Weight | Description |
|-----------|--------|-------------|
| LocationMatch | 25% | How well location matches search |
| FreshnessScore | 15% | Age of listing (recency) |
| TrustScore | 30% | Aggregate trust of listing and agent |
| VerificationScore | 20% | Number/quality of verification docs |
| ProfessionalScore | 5% | Agent/agency reputation |
| EngagementScore | 5% | User‑specific signals (logged‑in) |

## Implementation

- Compute at query time using PostgreSQL functions.
- Cache scores for popular searches.
- Recalculate when trust state changes (event‑driven).

## Related Documents

- `docs/trust-engine/TRUST-STATE-MACHINE.md`
- `docs/spatial/PROPERTY-CONFIDENCE-SCORE.md`