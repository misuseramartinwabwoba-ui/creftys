#!/bin/bash
# Install the import guard as a pre-commit hook
cp scripts/ci-import-guard.sh .git/hooks/pre-commit
chmod +x .git/hooks/pre-commit
echo "✅ Pre-commit hook installed (runs ci-import-guard.sh)"
