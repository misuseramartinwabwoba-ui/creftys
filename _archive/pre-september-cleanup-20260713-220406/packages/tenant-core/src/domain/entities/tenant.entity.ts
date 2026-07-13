import type { TenantSettings } from '../value-objects/tenant-settings.vo';
import type { IdentityPolicy } from '../value-objects/identity-policy.vo';
import type { FinancialPolicy } from '../value-objects/financial-policy.vo';
import type { CryptoPolicy } from '../value-objects/crypto-policy.vo';
import type { ComplianceProfile } from '../value-objects/compliance-profile.vo';

export type TenantCategory =
  | "ECONOMIC"
  | "SOCIAL"
  | "INFRASTRUCTURE"
  | "PUBLIC"
  | "KNOWLEDGE"
  | "FINANCIAL"
  | "DIGITAL";

export type JurisdictionCode = "UG" | "KE" | "TZ" | "RW" | "SS" | string;

export type TenantCapability =
  | "identity"
  | "payments"
  | "wallet"
  | "tokenization"
  | "escrow"
  | "verification"
  | "contracts"
  | "marketplace"
  | "analytics"
  | "ai"
  | "geo"
  | "registry"
  | "crypto";

export interface Tenant {
  id: string;
  name: string;
  slug: string;
  displayName: string;
  description?: string;
  category: TenantCategory;
  active: boolean;
  jurisdiction: JurisdictionCode[];
  settings: TenantSettings;
  capabilities: TenantCapability[];
  compliance: ComplianceProfile;
  identityPolicy: IdentityPolicy;
  financialPolicy: FinancialPolicy;
  cryptoPolicy?: CryptoPolicy;
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
