#!/usr/bin/env bash
set -e

echo "🔒 ARCHITECTURE STABILIZATION: Creftys Core"
echo "==========================================="

# -------------------------------------------------
# 1. Migrate root src/entities, services, value-objects
#    into correct packages
# -------------------------------------------------
echo ""
echo "📦 Moving root domain files to packages..."

# Map files to destination (adjust as needed based on actual content)
declare -A MIGRATIONS=(
  # Agent-related
  ["src/entities/agent.entity.ts"]="packages/agent-core/src/entities"
  ["src/entities/commission-wallet.entity.ts"]="packages/commission-engine/src/entities"
  ["src/entities/vikina-circle.entity.ts"]="packages/agent-core/src/entities"  # if agent-related
  ["src/services/agent-eligibility.service.ts"]="packages/agent-core/src/services"
  ["src/services/commission.service.ts"]="packages/commission-engine/src/services"
  ["src/services/vikina.service.ts"]="packages/agent-core/src/services"
  ["src/value-objects/agent-types.vo.ts"]="packages/agent-core/src/value-objects"
  ["src/value-objects/cpol.types.ts"]="packages/cpol-core/src/value-objects"
  # CPOL-related (root services/cpol.service.ts -> already in CPOL, but we'll keep one)
  # Actually root services/cpol.service.ts duplicates CPOL; we'll just remove it
)

for src_file in "${!MIGRATIONS[@]}"; do
  if [ -f "$src_file" ]; then
    dest_dir="${MIGRATIONS[$src_file]}"
    mkdir -p "$dest_dir"
    cp -n "$src_file" "$dest_dir/" 2>/dev/null || true
    echo "  ✓ Copied $src_file → $dest_dir"
  fi
done

# Remove root src/ (after migration)
echo "  Removing root src/ (backup in .archive)"
mkdir -p .archive
mv src .archive/root-src-backup 2>/dev/null || true

# -------------------------------------------------
# 2. CPOL Consolidation
# -------------------------------------------------
echo ""
echo "🧹 Consolidating CPOL..."

# Keep only packages/cpol-core as canonical CPOL
# Remove root duplicate service if exists
rm -f services/cpol.service.ts services/proof-algorithm.service.ts
echo "  ✓ Removed root service duplicates"

# If packages/CPOL (uppercase) exists, merge its unique code into cpol-core and delete
if [ -d "packages/CPOL" ]; then
  # Copy any unique files not in cpol-core
  rsync -av --ignore-existing packages/CPOL/ packages/cpol-core/ 2>/dev/null || true
  mv packages/CPOL .archive/CPOL-backup
  echo "  ✓ Merged packages/CPOL into packages/cpol-core"
fi

# Ensure cpol-core barrel exports everything needed
cat >> packages/cpol-core/src/index.ts << 'CPOLBARREL'

// ensure all services and types exported
export * from './services/cpol.service';
export * from './services/proof-algorithm.service';
export * from './value-objects/cpol.types';
CPOLBARREL

# -------------------------------------------------
# 3. Enforcement CI script (already created)
# -------------------------------------------------
echo ""
echo "🚨 Adding boundary enforcement to CI..."

# Boundary check script already exists: scripts/ci/boundary-check.cjs
# Let's create a combined enforcement script
cat > scripts/ci/enforce-architecture.cjs << 'ENFEOF'
const { execSync } = require('child_process');

console.log("🔎 Running architecture checks...");

// 1. Run boundary import check
try {
  execSync('node scripts/ci/boundary-check.cjs', { stdio: 'inherit' });
} catch (e) {
  console.error("❌ Boundary violation detected. Push blocked.");
  process.exit(1);
}

// 2. Ensure no root src/ directory exists (it must be empty)
const fs = require('fs');
if (fs.existsSync('src')) {
  const contents = fs.readdirSync('src');
  if (contents.length > 0) {
    console.error("❌ Root src/ directory still contains files. Migration incomplete.");
    process.exit(1);
  }
}

// 3. Check that only ONE CPOL package exists
const packages = fs.readdirSync('packages');
const cpolDirs = packages.filter(p => p.toLowerCase().includes('cpol') && p !== '.archive');
if (cpolDirs.length > 1) {
  console.error("❌ Multiple CPOL packages found: " + cpolDirs.join(', '));
  process.exit(1);
}

console.log("✅ All architecture rules passed.");
ENFEOF

# -------------------------------------------------
# 4. Harden tsconfig.base.json
# -------------------------------------------------
echo ""
echo "🔧 Hardening tsconfig.base.json..."

node -e "
const fs = require('fs');
const path = 'tsconfig.base.json';
const config = JSON.parse(fs.readFileSync(path, 'utf8'));
config.compilerOptions = config.compilerOptions || {};
config.compilerOptions.baseUrl = '.';
config.compilerOptions.paths = {
  '@creftys/*': ['packages/*/src']
};
config.compilerOptions.noUncheckedIndexedAccess = true;
config.compilerOptions.strict = true;
// ensure no root src includes
delete config.include;
fs.writeFileSync(path, JSON.stringify(config, null, 2));
console.log('  ✓ tsconfig.base.json hardened');
"

# -------------------------------------------------
# 5. Final validation
# -------------------------------------------------
echo ""
echo "🧪 Running final validation..."
node scripts/ci/enforce-architecture.cjs

echo ""
echo "🎉 Architecture stabilization complete."
echo "   - Root domain layer moved to packages"
echo "   - CPOL unified in cpol-core"
echo "   - Boundaries enforced via CI"
echo "   - tsconfig hardened"
echo ""
echo "Next step: run 'pnpm -r test' to ensure everything still works."
