# Creftys OS Architecture

## Core DDD Philosophy
- **Bounded Contexts** – each package is independent.
- **Events as spine** – all state changes are events, validated by event-registry.
- **Single event bus** – platform-core owns EventBus.

## Package Layers
### Kernel Layer
- `platform-core` – DAG, lifecycle, event bus
- `event-registry` – canonical event catalog

### Domain Cores (34)
- `agent-core` – business logic, aggregates, guards
- `ai-orchestration-core` – business logic, aggregates, guards
- `assurica-placements-core` – business logic, aggregates, guards
- `audit-core` – business logic, aggregates, guards
- `brand-core` – business logic, aggregates, guards
- `bridge-core` – business logic, aggregates, guards
- `cpol-core` – business logic, aggregates, guards
- `documents-core` – business logic, aggregates, guards
- `escrow-core` – business logic, aggregates, guards
- `event-sourcing-core` – business logic, aggregates, guards
- `feature-flag-core` – business logic, aggregates, guards
- `geography-core` – business logic, aggregates, guards
- `identity-core` – business logic, aggregates, guards
- `ingestion-core` – business logic, aggregates, guards
- `integrations-core` – business logic, aggregates, guards
- `layicify-core` – business logic, aggregates, guards
- `ledger-core` – business logic, aggregates, guards
- `legal-core` – business logic, aggregates, guards
- `location-core` – business logic, aggregates, guards
- `measurement-core` – business logic, aggregates, guards
- `media-core` – business logic, aggregates, guards
- `messaging-core` – business logic, aggregates, guards
- `notification-core` – business logic, aggregates, guards
- `payments-core` – business logic, aggregates, guards
- `platform-core` – business logic, aggregates, guards
- `policy-core` – business logic, aggregates, guards
- `professional-core` – business logic, aggregates, guards
- `property-core` – business logic, aggregates, guards
- `realm-core` – business logic, aggregates, guards
- `spatial-core` – business logic, aggregates, guards
- `tenant-core` – business logic, aggregates, guards
- `validation-core` – business logic, aggregates, guards
- `valuation-core` – business logic, aggregates, guards
- `workflow-core` – business logic, aggregates, guards

### Engines (10)
- `commission-engine` – reactive processing, subscribers
- `cybong-engine` – reactive processing, subscribers
- `diaspora-engine` – reactive processing, subscribers
- `economic-engine` – reactive processing, subscribers
- `fraud-engine` – reactive processing, subscribers
- `ingestion-engine` – reactive processing, subscribers
- `lead-engine` – reactive processing, subscribers
- `lead-routing-engine` – reactive processing, subscribers
- `valuation-engine` – reactive processing, subscribers
- `verification-engine` – reactive processing, subscribers

## Build Order (Critical!)
1. shared-types
2. event-registry
3. platform-core
4. legal-core
5. property-core
6. (others depend on above)

## Governance Rules
- No cross-domain imports (enforced by `scripts/check-boundaries.js`)
- DTS must be enabled (enforced by `scripts/enforce-dts.js`)
- No unsafe `execSync` (pre-commit hook)

## Self-Healing
Run `node scripts/self-heal.js` if builds fail.

## For New Developers
1. Read `.ai-rules.md`
2. Run `pnpm install` at root
3. Build core: `pnpm --filter platform-core build`
4. Start OwnIt UG: see `brands/ownit-ug/README.md`

## Credits
Designed and built by **SA-KIGGUNDU** (solo founder). This architecture is the result of deep DDD and event‑sourcing expertise. Future team members are expected to maintain the governance standards documented here.
