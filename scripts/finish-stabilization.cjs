const fs = require('fs');
const path = require('path');

const packagesDir = path.join(__dirname, '..', 'packages');
const dirs = fs.readdirSync(packagesDir);

// 1. Add missing build scripts
dirs.forEach(dir => {
  const pkgPath = path.join(packagesDir, dir, 'package.json');
  if (!fs.existsSync(pkgPath)) return;
  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  if (!pkg.scripts || !pkg.scripts.build) {
    pkg.scripts = pkg.scripts || {};
    pkg.scripts.build = 'tsup src/index.ts --format cjs,esm --dts';
    fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2));
    console.log(`✓ added build script to packages/${dir}/package.json`);
  }
});

// 2. Fix economic-engine tsconfig (remove invalid ignoreDeprecations)
const ecoTsconfig = path.join(packagesDir, 'economic-engine', 'tsconfig.json');
if (fs.existsSync(ecoTsconfig)) {
  const config = JSON.parse(fs.readFileSync(ecoTsconfig, 'utf8'));
  delete config.compilerOptions.ignoreDeprecations;
  config.compilerOptions.moduleResolution = 'bundler';
  fs.writeFileSync(ecoTsconfig, JSON.stringify(config, null, 2));
  console.log('✓ fixed economic-engine tsconfig');
}

// 3. Update stale @creftys/CPOL references in critical non-archive files
const filesToCheck = [
  'packages/lead-routing-engine/jest.config.cjs',
  'scripts/create-cpol.cjs',
  'scripts/create-cpol.js',
  'scripts/wire-cpol.cjs'
];
filesToCheck.forEach(file => {
  const fullPath = path.join(__dirname, '..', file);
  if (!fs.existsSync(fullPath)) return;
  let content = fs.readFileSync(fullPath, 'utf8');
  if (content.includes('@creftys/CPOL')) {
    content = content.replace(/@creftys\/CPOL/g, '@creftys/cpol-core');
    fs.writeFileSync(fullPath, content);
    console.log(`✓ updated CPOL reference in ${file}`);
  }
});

console.log('\n✅ Stabilization script complete.');
