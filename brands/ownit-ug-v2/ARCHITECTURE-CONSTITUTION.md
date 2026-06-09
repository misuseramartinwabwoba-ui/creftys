# Architecture Constitution — OwnIt UG v2

> **Not a description of the system. A contract against architectural drift.**

---

## Tier System

| Tier   | Name             | Owns                                                                   |
|--------|------------------|------------------------------------------------------------------------|
| **-1** | Contracts        | `shared-types`, `event-contracts`, `policy-contracts`, `dto-contracts` |
| **0**  | Domain Cores     | `property-core`, `legal-core`, `identity-core`, `spatial-core`, etc.   |
| **1**  | Domain Engines   | `valuation-engine`, `fraud-engine`, `lead-routing-engine`, etc.        |
| **2**  | Infrastructure   | `event-store`, `database`, `platform-core`, `workflow-core`, etc.      |
| **3**  | Brands / Apps    | `ownit-mobile-pwa`, `ownit-api`, `ownit-admin`                         |

Dependency direction is **strictly downward**. No tier may import from a higher tier.

---

## Amendment 1 — OwnIt UG Is an Orchestrator, Not a Consumer

OwnIt UG may **never** contain:

- Property validation
- Verification logic
- Trust computation
- Lead routing
- Commission calculations
- Spatial analysis
- Search ranking algorithms
- Fraud detection
- Legal decision making

Those belong to **CREFTYS packages**.

OwnIt UG **may** own:

- UI components, UX flows, presentation models, view models
- Route guards, feature flags, SEO, analytics
- API composition, brand‑specific configuration

If any developer writes:

```ts
if (property.verificationLevel > 3) { … }
```

inside OwnIt UG, architectural corruption has started.  
Instead:

```ts
const eligibility = await propertyCore.canBeFeatured(dto);
```

OwnIt UG must always be an **orchestrator**, never a decision engine.

---

## Amendment 2 — Tier 3 Must Consume Facades

For flagship brands, deep domain complexity must be hidden behind facades:

```
packages/
└── brand-facades/
    ├── ownit-property-facade
    ├── ownit-search-facade
    ├── ownit-trust-facade
```

Example flow:

```
OwnIt PWA → OwnIt Property Facade → Property Core → Spatial Core → Legal Core
```

Benefits:

- Protects UI developers from domain internals
- Allows branding differences per brand
- Enables future brands (`FarmIt UG`, `WorkIt UG`) on the same engines

---

## Amendment 3 — Event Contracts Are Tier -1

The build order is:

```
shared-types  →  event-contracts  →  dto-contracts  →  policy-contracts
        ↓
    Tier 0 (domain cores)
        ↓
    Tier 1 (engines)
        ↓
    Tier 2 (infrastructure)
        ↓
    Tier 3 (brands)
```

No package may depend upward. This removes cyclic dependency risk.

---

## The Six Invariant Questions

Before **any** code is written, these must be answered in the ADR:

1. Which **domain** owns this?
2. Which **aggregate** owns this?
3. Which **package** owns this?
4. Which **event** triggers this?
5. Which **DTO** crosses the boundary?
6. Which **policy** validates this?

If any answer is unclear:

```
DO NOT CODE.
```

Architectural uncertainty is a design problem, not a coding problem.

---

## Identity Core Policy Requirement

The Identity Core must expose domain policies, e.g.:

```ts
CanUserBecomeAgentPolicy
CanUserVerifyPropertyPolicy
CanUserPostListingPolicy
```

These policies belong **inside** Identity/Trust domains, never inside OwnIt.

---

## Desired Final State for OwnIt UG v2

OwnIt UG should shrink to contain only:

```
apps/
 ├── ownit-mobile-pwa
 ├── ownit-api
 ├── ownit-admin

facades/
 ├── property-facade
 ├── trust-facade
 ├── search-facade

configuration/
 ├── branding
 ├── feature-flags
 ├── country-rules

analytics/
 ├── tracking
 ├── telemetry

ui/
 ├── components
 ├── layouts
 ├── pages
```

Everything else must be sourced from **CREFTYS** packages.

---

## Enforcement Rules (CI / CD)

1. OwnIt UG contains **zero domain logic** – verified by import analysis.
2. Event contracts are **Tier -1** and are built first.
3. Brand facades sit between OwnIt and domain cores.
4. The Six Invariant Questions are **mandatory** before every feature ADR.
5. CI **blocks** any import that bypasses public package APIs (e.g., importing deeply from a package’s `src/` internals).

If these five rules are enforced, OwnIt UG v2 will remain a true Tier‑3 flagship brand built on top of the **CREFTYS UDEOS** rather than becoming a second competing platform inside the monorepo.