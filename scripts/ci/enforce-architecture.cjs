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
