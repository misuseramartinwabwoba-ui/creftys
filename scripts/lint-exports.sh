#!/usr/bin/env bash
set -euo pipefail

# Lint public API exports: check that every type exported via "export type { ... }"
# is actually imported or defined in the same index.ts file.

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'
failed=0

for index_file in packages/*/src/index.ts; do
    [ -f "$index_file" ] || continue

    # Extract type names from export type { ... } blocks (multi-line supported)
    exported=$(sed -n '/export type {/,/}/p' "$index_file" | grep -oP '\b\w+(?=\s*[,}])' | sort -u)

    for type_name in $exported; do
        # Check if it's imported (import type { ... })
        if grep -qE "import\s+type\s*\{[^}]*\b${type_name}\b" "$index_file"; then
            continue
        fi
        # Check if it's declared locally (type/interface/export type/export interface)
        if grep -qE "^[[:space:]]*(export[[:space:]]+)?(type|interface)\s+${type_name}\b" "$index_file"; then
            continue
        fi
        echo -e "${RED}[ERROR]${NC} $index_file exports type '$type_name' but does not import or define it."
        failed=1
    done
done

if [ $failed -eq 1 ]; then
    echo -e "\n${RED}Public API integrity check failed. Fix missing type imports before committing.${NC}"
    exit 1
else
    echo -e "${GREEN}All public API exports are valid.${NC}"
    exit 0
fi
