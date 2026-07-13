#!/bin/bash
set -e
BASE="/x/creftys/brands/ownit-ug-v2"

echo "=== Starting OwnIt UG documentation cleanup & creation ==="

# Ensure required directories exist
mkdir -p "$BASE/docs/search"
mkdir -p "$BASE/docs/trust-engine"
mkdir -p "$BASE/docs/spatial"
mkdir -p "$BASE/docs/phases/phase-2"
mkdir -p "$BASE/docs/phases/phase-0"
mkdir -p "$BASE/docs/phases/phase-1"
mkdir -p "$BASE/docs/phases/phase-3"
mkdir -p "$BASE/docs/phases/phase-4-5"
mkdir -p "$BASE/docs/phases/phase-7"

cd "$BASE/docs"

# ============================================================
# 1. Fix Phase 2 numbering conflicts
# ============================================================
cd phases/phase-2

mv 01-video-trust-overview.md 09-video-trust-overview.md 2>/dev/null || true
mv 02-video-profile-spec.md 10-video-profile-spec.md 2>/dev/null || true
mv 03-video-tour-spec.md 11-video-tour-spec.md 2>/dev/null || true
mv 04-requirement-video-spec.md 12-requirement-video-spec.md 2>/dev/null || true
mv 05-video-core-architecture.md 13-video-core-architecture.md 2>/dev/null || true

for f in 01-ownit-api-architecture.md 02-api-contracts.md 03-domain-events.md 04-authentication-strategy.md 05-event-driven-architecture.md 06-service-boundaries.md 07-database-strategy.md 08-caching-strategy.md; do
    touch "$f"
done

rm -f 03-authentication-strategy.md 04-domain-events.md 2>/dev/null || true

cd ../..

# ============================================================
# 2. Create missing Phase 0 documents
# ============================================================
cd phases/phase-0

cat > 09-success-metrics.md << 'EOF'
# Success Metrics (Phase 0)

## Purpose
Define measurable success criteria for MVP launch and beyond.

## MVP Success Metrics (Phase 3)

| Metric | Target | Measurement |
|--------|--------|-------------|
| Time to first search result | < 2 seconds | Frontend timing |
| Bounce rate (landing → search) | < 40% | Analytics |
| Verified listing click‑through rate | > 5% | Analytics |
| WhatsApp lead conversion | > 10% of clicks | Lead tracking |
| Save rate (per listing view) | > 2% | User actions |

## Business Metrics (Phase 4+)

- Number of active agents (weekly listing update)
- Verified listings as % of total
- Lead response rate (within 1 hour)
- Diaspora user registrations
- Repeat usage (weekly active users)

## Technical Metrics

- API response time (p95) < 500 ms
- Uptime > 99.9%
- Page load (FCP) < 1.5s on 3G
EOF

cat > 10-risk-register.md << 'EOF'
# Risk Register (Phase 0)

## Purpose
Identify, assess, and mitigate risks that could derail OwnIt UG.

| Risk | Probability | Impact | Mitigation | Owner |
|------|-------------|--------|------------|-------|
| Low agent adoption | Medium | High | Onboarding incentives, free verification initially | Product |
| Fraudulent listings bypass verification | Low | Critical | Manual review + escalation + trust score penalty | Trust |
| Video infrastructure costs exceed budget | Medium | Medium | Use Cloudflare Stream (pay‑as‑you‑go), cache | Engineering |
| Diaspora users do not trust remote verification | Medium | High | Provide clear verification reports, sample tours | Product |
| Search ranking gaming | Medium | High | Rate limiting, human review | Trust |
| Slow frontend on low‑end devices | High | Medium | Mobile‑first, lazy loading, image optimisation | Frontend |

## Ongoing Risk Management

- Review risk register monthly.
- Update after each major release.
- Assign owners and track mitigation progress.
EOF

cd ../..

# ============================================================
# 3. Create missing Phase 1 state patterns
# ============================================================
cd phases/phase-1

cat > 15-animation-system.md << 'EOF'
# Animation System (Phase 1)

## Purpose
Define motion guidelines for trust reinforcement and smooth UX.

## Principles

- Subtle, not distracting.
- Trust signals fade in (200ms) to draw attention without jarring.
- Transitions should be fast (150‑250ms).

## Allowed Animations

- Card hover scale (1.02)
- Badge pulse for expiry warning (1000ms infinite, but only when user is on page)
- Modal slide up (300ms ease)
- Skeleton loading pulse

## Forbidden

- Bouncing, shaking, or spinning elements without user action.
- Animations that delay interaction.
EOF

cat > 16-loading-state-patterns.md << 'EOF'
# Loading State Patterns (Phase 1)

## Purpose
Define consistent loading states to reduce perceived latency.

## Patterns

