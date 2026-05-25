#!/usr/bin/env bash
set -euo pipefail
shopt -s globstar nullglob

# Iterate over every package's index.ts
for idx in packages/*/src/index.ts; do
    pkg_dir="$(dirname "$idx")/.."   # packages/foo
    pkg_src="$(dirname "$idx")"      # packages/foo/src

    # Extract exported type names (handles multi-line 'export type { ... }' blocks)
    exported=$(sed -n '/export type {/,/}/p' "$idx" | grep -oP '\b[A-Za-z_]\w*(?=\s*[,}])' | sort -u)

    # Collect missing types and their source files
    missing=()
    while IFS= read -r type_name; do
        # Skip if already imported in index.ts (any import type { ... } containing this type)
        if grep -qE "import\s+type\s*\{[^}]*\b${type_name}\b" "$idx"; then
            continue
        fi
        # Skip if defined directly in index.ts (type/interface/export type/export interface)
        if grep -qE "^[[:space:]]*(export[[:space:]]+)?(type|interface)\s+${type_name}\b" "$idx"; then
            continue
        fi

        # Find the file that defines this type within the package's src
        def_file=$(grep -rlE "(^|[^a-zA-Z0-9])export\s+(type|interface)\s+${type_name}\b" "$pkg_src" --include='*.ts' | head -1)
        if [ -z "$def_file" ]; then
            continue   # definition not found within package (should not happen)
        fi

        # Compute relative import path from index.ts to def_file (without .ts extension)
        rel_path=$(realpath --relative-to="$pkg_src" "$def_file" | sed 's/\.ts$//')
        # Prefix with ./ if needed
        [[ "$rel_path" != ./* ]] && rel_path="./$rel_path"
        missing+=("$type_name:$rel_path")
    done <<< "$exported"

    if [ ${#missing[@]} -eq 0 ]; then
        continue
    fi

    # Group missing types by source file to create one import per file
    declare -A imports_to_add   # key=rel_path, value=types string
    for entry in "${missing[@]}"; do
        t="${entry%%:*}"
        p="${entry#*:}"
        if [[ -z "${imports_to_add[$p]:-}" ]]; then
            imports_to_add[$p]="$t"
        else
            imports_to_add[$p]="${imports_to_add[$p]}, $t"
        fi
    done

    # Build import lines
    new_imports=''
    for p in "${!imports_to_add[@]}"; do
        types_list="${imports_to_add[$p]}"
        new_imports+="import type { $types_list } from \"$p\";"$'\n'
    done

    # Insert imports right after the last existing import (or at top if no imports)
    if grep -qE '^import\s' "$idx"; then
        last_import_line=$(grep -nE '^import\s' "$idx" | tail -1 | cut -d: -f1)
        # Insert after that line using sed
        sed -i "${last_import_line}a\\${new_imports}" "$idx"
    else
        # No imports yet; insert at line 1
        sed -i "1i\\${new_imports}" "$idx"
    fi

    echo "Fixed imports in $idx"
done
