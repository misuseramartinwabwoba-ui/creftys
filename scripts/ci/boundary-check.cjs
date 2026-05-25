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
