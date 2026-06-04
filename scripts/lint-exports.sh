#!/usr/bin/env bash
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'
failed=0

for index_file in packages/*/src/index.ts; do
    [ -f "$index_file" ] || continue

    # Extract only names that appear directly inside an `export type { ... }` block
    exported=$(awk '/export type \{/,/\}/ {
        if ($0 ~ /export type \{/) next       # skip the opening line
        if ($0 ~ /\}/) { exit }               # stop at closing brace
        print
    }' "$index_file" | grep -oP '\b\w+(?=\s*[,}])' | sort -u)

    for type_name in $exported; do
        # 1) imported via `import type { ... }`
        if grep -qE "import\s+type\s*\{[^}]*\b${type_name}\b" "$index_file"; then
            continue
        fi
        # 2) re‑exported via `export type { ... } from "..."` (already true, but double‑check)
        if grep -qE "export\s+type\s*\{[^}]*\b${type_name}\b[^}]*\}\s*from" "$index_file"; then
            continue
        fi
        # 3) re‑exported via `export { ... } from "..."` (value export)
        if grep -qE "export\s+\{[^}]*\b${type_name}\b[^}]*\}\s*from" "$index_file"; then
            continue
        fi
        # 4) declared directly in the file (type / interface / class)
        if grep -qE "^[[:space:]]*(export[[:space:]]+)?(type|interface|class)\s+${type_name}\b" "$index_file"; then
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
