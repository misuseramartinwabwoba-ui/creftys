#!/usr/bin/env bash
set -e

echo "🔧 Setting up architectural boundaries..."

# 1. Architecture document
mkdir -p docs
cat > docs/architecture.md << 'EOF'
# Creftys / OwnIt UG Monorepo — Architecture & System Rules

> Strict boundaries + explicit contracts + deterministic trust scoring  
> Domain‑driven, multi‑package TypeScript monorepo

## 1. System Overview
...
EOF

# 2. CI boundary checker
mkdir -p scripts/ci
cat > scripts/ci/boundary-check.cjs << 'CHECKEOF'
const fs = require('fs');
const path = require('path');

const PACKAGES_DIR = path.resolve(__dirname, '..', '..', 'packages');
const errors = [];

// Check for cross-package /src imports
const packageDirs = fs.readdirSync(PACKAGES_DIR).filter(dir => {
  const full = path.join(PACKAGES_DIR, dir);
  return fs.statSync(full).isDirectory() && dir !== 'node_modules';
});

for (const pkg of packageDirs) {
  const srcDir = path.join(PACKAGES_DIR, pkg, 'src');
  if (!fs.existsSync(srcDir)) continue;

  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const entry of entries) {
      const entryPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name === 'node_modules' || entry.name === 'tests') continue;
        walk(entryPath);
      } else if (entry.name.endsWith('.ts') || entry.name.endsWith('.tsx')) {
        const content = fs.readFileSync(entryPath, 'utf8');
        // Look for relative imports that go up and into another package's /src
        const relativeImportRegex = /from\s+['"](\.[^'"]*(?:\/src\/[^'"]*))['"]/g;
        let match;
        while ((match = relativeImportRegex.exec(content)) !== null) {
          errors.push(`${pkg}: ${entryPath} imports "${match[1]}" which may cross package boundaries`);
        }
      }
    }
  }
  walk(srcDir);
}

// Check barrel files completeness (simple check: ensure index.ts exists and re-exports something)
for (const pkg of packageDirs) {
  const barrelPath = path.join(PACKAGES_DIR, pkg, 'src', 'index.ts');
  if (!fs.existsSync(barrelPath)) {
    errors.push(`${pkg}: missing src/index.ts (public barrel file)`);
  }
}

if (errors.length > 0) {
  console.error('❌ Boundary violations found:');
  errors.forEach(e => console.error('  -', e));
  process.exit(1);
} else {
  console.log('✅ All package boundaries intact');
}
CHECKEOF

# 3. ESLint config (merges with existing .eslintrc.cjs)
cat > .eslintrc.boundaries.cjs << 'ESLEOF'
// Use alongside your existing eslint config. Add as second config or merge.
module.exports = {
  rules: {
    // Disallow importing from another package's /src internals
    "no-restricted-imports": ["error", {
      "patterns": ["../*/src/*", "../../*/src/*"],
      "paths": [{
        "name": ".",
        "message": "Do not import across packages using relative paths. Use the package name (@creftys/...)."
      }]
    }],
    // Enforce barrel files
    "import/no-internal-modules": ["error", {
      "allow": ["@creftys/*", "src/*"]
    }]
  }
};
ESLEOF

# 4. AI safe development prompt
cat > .ai-dev-prompt.md << 'AIDEOF'
# AI Development Prompt — Creftys / OwnIt UG

You are working in a domain‑driven, multi‑package TypeScript monorepo.

## Absolute Rules
- Never import from another package's `/src` directory — use the package name (`@creftys/...`).
- Every package exposes a public API via `src/index.ts` — check that exports exist before importing.
- CPOL is an external verification layer; it enriches, never modifies domain entities.
- Trust scoring (`computeTrustScore`) must remain deterministic — no I/O, no side effects.
- Maintain DDD folder structure: entities, value-objects, services.

## When Generating or Modifying Code
- Respect package boundaries.
- Only call public APIs from application services.
- Do not duplicate types across packages.
- Ensure all types and functions used are explicitly exported from the owning package's barrel.

## Common Errors to Avoid
- TS2305 → missing barrel export.
- TS6059 → cross‑package source leakage.
- Importing `../agent-core/src/...` instead of `@creftys/agent-core`.
AIDEOF

echo "✅ Boundaries setup complete."
echo ""
echo "📚 Architecture doc:    docs/architecture.md"
echo "🚨 CI boundary checker:  scripts/ci/boundary-check.cjs"
echo "🔒 ESLint boundary rules: .eslintrc.boundaries.cjs"
echo "🧠 AI dev prompt:        .ai-dev-prompt.md"
echo ""
echo "Next steps:"
echo "  1. Optionally merge .eslintrc.boundaries.cjs into your .eslintrc.cjs"
echo "  2. Run: node scripts/ci/boundary-check.cjs  (to verify boundaries now)"
echo "  3. Commit all files."
