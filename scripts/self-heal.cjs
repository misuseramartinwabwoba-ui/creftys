#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🩺 Self-healing scan started...');

// 1. Check DTS
const hasDTSIssue = !fs.existsSync('packages/platform-core/dist/index.d.ts');
if (hasDTSIssue) {
  console.log('🔧 DTS missing – running enforce-dts.js');
  execSync('node scripts/enforce-dts.js', { stdio: 'inherit' });
  execSync('pnpm --filter platform-core build', { stdio: 'inherit' });
}

// 2. Check for missing node_modules in any package
const packages = fs.readdirSync('packages').filter(p => fs.statSync(`packages/${p}`).isDirectory());
for (const pkg of packages) {
  if (!fs.existsSync(`packages/${pkg}/node_modules`)) {
    console.log(`🔧 Installing dependencies for ${pkg}`);
    execSync(`cd packages/${pkg} && pnpm install`, { stdio: 'inherit' });
  }
}

// 3. Validate event registry
const registry = require('../packages/event-registry/dist/index');
if (!registry.AllowedEvents || registry.AllowedEvents.length === 0) {
  console.error('❌ Event registry corrupted – rebuilding');
  execSync('pnpm --filter event-registry build', { stdio: 'inherit' });
}

console.log('✅ Self-healing complete');
