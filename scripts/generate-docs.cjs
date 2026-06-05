#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const packages = fs.readdirSync('packages').filter(p => fs.statSync(`packages/${p}`).isDirectory());
const corePackages = packages.filter(p => p.endsWith('-core') || p === 'platform-core');
const engines = packages.filter(p => p.endsWith('-engine'));

const doc = `# Creftys OS Architecture

## Core DDD Philosophy
- **Bounded Contexts** – each package is independent.
- **Events as spine** – all state changes are events, validated by event-registry.
- **Single event bus** – platform-core owns EventBus.

## Package Layers
### Kernel Layer
- \`platform-core\` – DAG, lifecycle, event bus
- \`event-registry\` – canonical event catalog

### Domain Cores (${corePackages.length})
${corePackages.map(p => `- \`${p}\` – business logic, aggregates, guards`).join('\n')}

### Engines (${engines.length})
${engines.map(p => `- \`${p}\` – reactive processing, subscribers`).join('\n')}

## Build Order (Critical!)
1. shared-types
2. event-registry
3. platform-core
4. legal-core
5. property-core
6. (others depend on above)

## Governance Rules
- No cross-domain imports (enforced by \`scripts/check-boundaries.js\`)
- DTS must be enabled (enforced by \`scripts/enforce-dts.js\`)
- No unsafe \`execSync\` (pre-commit hook)

## Self-Healing
Run \`node scripts/self-heal.js\` if builds fail.

## For New Developers
1. Read \`.ai-rules.md\`
2. Run \`pnpm install\` at root
3. Build core: \`pnpm --filter platform-core build\`
4. Start OwnIt UG: see \`brands/ownit-ug/README.md\`

## Credits
Designed and built by **SA-KIGGUNDU** (solo founder). This architecture is the result of deep DDD and event‑sourcing expertise. Future team members are expected to maintain the governance standards documented here.
`;
fs.writeFileSync('ARCHITECTURE.md', doc);
console.log('✅ Generated ARCHITECTURE.md');
