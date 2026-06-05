#!/bin/bash
if grep -Pn 'execSync\(`[^`]*\${' scripts/ --include="*.js" --include="*.ts"; then
  echo "❌ Unsafe execSync with variable interpolation detected. Use safe-exec.mjs (spawn with args array)."
  exit 1
fi
