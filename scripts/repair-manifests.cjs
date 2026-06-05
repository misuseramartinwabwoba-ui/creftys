const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') walk(fullPath);
    } else if (file === 'package.json') {
      try {
        const pkg = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
        let changed = false;

        // Fix legacy @creftys/CPOL to @creftys/cpol-core
        const fixCpol = (obj) => {
          if (obj && obj['@creftys/CPOL']) {
            obj['@creftys/cpol-core'] = 'workspace:*';
            delete obj['@creftys/CPOL'];
            changed = true;
          }
        };

        // Remove incorrect workspace references for external tools
        const removeBadTs = (obj) => {
          if (obj && obj['typescript'] === 'workspace:*') {
            delete obj['typescript'];
            changed = true;
          }
        };

        fixCpol(pkg.dependencies);
        fixCpol(pkg.devDependencies);
        removeBadTs(pkg.dependencies);
        removeBadTs(pkg.devDependencies);

        if (changed) {
          fs.writeFileSync(fullPath, JSON.stringify(pkg, null, 2) + '\n');
          console.log(`✅ Corrected: ${fullPath}`);
        }
      } catch (e) {
        console.error(`❌ Skip corrupted JSON: ${fullPath}`);
      }
    }
  });
};

walk('.');
console.log('🏁 Manifest repair complete.');
