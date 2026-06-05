const fs = require('fs');
const path = require('path');

const fixExtends = (file) => {
  try {
    const cfg = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (cfg.extends && cfg.extends !== '../../tsconfig.base.json') {
      const depth = file.split(path.sep).length - 1;
      const correctExtends = '../'.repeat(depth) + 'tsconfig.base.json';
      if (cfg.extends !== correctExtends) {
        cfg.extends = correctExtends;
        fs.writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
        console.log('✓', file, '->', correctExtends);
      }
    }
  } catch (e) {}
};

const walk = (dir) => {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      if (entry !== 'node_modules' && entry !== '.git' && entry !== 'dist') {
        walk(full);
      }
    } else if (entry === 'tsconfig.json') {
      fixExtends(full);
    }
  }
};

walk('.');
console.log('✅ All tsconfig.json extends paths fixed');
