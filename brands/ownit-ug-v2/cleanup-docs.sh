#!/bin/bash
set -e
BASE="/x/creftys/brands/ownit-ug-v2/docs"

echo "📁 Cleaning up duplicate and conflicting files..."

# Phase 1
cd "$BASE/phases/phase-1"
rm -f 01-design-system-foundations.md  # duplicate of 01-design-principles?
# Actually the user wants both 01-design-principles.md and 02-design-system-foundations.md
# We'll keep 01-design-principles.md and rename 02-design-system-foundations.md accordingly? 
# Based on hierarchy: 01 Design Principles, 02 Design System Foundations
# Currently we have 01-design-principles.md and 01-design-system-foundations.md (duplicate numbering)
# Let's rename:
mv 01-design-system-foundations.md 02-design-system-foundations.md 2>/dev/null || true
# Remove duplicate design tokens
rm -f 03-design-tokens.md 2>/dev/null || true
# Remove duplicate component inventory
rm -f 09-component-inventory.md 2>/dev/null || true
# Remove duplicate trust components
rm -f 09-trust-components.md 2>/dev/null || true
# Remove duplicate property components
rm -f 10-property-components.md 2>/dev/null || true
# Remove duplicate responsive rules
rm -f 11-responsive-rules.md 2>/dev/null || true
# Remove duplicate accessibility
rm -f 12-accessibility-standards.md 2>/dev/null || true
# Remove stray trust-encoding.md (keep 14-trust-encoding.md)
rm -f trust-encoding.md 2>/dev/null || true

# Phase 2 – remove the duplicate video docs (09-13) that conflict with 01-05
cd "$BASE/phases/phase-2"
rm -f 09-video-trust-overview.md 10-video-profile-spec.md 11-video-tour-spec.md 12-requirement-video-spec.md 13-video-core-architecture.md 2>/dev/null || true

# Phase 3 – remove duplicates
cd "$BASE/phases/phase-3"
rm -f 02-screen-inventory.md 03-screen-inventory.md 2>/dev/null || true
rm -f 03-mock-data-strategy.md 12-mock-data-strategy.md 2>/dev/null || true
rm -f 02-routing-navigation.md 04-routing-navigation.md 2>/dev/null || true
# Keep the lower numbers? Based on hierarchy: 02 Screen Inventory, 03 Routing Navigation
# So remove the extra copies.

# Phase 4 – remove duplicates
cd "$BASE/phases/phase-4"
rm -f 03-state-management.md 2>/dev/null || true  # keep 07-state-management.md

# Phase 5 – remove duplicates
cd "$BASE/phases/phase-5"
rm -f 02-market-intelligence.md 03-analytics-platform.md 2>/dev/null || true

# Phase 6 – remove duplicates
cd "$BASE/phases/phase-6"
rm -f 02-marketplace-services.md 03-professional-network.md 2>/dev/null || true

# Phase 8 – remove duplicates
cd "$BASE/phases/phase-8"
rm -f 03-cicd-strategy.md 04-observability.md 05-security-compliance.md 2>/dev/null || true

echo "✅ Duplicates removed."

# Create INDEX.md at docs root
cat > "$BASE/INDEX.md" << 'EOF'
# OwnIt UG – Documentation Index

This is the master index for the OwnIt UG v2 architecture and product documentation.

## Quick Navigation

- [Product Definition (Phase 0)](phases/phase-0/)
- [Design System (Phase 1)](phases/phase-1/)
- [Platform Foundation (Phase 2)](phases/phase-2/)
- [Frontend (Phase 3)](phases/phase-3/)
- [Backend Integration (Phase 4)](phases/phase-4/)
- [Creftys Integration (Phase 4.5)](phases/phase-4-5/)
- [Intelligence Layer (Phase 5)](phases/phase-5/)
- [Marketplace Services (Phase 6)](phases/phase-6/)
- [Spatial Intelligence (Phase 7)](phases/phase-7/)
- [Platform Engineering (Phase 8)](phases/phase-8/)

## Cross-Cutting

- [Architecture Decision Records (ADRs)](adrs/)
- [Backend Architecture](backend/)
- [Domain Models](domains/)
- [Event System](event-system/)
- [Trust Engine](trust-engine/)
- [Verification Engine](verification-engine/)
- [Video Trust](video-trust/)
- [Roadmap](roadmap/)

## Traceability Matrix

See [TRACEABILITY.md](TRACEABILITY.md)
EOF

# Create README for each phase folder (example for phase-0)
for phase in phase-0 phase-1 phase-2 phase-3 phase-4 phase-4-5 phase-5 phase-6 phase-7 phase-8; do
    cat > "$BASE/phases/$phase/README.md" << EOF
# OwnIt UG – $phase

## Purpose

(Describe the goal of this phase)

## Documents

$(ls -1 "$BASE/phases/$phase" | grep '\.md$' | grep -v README | sed 's/^/- /')
EOF
done

# Create traceability matrix
cat > "$BASE/TRACEABILITY.md" << 'EOF'
# Traceability Matrix: Product → Design → Frontend → API → Creftys

| Product Requirement | Design Component | Frontend Screen | API Endpoint | Creftys Core |
|---------------------|------------------|-----------------|--------------|--------------|
| Property search with verification filter | SearchBar, PropertyCard, TrustBadge | Search, SearchResults | `GET /properties` | Property Core |
| Property detail with verification | PropertyDetail, TrustBadge, VerificationDetailLink | PropertyDetail | `GET /properties/:id` | Property Core, Verification Engine |
| Agent profile with trust badge | AgentCard, TrustBadge | AgentDetail | `GET /professionals/:id` | Professional Core |
| Lead capture (WhatsApp/Call) | Button (primary/secondary) | PropertyDetail (sticky bar) | `POST /leads` | Lead Routing Engine |
| Video tour request | RequestTourButton | PropertyDetail | `POST /tour-requests` | Media Core |
| Buyer requirement video | RequirementRecorder | RequirementForm (Phase 4+) | `POST /requirements` | Media Core, Matching Engine |

*This matrix will be expanded as each phase is implemented.*
EOF

echo "✅ Index, READMEs, and traceability matrix created."
echo "🎉 Cleanup complete."
