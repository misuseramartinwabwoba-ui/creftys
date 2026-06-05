#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const packagesDir = path.join(__dirname, '../packages');

function enforceDTS(pkgPath) {
  const tsconfigPath = path.join(pkgPath, 'tsconfig.json');
  if (!fs.existsSync(tsconfigPath)) return;
  const tsconfig = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  if (tsconfig.compilerOptions?.declaration === false) {
    console.warn(`⚠️ Fixing DTS in ${path.basename(pkgPath)}: declaration was false -> true`);
    tsconfig.compilerOptions.declaration = true;
    fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2));
  }
  // Ensure tsup.config.ts has dts: true
  const tsupPath = path.join(pkgPath, 'tsup.config.ts');
  if (fs.existsSync(tsupPath)) {
    let content = fs.readFileSync(tsupPath, 'utf8');
    if (!content.includes('dts: true')) {
      content = content.replace(/dts:\s*false/, 'dts: true');
      if (!content.includes('dts:')) {
        content = content.replace(/format:.*/, `$&\n  dts: true,`);
      }
      fs.writeFileSync(tsupPath, content);
      console.log(`✅ Fixed tsup.config.ts in ${path.basename(pkgPath)}`);
    }
  }
}

const packages = fs.readdirSync(packagesDir).filter(p => fs.statSync(path.join(packagesDir, p)).isDirectory());
packages.forEach(p => enforceDTS(path.join(packagesDir, p)));
console.log('✅ DTS enforcement complete');
