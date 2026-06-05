const fs = require('fs');
const path = require('path');

const walk = (dir) => {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    const full = path.join(dir, item);
    if (fs.statSync(full).isDirectory()) {
      if (item !== 'node_modules' && item !== '.git' && item !== 'dist') {
        walk(full);
      }
    } else if (item === 'tsconfig.json' || item === 'tsconfig.base.json') {
      try {
        const cfg = JSON.parse(fs.readFileSync(full, 'utf8'));
        if (cfg.compilerOptions) {
          let changed = false;
          if (cfg.compilerOptions.baseUrl) {
            delete cfg.compilerOptions.baseUrl;
            changed = true;
          }
          if (cfg.compilerOptions.ignoreDeprecations) {
            delete cfg.compilerOptions.ignoreDeprecations;
            changed = true;
          }
          if (cfg.compilerOptions.paths) {
            delete cfg.compilerOptions.paths;
            changed = true;
          }
          if (cfg.compilerOptions.moduleResolution !== 'bundler') {
            cfg.compilerOptions.moduleResolution = 'bundler';
            changed = true;
          }
          if (changed) {
            fs.writeFileSync(full, JSON.stringify(cfg, null, 2) + '\n');
            console.log('✓', full);
          }
        }
      } catch (e) {
        console.error('✗', full, e.message);
      }
    }
  }
};

walk('.');
console.log('✅ All tsconfig files sanitized');