| Component | Loading State |
|-----------|---------------|
| Property card | Skeleton image + placeholder text |
| Search results | 6 skeleton cards |
| Property detail | Skeleton hero image + text blocks |
| Agent profile | Skeleton avatar + bio lines |

## Implementation

Use `Skeleton` component from design system. Never show blank white screens.
EOF

cat > 17-empty-state-patterns.md << 'EOF'
# Empty State Patterns (Phase 1)

## Purpose
Guide users when no data is available.

## Examples

| Screen | Empty state message | Action |
|--------|---------------------|--------|
| Saved properties | "No saved properties yet." | "Browse properties" → link to search |
| Search results | "No matching properties." | "Clear filters" or "Expand area" |
| Agent leads | "No leads yet." | "Share your profile" |

## Design

- Centered illustration (simple icon).
- Clear message.
- Single primary action.
EOF

cat > 18-error-state-patterns.md << 'EOF'
# Error State Patterns (Phase 1)

## Purpose
Handle errors gracefully and guide recovery.

## Types

| Error | User message | Recovery |
|-------|--------------|----------|
| Network failure | "Connection lost. Retry?" | Retry button |
| Server error (500) | "Something went wrong. Try again later." | Retry button with exponential backoff |
| Not found (404) | "Property not found." | Back to search |
| Upload failed | "Video upload failed." | Retry, smaller file suggestion |

## Rules

- Never show raw stack traces.
- Offer a clear next step.
- Log errors silently for debugging.
EOF

cd ../..

# ============================================================
# 4. Create missing Phase 2 API versioning & event catalog
# ============================================================
cd phases/phase-2

cat > API-VERSIONING.md << 'EOF'
# API Versioning Strategy

## Approach

- URL path versioning: `/v1/properties`
- Major version increment only for breaking changes.
- Deprecated versions supported for 6 months.

## Version History

| Version | Status | Sunset date |
|---------|--------|-------------|
| v1 | Current | TBD |
| v2 | Future | – |

## Backward Compatibility

- Add fields, never remove.
- Use optional fields for new features.
- Document changes in changelog.
EOF

cat > EVENT-CATALOG.md << 'EOF'
# Event Catalog

## Purpose
List all domain events, their schemas, and publishers/subscribers.

## Core Events

| Event | Publisher | Subscriber | Schema |
|-------|-----------|------------|--------|
| `PropertyCreated` | OwnIt API | Search index, Analytics | `{ propertyId, agentId, timestamp }` |
| `PropertyVerified` | Verification Engine | OwnIt API, Trust Engine | `{ propertyId, verificationLevel, verifiedBy }` |
| `LeadGenerated` | OwnIt API | Lead Routing, Analytics | `{ leadId, propertyId, type, source }` |
| `ProfessionalVerified` | Verification Engine | Trust Engine, Search | `{ professionalId, verificationLevel }` |
| `UserTrustLevelChanged` | Trust Engine | Search ranking | `{ userId, oldLevel, newLevel }` |

## Future Events

- `TourRequested`, `VideoUploaded`, `RequirementPosted`

## Event Delivery

- All events are published to Creftys event bus (Kafka / RabbitMQ).
- Subscribers receive events asynchronously.
EOF

cd ../..

# ============================================================
# 5. Create missing Phase 3 flows
# ============================================================
cd phases/phase-3

cat > property-posting-flow.md << 'EOF'
# Property Posting Flow (Agent)

## Steps

1. Agent logs in → Dashboard → "Add Listing"
2. Fills basic info: property type, purpose (sale/rent), price, location
3. Uploads photos (minimum 3)
4. (Optional) Uploads video tour
5. Submits for verification
6. Listing goes to pending state
7. Admin reviews (verification)
8. Upon approval, listing published and visible in search
9. Agent notified (WhatsApp/email)

## Mock Data Phase (Phase 3)

- Use mock agent session.
- Form submits to `console.log` only.
- No actual backend.
EOF

cat > professional-onboarding-flow.md << 'EOF'
# Professional Onboarding Flow

## Steps

1. User registers with phone OTP.
2. Chooses role: Agent / Lawyer / Surveyor / Valuer.
3. Fills profile: name, agency (if agent), years of experience.
4. Uploads licence document (PDF/image).
5. Submits for verification.
6. Admin reviews licence.
7. Upon approval, professional badge appears on profile.
8. Professional can now post listings (agents) or offer services.

## Phase 3 Mock

- Mock registration (no real OTP).
- Mock admin approval toggle in UI.
EOF

cat > verification-submission-flow.md << 'EOF'
# Verification Submission Flow

## For Listing

1. Agent posts property → "Submit for Verification"
2. Uploads title deed, survey plan, additional photos.
3. Submission creates VerificationCase.
4. Admin views queue → approves/rejects.
5. Status updated (verified/rejected) with reason.
6. Agent notified.

