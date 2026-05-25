import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { globSync } from 'glob';

const root = process.cwd();
const pkgJsons = globSync('packages/*/package.json', { cwd: root, absolute: true });

for (const pkgPath of pkgJsons) {
  const pkg = JSON.parse(readFileSync(pkgPath, 'utf-8'));
  if (!pkg.scripts?.build || pkg.scripts.build.trim() !== 'tsup') continue;

  const pkgDir = pkgPath.replace(/\/package\.json$/, '');
  const indexPath = join(pkgDir, 'src', 'index.ts');
  const needIndex = !existsSync(indexPath);

  if (needIndex) {
    mkdirSync(join(pkgDir, 'src'), { recursive: true });
    writeFileSync(indexPath, 'export {};\n');
    console.log(`Created ${indexPath}`);
  }

  // Fix build script
  pkg.scripts.build = 'tsup src/index.ts';
  writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log(`Fixed build script for ${pkg.name}`);
}

console.log('All empty packages repaired.');
