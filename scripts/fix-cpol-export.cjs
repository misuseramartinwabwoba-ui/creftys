const fs = require('fs');
const path = require('path');
const root = process.cwd();
const indexPath = path.join(root, 'packages/cpol-core/src/index.ts');
let content = fs.readFileSync(indexPath, 'utf-8');
if (content.includes('ProofPacket')) {
  console.log('ProofPacket already exported');
  process.exit(0);
}
const srcDir = path.join(root, 'packages/cpol-core/src');
function findDef(dir) {
  const entries = fs.readdirSync(dir, {withFileTypes: true});
  for (const ent of entries) {
    const full = path.join(dir, ent.name);
    if (ent.isFile() && ent.name.endsWith('.ts') && ent.name !== 'index.ts') {
      const fileContent = fs.readFileSync(full, 'utf-8');
      if (/export\s+(type|interface)\s+ProofPacket\b/.test(fileContent)) {
        return './' + path.relative(srcDir, full).replace(/\\/g, '/').replace(/\.ts$/, '');
      }
    } else if (ent.isDirectory()) {
      const res = findDef(full);
      if (res) return res;
    }
  }
  return null;
}
const relPath = findDef(srcDir);
if (relPath) {
  content = 'export type { ProofPacket } from \'' + relPath + '\';\n' + content;
} else {
  content = '// TODO: define proper ProofPacket type\nexport type ProofPacket = any;\n' + content;
}
fs.writeFileSync(indexPath, content, 'utf-8');
console.log('Updated cpol-core/src/index.ts');
