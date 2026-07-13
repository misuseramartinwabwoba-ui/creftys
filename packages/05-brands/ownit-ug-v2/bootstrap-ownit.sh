#!/bin/bash
set -e
ROOT="/x/creftys/brands/ownit-ug-v2"
cd "$ROOT"

echo "=== 1. Remove duplicate root markdown files ==="
rm -f TRUST-STATE-MACHINE.md SEARCH-RANKING-ALGORITHM.md 2>/dev/null || true

echo "=== 2. Move empty placeholder apps OUT of workspace (archive) ==="
mkdir -p archive/future-apps
for app in ownit-investor ownit-partners ownit-professionals ownit-agencies; do
    if [ -d "apps/$app" ]; then
        mv "apps/$app" "archive/future-apps/$app"
        echo "Archived $app"
    fi
done

echo "=== 3. Create root package.json ==="
cat > package.json << 'PKG'
{
  "name": "ownit-ug-v2",
  "private": true,
  "packageManager": "pnpm@10.0.0",
  "scripts": {
    "build": "turbo build",
    "dev": "turbo dev",
    "test": "turbo test",
    "lint": "turbo lint",
    "clean": "turbo clean && rm -rf node_modules"
  },
  "devDependencies": {
    "turbo": "^2.0.0",
    "typescript": "^5.4.0"
  }
}
PKG

echo "=== 4. Create pnpm-workspace.yaml (active workspaces only) ==="
cat > pnpm-workspace.yaml << 'YAML'
packages:
  - 'apps/*'
  - 'packages/*'
  - 'cores/*'
  - 'engines/*'
  - 'services/*'
  - 'spatial/*'
  - 'integrations/*'
  - 'ai/*'
YAML

echo "=== 5. Create turbo.json ==="
cat > turbo.json << 'TURBO'
{
  "$schema": "https://turbo.build/schema.json",
  "globalDependencies": ["**/.env.*local"],
  "tasks": {
    "build": {
      "dependsOn": ["^build"],
      "outputs": ["dist/**", ".next/**"]
    },
    "dev": {
      "cache": false,
      "persistent": true
    },
    "test": {
      "dependsOn": ["build"],
      "inputs": ["src/**/*.tsx", "src/**/*.ts", "test/**/*.ts"]
    },
    "lint": {
      "outputs": []
    },
    "clean": {
      "cache": false
    }
  }
}
TURBO

echo "=== 6. Create root tsconfig.base.json ==="
cat > tsconfig.base.json << 'TSBASE'
{
  "compilerOptions": {
    "target": "ES2020",
    "module": "commonjs",
    "lib": ["ES2020"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "resolveJsonModule": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "composite": true,
    "incremental": true
  }
}
TSBASE

echo "=== 7. Create shared-types package ==="
mkdir -p packages/shared-types/src
cat > packages/shared-types/package.json << 'SHARED'
{
  "name": "@ownit/shared-types",
  "version": "0.1.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "peerDependencies": {
    "typescript": ">=5.0.0"
  }
}
SHARED

cat > packages/shared-types/tsconfig.json << 'TS'
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}
TS

cat > packages/shared-types/src/index.ts << 'TYPES'
export type UUID = string;

export enum UserRole {
  VISITOR = "visitor",
  BUYER = "buyer",
  OWNER = "owner",
  AGENT = "agent",
  BROKER = "broker",
  LAWYER = "lawyer",
  VALUER = "valuer",
  DEVELOPER = "developer",
  ADMIN = "admin"
}

export enum VerificationLevel {
  UNVERIFIED = 0,
  PHONE_VERIFIED = 1,
  IDENTITY_VERIFIED = 2,
  PROFESSIONAL_VERIFIED = 3,
  PROPERTY_VERIFIED = 4,
  VIDEO_VERIFIED = 5,
  TRUST_CERTIFIED = 6,
  PREMIUM_TRUSTED = 7
}

export interface DomainEvent<TPayload = any> {
  id: UUID;
  type: string;
  aggregateId: UUID;
  aggregateType: string;
  version: number;
  timestamp: string;
  payload: TPayload;
}
TYPES

echo "=== 8. Create event contracts with envelope support ==="
mkdir -p packages/event-contracts/src
cat > packages/event-contracts/package.json << 'EVT'
{
  "name": "@ownit/event-contracts",
  "version": "0.1.0",
  "private": true,
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsc",
    "dev": "tsc --watch"
  },
  "dependencies": {
    "@ownit/shared-types": "workspace:*"
  },
  "peerDependencies": {
    "typescript": ">=5.0.0"
  }
}
EVT

