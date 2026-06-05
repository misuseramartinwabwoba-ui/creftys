#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const packagesDir = path.join(__dirname, '../packages');
const errors = [];

function scanImports(dir, currentPkg) {
  const files = fs.readdirSync(dir, { withFileTypes: true });
  for (const file of files) {
    if (file.isDirectory()) {
      if (file.name === 'node_modules' || file.name === 'dist') continue;
      scanImports(path.join(dir, file.name), currentPkg);
    } else if (file.name.endsWith('.ts') && !file.name.endsWith('.d.ts')) {
      const content = fs.readFileSync(path.join(dir, file.name), 'utf8');
      const imports = content.match(/from ['"]@creftys\/([^'"]+)['"]/g) || [];
      for (const imp of imports) {
        const targetPkg = imp.match(/@creftys\/([^'"]+)/)[1];
        if (targetPkg !== currentPkg && !allowedDeps(currentPkg, targetPkg)) {
          errors.push(`${currentPkg} -> ${targetPkg} (disallowed cross-domain import in ${file.name})`);
        }
      }
    }
  }
}

function allowedDeps(pkg, target) {
  // Whitelist: platform-core can be imported by anyone; event-registry by platform-core only
  if (target === 'platform-core') return true;
  if (pkg === 'platform-core' && target === 'event-registry') return true;
  // property-core can import legal-core for tenure types (temporary)
  if (pkg === 'property-core' && target === 'legal-core') return true;
  // No other cross imports
  return false;
}

const packages = fs.readdirSync(packagesDir).filter(p => fs.statSync(path.join(packagesDir, p)).isDirectory());
packages.forEach(pkg => scanImports(path.join(packagesDir, pkg), pkg));

if (errors.length) {
  console.error('❌ Boundary violations:\n', errors.join('\n'));
  process.exit(1);
} else {
  console.log('✅ All package boundaries respected');
}
