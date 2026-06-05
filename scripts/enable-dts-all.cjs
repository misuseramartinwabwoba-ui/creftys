const fs = require('fs');
const path = require('path');

const packagesDir = './packages';
const dirs = fs.readdirSync(packagesDir).filter(d => fs.statSync(path.join(packagesDir, d)).isDirectory());

for (const pkg of dirs) {
  const configPath = path.join(packagesDir, pkg, 'tsup.config.ts');
  let content = '';
  let needsUpdate = false;

  if (fs.existsSync(configPath)) {
    content = fs.readFileSync(configPath, 'utf8');
    if (!content.includes('dts: true') && !content.includes('dts: {')) {
      if (content.includes('dts: false')) {
        content = content.replace(/dts:\s*false/, 'dts: true');
        needsUpdate = true;
        console.log(`🔧 Fixed dts: false -> true for ${pkg}`);
      } else if (!content.includes('dts:')) {
        content = content.replace(/format:\s*\[([^\]]+)\],/, `format: [$1],\n  dts: true,`);
        needsUpdate = true;
        console.log(`✅ Added dts: true to ${pkg}`);
      }
    } else {
      console.log(`✅ dts already correct for ${pkg}`);
    }
  } else {
    content = `import { defineConfig } from 'tsup';\nexport default defineConfig({\n  entry: ['src/index.ts'],\n  format: ['cjs', 'esm'],\n  dts: true,\n  clean: true,\n  sourcemap: true,\n});\n`;
    needsUpdate = true;
    console.log(`📄 Created tsup.config.ts for ${pkg}`);
  }

  if (needsUpdate) {
    fs.writeFileSync(configPath, content);
    console.log(`✅ Updated ${pkg}/tsup.config.ts`);
  }
}
console.log('🏁 DTS enabled for all packages');
