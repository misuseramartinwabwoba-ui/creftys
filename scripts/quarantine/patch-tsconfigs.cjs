const fs = require('fs');
const path = require('path');
const dirs = fs.readdirSync('packages');
for (const dir of dirs) {
  const tsconfigPath = path.join('packages', dir, 'tsconfig.json');
  if (!fs.existsSync(tsconfigPath)) continue;
  const config = JSON.parse(fs.readFileSync(tsconfigPath, 'utf8'));
  if (config.compilerOptions && config.compilerOptions.moduleResolution === 'node10') {
    config.compilerOptions.ignoreDeprecations = '6.0';
    fs.writeFileSync(tsconfigPath, JSON.stringify(config, null, 2));
    console.log('patched ' + tsconfigPath);
  }
}