## For Professional

1. Professional registers → submits licence.
2. Admin reviews → approves/rejects.
3. Badge assigned.

## Phase 3 Mock

- Mock admin panel with approve/reject buttons.
- No actual document storage.
EOF

cd ../..

# ============================================================
# 6. Create Phase 4.5 integration acceptance docs
# ============================================================
cd phases/phase-4-5

cat > integration-acceptance-criteria.md << 'EOF'
# Integration Acceptance Criteria (OwnIt ↔ Creftys)

## Property Core

- [ ] OwnIt API can read property data from Property Core (not own database)
- [ ] Creating a listing publishes `PropertyCreated` event
- [ ] Property Core returns `verificationStatus`

## Identity Core

- [ ] Authentication uses Identity Core JWT
- [ ] User roles synced from Identity Core
- [ ] No own `users` table

## Verification Engine

- [ ] Listing verification request sends document to Verification Engine
- [ ] Verification Engine emits `PropertyVerified` event
- [ ] OwnIt API consumes event and updates UI

## Lead Routing

- [ ] Lead capture sends to Lead Routing Engine
- [ ] Routing engine assigns to best agent
- [ ] Agent receives notification
EOF

cat > event-mapping-matrix.md << 'EOF'
# Event Mapping Matrix (OwnIt → Creftys)

| OwnIt action | Event emitted | Subscribing Creftys core |
|--------------|---------------|--------------------------|
| User registers | `UserRegistered` | Identity Core |
| Agent posts property | `PropertyCreated` | Property Core, Verification Engine |
| User clicks WhatsApp | `LeadGenerated` | Lead Routing Engine |
| Admin approves verification | `PropertyVerified` | Trust Engine, Search |
| Professional uploads video | `VideoUploaded` | Media Core, Trust Engine |

## Direction

- OwnIt **emits** events for actions that affect other cores.
- OwnIt **subscribes** to events from cores to update its read models.
EOF

cd ../..

# ============================================================
# 7. Create Property Confidence Score (spatial)
# ============================================================
cd phases/phase-7

cat > property-confidence-score.md << 'EOF'
# Property Confidence Score

## Purpose
Quantify how confident we are that a property’s location is accurate.

## Formula
Confidence Score = (GPS Match * 0.40) + (Boundary Match * 0.30) + (Address Match * 0.20) + (Manual Verification * 0.10)

## Components

| Component | Description | Max points |
|-----------|-------------|------------|
| GPS Match | Coordinates within 10m of claimed location | 40 |
| Boundary Match | Property boundaries match cadastral data (CPOL) | 30 |
| Address Match | Street/parish name matches known address | 20 |
| Manual Verification | Admin checked location manually | 10 |

## Score Levels

- 90‑100 → High confidence
- 70‑89 → Medium confidence
- 50‑69 → Low confidence
- <50 → Very low (likely inaccurate)

## Usage

- Feeds into TrustScore (adds bonus for high confidence).
- Shown on verification detail screen.
- May influence search ranking (future).
EOF

cd ../..

# ============================================================
# 8. Create Trust State Machine (trust-engine)
# ============================================================
cd trust-engine

cat > TRUST-STATE-MACHINE.md << 'EOF'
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
EOF

cd ..

# ============================================================
# 9. Create Search Ranking Algorithm
# ============================================================
cd search

cat > SEARCH-RANKING-ALGORITHM.md << 'EOF'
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
Final Score = (LocationMatch * 0.25) + (FreshnessScore * 0.15) + (TrustScore * 0.30) + (VerificationScore * 0.20) + (ProfessionalScore * 0.05) + (EngagementScore * 0.05)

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
EOF

cd ..

# ============================================================
# 10. Add document template
# ============================================================
cat > DOCUMENT-TEMPLATE.md << 'EOF'
# Document Template

Every architecture document must include the following sections:

```markdown
# Title

## Document Information

| Field | Value |
|-------|-------|
| Phase | (phase number / cross‑cutting) |
| Document | (name) |
| Status | Draft / Approved / Frozen |
| Version | 1.0 |
| Owner | OwnIt UG |
| Last Updated | YYYY-MM-DD |

## Purpose

One paragraph describing why this document exists.

## Context

Background, constraints, and related decisions.

## Decision

What we decided, and why.

## Architecture (optional)

Diagrams, components, data flow.

## Data Model (optional)

Tables or interfaces if applicable.

## Event Model (optional)

Events emitted or consumed.

## Acceptance Criteria

Checklist of requirements.

## Open Questions

Issues still unresolved.

## Related Documents

Links to other docs.
EOF

echo "✅ All architect commands executed successfully."
