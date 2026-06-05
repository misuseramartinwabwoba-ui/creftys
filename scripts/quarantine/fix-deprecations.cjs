const fs = require('fs');
const path = require('path');

// 1. Fix base tsconfig
const basePath = 'tsconfig.base.json';
const base = JSON.parse(fs.readFileSync(basePath, 'utf8'));
base.compilerOptions.ignoreDeprecations = '*';
fs.writeFileSync(basePath, JSON.stringify(base, null, 2));
console.log('✓ patched tsconfig.base.json');

// 2. Fix every package tsconfig (force ignoreDeprecations = '*')
const packagesDir = 'packages';
const dirs = fs.readdirSync(packagesDir);
for (const dir of dirs) {
  const tsconfigPath = path.join(packagesDir, dir, 'tsconfig.json');
  if (!fs.existsSync(tsconfigPath)) continue;
  const config = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  config.compilerOptions = config.compilerOptions || {};
  config.compilerOptions.ignoreDeprecations = '*';
  fs.writeFileSync(tsconfigPath, JSON.stringify(config, null, 2));
  console.log(`✓ patched ${tsconfigPath}`);
}
console.log('✅ Deprecation suppression applied.');
