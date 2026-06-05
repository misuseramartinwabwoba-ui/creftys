const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') walk(fullPath);
    } else if (file === 'tsconfig.json' || file === 'tsconfig.base.json') {
      try {
        const raw = fs.readFileSync(fullPath, 'utf8');
        const config = JSON.parse(raw);
        if (config.compilerOptions) {
          let changed = false;

          // Remove the truly dangerous options (deprecated in TS6)
          if ('baseUrl' in config.compilerOptions) {
            delete config.compilerOptions.baseUrl;
            changed = true;
          }
          if ('paths' in config.compilerOptions) {
            delete config.compilerOptions.paths;
            changed = true;
          }

          // Ensure modern module resolution
          if (config.compilerOptions.moduleResolution !== 'bundler') {
            config.compilerOptions.moduleResolution = 'bundler';
            changed = true;
          }

          // DO NOT touch ignoreDeprecations – it's needed to silence tsup injection
          // If you want to enforce it, uncomment the next lines:
          // if (config.compilerOptions.ignoreDeprecations !== '6.0') {
          //   config.compilerOptions.ignoreDeprecations = '6.0';
          //   changed = true;
          // }

          if (changed) {
            fs.writeFileSync(fullPath, JSON.stringify(config, null, 2) + '\n');
            console.log(`✅ Sanitized (kept ignoreDeprecations): ${fullPath}`);
          }
        }
      } catch (e) {
        console.log(`❌ Error parsing ${fullPath}: ${e.message}`);
      }
    }
  });
};

walk('.');
console.log('🏁 Sanitisation complete. ignoreDeprecations is now preserved.');