cat > packages/event-contracts/tsconfig.json << 'TS'
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "outDir": "./dist",
    "rootDir": "./src"
  },
  "include": ["src/**/*"]
}
TS

mkdir -p packages/event-contracts/src/events
cat > packages/event-contracts/src/events/property.events.ts << 'PROP'
import { DomainEvent, UUID } from '@ownit/shared-types';

export interface PropertyCreatedPayload {
  propertyId: UUID;
  ownerId: UUID;
  listingType: 'sale' | 'rent';
  title: string;
  location: string;
}

export type PropertyCreatedEvent = DomainEvent<PropertyCreatedPayload>;

export interface PropertyVerifiedPayload {
  propertyId: UUID;
  verificationLevel: number;
  verifiedBy: UUID;
}

export type PropertyVerifiedEvent = DomainEvent<PropertyVerifiedPayload>;
PROP

cat > packages/event-contracts/src/events/identity.events.ts << 'ID'
import { DomainEvent, UUID, UserRole } from '@ownit/shared-types';

export interface UserRegisteredPayload {
  userId: UUID;
  phone: string;
  roles: UserRole[];
}

export type UserRegisteredEvent = DomainEvent<UserRegisteredPayload>;
ID

cat > packages/event-contracts/src/events/trust.events.ts << 'TRUST'
import { DomainEvent, UUID, VerificationLevel } from '@ownit/shared-types';

export interface TrustLevelChangedPayload {
  userId: UUID;
  oldLevel: VerificationLevel;
  newLevel: VerificationLevel;
}

export type TrustLevelChangedEvent = DomainEvent<TrustLevelChangedPayload>;
TRUST

cat > packages/event-contracts/src/events/verification.events.ts << 'VER'
import { DomainEvent, UUID } from '@ownit/shared-types';

export interface ProfessionalVerifiedPayload {
  professionalId: UUID;
  verificationLevel: number;
  verifiedBy: UUID;
}

export type ProfessionalVerifiedEvent = DomainEvent<ProfessionalVerifiedPayload>;
VER

cat > packages/event-contracts/src/events/lead.events.ts << 'LEAD'
import { DomainEvent, UUID } from '@ownit/shared-types';

export interface LeadGeneratedPayload {
  leadId: UUID;
  propertyId: UUID;
  type: 'call' | 'whatsapp' | 'message';
  source: 'direct' | 'tiktok' | 'facebook' | 'whatsapp' | 'referral';
  userId?: UUID;
}

export type LeadGeneratedEvent = DomainEvent<LeadGeneratedPayload>;
LEAD

cat > packages/event-contracts/src/event-catalog.ts << 'CAT'
export const EventCatalog = {
  UserRegistered: 'identity.user.registered',
  ProfessionalVerified: 'verification.professional.verified',
  PropertyCreated: 'property.created',
  PropertyVerified: 'property.verified',
  TrustLevelChanged: 'trust.level.changed',
  LeadGenerated: 'lead.generated'
} as const;
CAT

cat > packages/event-contracts/src/index.ts << 'IDX'
export * from './event-catalog';
export * from './events/property.events';
export * from './events/identity.events';
export * from './events/trust.events';
export * from './events/verification.events';
export * from './events/lead.events';
IDX

echo "=== 9. Add minimal package.json to existing apps (if missing) ==="
[ -f "apps/ownit-mobile-pwa/package.json" ] || cat > apps/ownit-mobile-pwa/package.json << 'PWA'
{
  "name": "@ownit/mobile-pwa",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview"
  }
}
PWA

[ -f "apps/ownit-api/package.json" ] || cat > apps/ownit-api/package.json << 'API'
{
  "name": "@ownit/api",
  "private": true,
  "version": "0.0.0",
  "scripts": {
    "dev": "nodemon src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js"
  }
}
API

echo "=== 10. Install dependencies ==="
pnpm install

echo ""
echo "✅ Bootstrap complete."
echo ""
echo "Next steps (recommended order):"
echo "  1. cores/identity-core   (depends on shared-types, event-contracts)"
echo "  2. cores/verification-core"
echo "  3. cores/trust-core"
echo "  4. cores/property-core"
echo "  5. services/property-service"
echo "  6. apps/ownit-api"
echo "  7. apps/ownit-mobile-pwa"
echo ""
echo "Run 'pnpm dev' to start developing."
