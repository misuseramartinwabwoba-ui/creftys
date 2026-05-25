import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const packagesDir = path.join(process.cwd(), 'packages');
const dirs = fs.readdirSync(packagesDir, { withFileTypes: true })
  .filter(d => d.isDirectory())
  .map(d => path.join(packagesDir, d.name));

function findTypeFile(srcDir, typeName) {
  const results = [];
  function walk(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    for (const ent of entries) {
      const full = path.join(dir, ent.name);
      if (ent.isFile() && ent.name.endsWith('.ts') && ent.name !== 'index.ts') {
        results.push(full);
      } else if (ent.isDirectory()) {
        walk(full);
      }
    }
  }
  walk(srcDir);
  for (const filePath of results) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const re = new RegExp(`(^|[^a-zA-Z0-9])export\\s+(type|interface)\\s+${typeName}\\b`);
    if (re.test(content)) {
      return './' + path.relative(srcDir, filePath).replace(/\\/g, '/').replace(/\.ts$/, '');
    }
  }
  return null;
}

for (const pkgDir of dirs) {
  const indexPath = path.join(pkgDir, 'src', 'index.ts');
  if (!fs.existsSync(indexPath)) continue;
  let content = fs.readFileSync(indexPath, 'utf-8');

  const exportMatch = content.match(/export\s+type\s*\{([^}]*)\}/s);
  if (!exportMatch) continue;
  const exportedTypes = exportMatch[1]
    .split(',')
    .map(s => s.trim())
    .filter(t => /^[A-Za-z_]\w*$/.test(t));

  const importTypeRegex = /import\s+type\s*\{([^}]*)\}/g;
  const importedSet = new Set();
  let m;
  while ((m = importTypeRegex.exec(content)) !== null) {
    m[1].split(',').forEach(t => importedSet.add(t.trim()));
  }

  const localDefRegex = /^[ \t]*(export\s+)?(type|interface)\s+(\w+)/gm;
  let local;
  while ((local = localDefRegex.exec(content)) !== null) {
    importedSet.add(local[3]);
  }

  const missing = exportedTypes.filter(t => !importedSet.has(t));
  if (missing.length === 0) continue;

  const srcDir = path.join(pkgDir, 'src');
  const typeFileMap = new Map();
  for (const typeName of missing) {
    const rel = findTypeFile(srcDir, typeName);
    if (rel) typeFileMap.set(typeName, rel);
  }

  const fileToTypes = new Map();
  for (const [typeName, relPath] of typeFileMap.entries()) {
    if (!fileToTypes.has(relPath)) fileToTypes.set(relPath, []);
    fileToTypes.get(relPath).push(typeName);
  }

  const newImports = [];
  for (const [relPath, types] of fileToTypes.entries()) {
    newImports.push(`import type { ${types.join(', ')} } from "${relPath}";`);
  }

  const importLines = content.match(/^import\s.*/gm);
  if (importLines && importLines.length > 0) {
    const lastLine = importLines[importLines.length - 1];
    const pos = content.lastIndexOf(lastLine) + lastLine.length;
    content = content.slice(0, pos) + '\n' + newImports.join('\n') + content.slice(pos);
  } else {
    content = newImports.join('\n') + '\n' + content;
  }

  fs.writeFileSync(indexPath, content, 'utf-8');
  console.log('Fixed imports in', indexPath);
}
