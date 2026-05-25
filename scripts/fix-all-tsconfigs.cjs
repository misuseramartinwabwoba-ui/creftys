const fs = require('fs');
const path = require('path');

function safeUpdateTsconfig(filePath) {
  try {
    const raw = fs.readFileSync(filePath, 'utf8');
    const config = JSON.parse(raw);
    if (!config.compilerOptions) config.compilerOptions = {};

    // Replace deprecated moduleResolution
    if (config.compilerOptions.moduleResolution === 'node10') {
      config.compilerOptions.moduleResolution = 'bundler';
    }

    // Set valid ignoreDeprecations (TypeScript 6.0 expects semver string like "6.0")
    config.compilerOptions.ignoreDeprecations = '6.0';

    fs.writeFileSync(filePath, JSON.stringify(config, null, 2));
    console.log(`✓ ${filePath}`);
  } catch (err) {
    console.error(`✗ SKIPPED ${filePath} – ${err.message}`);
  }
}

// 1. Base tsconfig
if (fs.existsSync('tsconfig.base.json')) {
  safeUpdateTsconfig('tsconfig.base.json');
}

// 2. All packages
const packagesDir = 'packages';
if (fs.existsSync(packagesDir)) {
  const dirs = fs.readdirSync(packagesDir);
  dirs.forEach(dir => {
    const tsconfigPath = path.join(packagesDir, dir, 'tsconfig.json');
    if (fs.existsSync(tsconfigPath)) {
      safeUpdateTsconfig(tsconfigPath);
    }
  });
}

// 3. API gateway
if (fs.existsSync('apps/api-gateway/tsconfig.json')) {
  safeUpdateTsconfig('apps/api-gateway/tsconfig.json');
}

console.log('✅ All tsconfig files processed.');
