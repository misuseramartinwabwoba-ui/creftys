#!/bin/bash
echo "🔍 Checking architectural boundaries..."
VIOLATIONS=0
check_rule() {
    local src_dir="$1"
    shift
    local forbidden="$@"
    for pkg in $forbidden; do
        if grep -r "@creftys/${pkg}" "$src_dir/src" 2>/dev/null; then
            echo "❌ $src_dir imports @creftys/${pkg} – not allowed"
            VIOLATIONS=$((VIOLATIONS+1))
        fi
    done
}
# Kernel must not import anything else
if grep -r "@creftys/" packages/00-kernel/shared-types/src 2>/dev/null; then
    echo "❌ shared-types imports other Creftys packages – not allowed"
    VIOLATIONS=$((VIOLATIONS+1))
fi
# Constitutional may only import shared-types, identity-core, evidence-core
check_rule "packages/01-constitutional/identity-core" "shared-domain location-core legal-core verification-engine valuation-engine"
check_rule "packages/01-constitutional/evidence-core" "shared-domain location-core"
check_rule "packages/01-constitutional/spatial-core" "shared-domain"
check_rule "packages/01-constitutional/event-core" "shared-domain"
# trust-core is allowed to import identity-core and evidence-core
check_rule "packages/01-constitutional/trust-core" "shared-domain location-core"  # identity and evidence are allowed
# Domain may not import engines or brands
check_rule "packages/02-domain/shared-domain" "verification-engine fraud-engine valuation-engine workflow-engine"
check_rule "packages/02-domain/legal-core" "verification-engine valuation-engine"
check_rule "packages/02-domain/location-core" "verification-engine"
if [ $VIOLATIONS -eq 0 ]; then
    echo "✅ Boundaries clean"
else
    echo "❌ $VIOLATIONS boundary violations found"
    exit 1
fi
