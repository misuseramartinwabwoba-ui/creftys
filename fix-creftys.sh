#!/bin/bash

echo "--- 🛠️  Starting Creftys Monorepo Repair ---"

# 1. Fix broken imports in legal-core (missing quotes + correct filename)
echo "Fixing imports in legal-core..."
cat > packages/legal-core/src/tenure-rules.ts << 'EOF'
import type { TenureType, LandlordType, TitleDeed } from "./legal.types";

export function canSellKibanja(hasLandlordConsent: boolean): boolean {
  return hasLandlordConsent === true;
}

export function canBeFractional(tenureType: TenureType): boolean {
  return tenureType === 'freehold' || tenureType === 'mailo';
}

export function isFullTitle(tenureType: TenureType): boolean {
  return tenureType === 'freehold' || tenureType === 'mailo' || tenureType === 'leasehold';
}

export function requiresLocalCouncilVerification(tenureType: TenureType): boolean {
  return tenureType === 'customary';
}

export function getTenureHierarchy(tenureType: TenureType): 'superior' | 'subordinate' {
  if (tenureType === 'mailo' || tenureType === 'freehold') return 'superior';
  if (tenureType === 'kibanja' || tenureType === 'kibanja_kabaka' || tenureType === 'land_sale_agreement') return 'subordinate';
  return 'superior';
}

export function isDiasporaEligible(tenureType: TenureType): boolean {
  return isFullTitle(tenureType);
}

export function requiresURAStamp(tenureType: TenureType): boolean {
  return tenureType === 'mailo' || tenureType === 'freehold';
}

export function isNonCitizenEligible(tenureType: TenureType): boolean {
  return tenureType === 'leasehold' || tenureType === 'leasehold_kabaka';
}

export function isKabakaLand(tenureType: TenureType): boolean {
  return tenureType === 'mailo_kabaka' || tenureType === 'leasehold_kabaka' || tenureType === 'kibanja_kabaka';
}

export function canSellOutright(tenureType: TenureType): boolean {
  return tenureType !== 'mailo_kabaka' && tenureType !== 'leasehold_kabaka' && tenureType !== 'kibanja_kabaka';
}

export function requiresAutoRenewal(tenureType: TenureType): boolean {
  return tenureType === 'leasehold_kabaka';
}

export function isBLBLandlord(landlordType: LandlordType): boolean {
  return landlordType === 'BUGANDA_LAND_BOARD';
}

export function isTitleClean(title: TitleDeed): boolean {
  return !title.encumbrances.some(
    e => (e.type === 'MORTGAGE' && !e.dischargeDocumentId) || e.type === 'CAVEAT'
  );
}
EOF

cat > packages/legal-core/src/invariants.ts << 'EOF'
import type { TitleDeed, SaleAgreement, OccupancyInterest, DisputeRecord } from "./legal.types";

export interface InvariantViolation {
  rule: string;
  message: string;
}

export function validateTitleDeed(title: TitleDeed): InvariantViolation[] {
  const violations: InvariantViolation[] = [];

  if (title.tenureType === 'leasehold' && !title.expiryDate) {
    violations.push({ rule: 'LEASEHOLD_EXPIRY', message: 'Leasehold title must have an expiry date.' });
  }

  if (title.tenureType === 'leasehold_kabaka' && !title.autoRenewal) {
    violations.push({ rule: 'KABAKA_LEASE_AUTO_RENEWAL', message: 'Kabaka land lease must carry automatic renewal.' });
  }

  if (!title.ownerName) {
    violations.push({ rule: 'TITLE_NO_OWNER', message: 'Title deed must have an owner name.' });
  }

  return violations;
}

export function validateSaleAgreement(agreement: SaleAgreement): InvariantViolation[] {
  const violations: InvariantViolation[] = [];

  if (!agreement.buyerName || !agreement.sellerName) {
    violations.push({ rule: 'SALE_AGREEMENT_PARTIES', message: 'Sale agreement must name both buyer and seller.' });
  }

  return violations;
}

export function validateOccupancyInterest(interest: OccupancyInterest): InvariantViolation[] {
  const violations: InvariantViolation[] = [];

  if (!interest.endagaanoDocumentId) {
    violations.push({ rule: 'ENDAGAANO_REQUIRED', message: 'Kibanja interest must have an Endagaano document.' });
  }

  if (!interest.landlordConsentDocumentId) {
    violations.push({ rule: 'LANDLORD_CONSENT_RECOMMENDED', message: 'Kibanja interest should have landlord consent.' });
  }

  return violations;
}

export function validateDispute(dispute: DisputeRecord): InvariantViolation[] {
  const violations: InvariantViolation[] = [];

  if (!dispute.propertyId) {
    violations.push({ rule: 'DISPUTE_NO_PROPERTY', message: 'Dispute must reference a property.' });
  }

  return violations;
}
EOF

# 2. Restore legal-core barrel (matches actual file names)
echo "Restoring legal-core barrel..."
cat > packages/legal-core/src/index.ts << 'EOF'
export * from "./legal.types";
export * from "./tenure.engine";
export * from "./mailo.engine";
export * from "./kibanja.engine";
export * from "./busulu.engine";
export * from "./endagaano.engine";
export * from "./foreign-ownership";
export * from "./dispute.engine";
export * from "./caveat.engine";
export * from "./title-status";
export * from "./legal-validation";
EOF

# 3. Clean tsconfigs (no composite, no paths, no references, no declaration maps)
echo "Cleaning tsconfigs..."
node -e "
const fs=require('fs');
['packages/legal-core/tsconfig.json','packages/property-core/tsconfig.json'].forEach(p => {
  const c=JSON.parse(fs.readFileSync(p,'utf8'));
  delete c.compilerOptions.composite;
  delete c.compilerOptions.baseUrl;
  delete c.compilerOptions.paths;
  delete c.references;
  c.compilerOptions.declaration = false;
  c.compilerOptions.declarationMap = false;
  c.include = ['src/**/*.ts'];
  fs.writeFileSync(p, JSON.stringify(c,null,2));
});
"

# 4. Align legal-core package.json for proper ESM/type resolution
echo "Fixing legal-core exports..."
node -e "
const fs=require('fs');
const p='packages/legal-core/package.json';
const pkg=JSON.parse(fs.readFileSync(p,'utf8'));
pkg.type='module';
pkg.main='./dist/index.mjs';
pkg.types='./dist/index.d.mts';
pkg.exports={'.':{import:'./dist/index.mjs', types:'./dist/index.d.mts'}};
fs.writeFileSync(p,JSON.stringify(pkg,null,2));
"

# 5. Clean & rebuild
echo "Cleaning artifacts and rebuilding..."
rm -rf packages/legal-core/dist packages/property-core/dist
pnpm --filter @creftys/legal-core build
pnpm --filter @creftys/property-core build

echo ""
echo "--- ✅ Repair complete ---"
echo "Run 'pnpm --filter @creftys/lead-routing-engine test' to verify."