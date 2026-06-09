# ADR-002: Phase 0 – Tier -1 Contract Foundation Closed

**Date:** 2026-06-09  
**Status:** Accepted

## Context

The CREFTYS platform required a single, immutable event contract layer before any domain engines or brands could be built. Multiple conflicting `DomainEvent` definitions existed in `platform-core`, `ownit-ug-v2/packages/event-contracts`, and `shared-types` itself. This drift threatened the UDEOS execution pipeline.

## Decision

We established `@creftys/shared-types` as the **Tier -1 Shared Kernel** and the sole source of truth for all event contracts. The generic envelope `DomainEvent<TPayload = any>` ensures full type safety per domain. All other definitions were removed.

## Consequences

- ✅ `platform-core/src/types.ts` (leaked DomainEvent) deleted
- ✅ `ownit-ug-v2/packages/event-contracts` (duplicate) deleted
- ✅ `ownit-ug-v2/packages/shared-types` (brand-local copy) deleted
- ✅ `events.ts` rewritten to generic envelope
- ✅ CI import guard (`scripts/ci-import-guard.sh`) blocks deep imports and domain logic in brands
- ✅ Brand facades introduced (`@ownit/property-facade`) to decouple UI from cores
- ✅ `grep` confirms zero source-level duplicates

## Six Invariant Questions

1. **Which domain owns this?** Platform-wide – Shared Kernel  
2. **Which aggregate owns this?** None – this is a contract layer  
3. **Which package owns this?** `@creftys/shared-types`  
4. **Which event triggers this?** None – static contracts  
5. **Which DTO crosses the boundary?** None – contracts define the envelope  
6. **Which policy validates this?** CI import guard + constitution rules
