const fs = require('fs');
const path = require('path');
const violations = [];

function checkTsconfig(file, cfg) {
  const opts = cfg.compilerOptions || {};
  if (opts.baseUrl) violations.push(`${file}: contains "baseUrl"`);
  if (opts.ignoreDeprecations) violations.push(`${file}: contains "ignoreDeprecations"`);
  if (opts.moduleResolution !== 'bundler') violations.push(`${file}: moduleResolution is "${opts.moduleResolution}" (must be "bundler")`);
  if (opts.paths) violations.push(`${file}: contains "paths" mapping`);
}

function checkPackageJson(file, pkg) {
  const deps = pkg.dependencies || {};
  const devDeps = pkg.devDependencies || {};
  if (deps.typescript === 'workspace:*') violations.push(`${file}: typescript dependency uses workspace:*`);
  if (devDeps.typescript === 'workspace:*') violations.push(`${file}: devDependency typescript uses workspace:*`);
  if (pkg.type !== 'module') violations.push(`${file}: "type" is not "module"`);
  if (pkg.main && pkg.main !== './dist/index.cjs') violations.push(`${file}: main is not "./dist/index.cjs"`);
  if (pkg.module && pkg.module !== './dist/index.mjs') violations.push(`${file}: module is not "./dist/index.mjs"`);
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].import !== './dist/index.mjs')
    violations.push(`${file}: exports['.'].import is not ./dist/index.mjs`);
  if (pkg.exports && pkg.exports['.'] && pkg.exports['.'].require !== './dist/index.cjs')
    violations.push(`${file}: exports['.'].require is not ./dist/index.cjs`);
  // Check if src/index.ts exists (barrel)
  const barrel = path.join(path.dirname(file), 'src', 'index.ts');
  if (!fs.existsSync(barrel)) violations.push(`${file}: missing src/index.ts barrel`);
}

function checkTsupConfig(file, content) {
  if (!content.includes('outExtension') || !content.includes('.mjs') || !content.includes('.cjs')) {
    violations.push(`${file}: tsup config does not enforce .mjs/.cjs output`);
  }
}

function walk(dir) {
  const entries = fs.readdirSync(dir);
  for (const entry of entries) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) {
      if (entry !== 'node_modules' && entry !== '.git' && entry !== 'dist') walk(full);
    } else if (entry === 'tsconfig.json' || entry === 'tsconfig.base.json') {
      try {
        const cfg = JSON.parse(fs.readFileSync(full, 'utf8'));
        checkTsconfig(full, cfg);
      } catch (e) {}
    } else if (entry === 'package.json') {
      try {
        const pkg = JSON.parse(fs.readFileSync(full, 'utf8'));
        checkPackageJson(full, pkg);
      } catch (e) {}
    } else if (entry === 'tsup.config.ts') {
      const content = fs.readFileSync(full, 'utf8');
      checkTsupConfig(full, content);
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
