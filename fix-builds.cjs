const fs = require('fs');
const path = require('path');

const packagesDir = path.join(process.cwd(), 'packages');
const dirs = fs.readdirSync(packagesDir, { withFileTypes: true })
  .filter(d => d.isDirectory());

for (const d of dirs) {
  const pkgPath = path.join(packagesDir, d.name, 'package.json');
  if (!fs.existsSync(pkgPath)) continue;

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf-8'));
  
  // Only target packages using 'tsup' as their build script
  if (pkg.scripts && pkg.scripts.build && pkg.scripts.build.includes('tsup')) {
    const srcDir = path.join(packagesDir, d.name, 'src');
    const indexPath = path.join(srcDir, 'index.ts');

    // Ensure src directory exists
    if (!fs.existsSync(srcDir)) {
      fs.mkdirSync(srcDir, { recursive: true });
    }

    // Create entry point if missing
    if (!fs.existsSync(indexPath)) {
      fs.writeFileSync(indexPath, 'export {};\n');
      console.log(`[Created] ${d.name}/src/index.ts`);
    }

    // Force build script to include explicit entry point
    if (pkg.scripts.build !== 'tsup src/index.ts') {
      pkg.scripts.build = 'tsup src/index.ts';
      fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
      console.log(`[Updated] ${d.name}/package.json build script`);
    }
  }
}
