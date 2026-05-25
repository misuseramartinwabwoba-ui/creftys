import type { IdentityAnchor } from '../value-objects/identity-anchor.vo';
import type { Relationship } from '../value-objects/relationship.vo';
import type { IdentityConsent } from '../value-objects/identity-consent.vo';
import type { IdentityAttestation } from '../value-objects/identity-attestation.vo';
import type { WalletReference } from '../value-objects/wallet-reference.vo';

export type IdentityType = "INDIVIDUAL" | "ORGANIZATION" | "PROPERTY" | "WALLET" | "ASSET" | "DEVICE" | "AGENT";
export type IdentityStatus = "ACTIVE" | "SUSPENDED" | "REVOKED" | "DORMANT";
export type TrustLevel = "UNVERIFIED" | "BASIC" | "VERIFIED" | "HIGH_TRUST" | "SOVEREIGN";

export interface Identity {
  id: string;
  type: IdentityType;
  status: IdentityStatus;
  trustLevel: TrustLevel;
  anchors: IdentityAnchor[];
  relationships: Relationship[];
  consents: IdentityConsent[];
  attestations: IdentityAttestation[];
  wallets?: WalletReference[];
  metadata?: Record<string, unknown>;
  createdAt: Date;
  updatedAt: Date;
}
