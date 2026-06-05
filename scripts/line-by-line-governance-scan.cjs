const fs = require('fs');
const path = require('path');

const violations = [];

function checkTsconfig(filePath, config) {
  const opts = config.compilerOptions || {};
  if (opts.baseUrl) violations.push(`${filePath}: baseUrl is present (line with "baseUrl")`);
  if (opts.ignoreDeprecations) violations.push(`${filePath}: ignoreDeprecations is present`);
  if (opts.moduleResolution !== 'bundler') violations.push(`${filePath}: moduleResolution is "${opts.moduleResolution}" (must be "bundler")`);
  if (opts.paths) violations.push(`${filePath}: paths mapping is forbidden`);
}

function checkPackageJson(filePath, pkg) {
  const deps = pkg.dependencies || {};
  const devDeps = pkg.devDependencies || {};
  if (deps.typescript === 'workspace:*') violations.push(`${filePath}: typescript dependency uses workspace:* (forbidden)`);
  if (devDeps.typescript === 'workspace:*') violations.push(`${filePath}: devDependency typescript uses workspace:*`);
  if (pkg.type !== 'module') violations.push(`${filePath}: "type" is not "module"`);
  if (pkg.main && pkg.main !== './dist/index.cjs') violations.push(`${filePath}: main is not "./dist/index.cjs"`);
  if (pkg.module && pkg.module !== './dist/index.mjs') violations.push(`${filePath}: module is not "./dist/index.mjs"`);
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].import !== './dist/index.mjs') violations.push(`${filePath}: exports['.'].import is not ./dist/index.mjs`);
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].require !== './dist/index.cjs') violations.push(`${filePath}: exports['.'].require is not ./dist/index.cjs`);
}

function checkTsupConfig(filePath, content) {
  if (!content.includes('outExtension') || !content.includes('.mjs') || !content.includes('.cjs')) {
    violations.push(`${filePath}: tsup config does not enforce .mjs/.cjs output`);
  }
}

function walk(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (file !== 'node_modules' && file !== '.git' && file !== 'dist') walk(fullPath);
    } else if (file === 'tsconfig.json' || file === 'tsconfig.base.json') {
      try {
        const config = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
        checkTsconfig(fullPath, config);
      } catch (e) {}
    } else if (file === 'package.json') {
      try {
        const pkg = JSON.parse(fs.readFileSync(fullPath, 'utf8'));
        checkPackageJson(fullPath, pkg);
      } catch (e) {}
    } else if (file === 'tsup.config.ts') {
      const content = fs.readFileSync(fullPath, 'utf8');
      checkTsupConfig(fullPath, content);
    }
  }
}

walk('.');
if (violations.length === 0) {
  console.log('✅ No governance violations found.');
} else {
  console.log('❌ Governance violations:\n');
  violations.forEach(v => console.log(`  ${v}`));
  process.exit(1);
}
