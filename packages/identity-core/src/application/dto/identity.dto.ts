import type { IdentityAnchor } from '../../domain/value-objects/identity-anchor.vo';
import type { Relationship } from '../../domain/value-objects/relationship.vo';
import type { IdentityAttestation } from '../../domain/value-objects/identity-attestation.vo';
import type { WalletReference } from '../../domain/value-objects/wallet-reference.vo';
import type { IdentityType } from '../../domain/entities/identity.entity';

export interface CreateIdentityDTO {
  type: IdentityType;
  initialAnchor: IdentityAnchor;
}

export interface AddAnchorDTO {
  identityId: string;
  anchor: IdentityAnchor;
}

export interface AddRelationshipDTO {
  identityId: string;
  relationship: Relationship;
}

export interface GrantConsentDTO {
  identityId: string;
  brandId: string;
  fields: string[];
  expiresAt?: Date;
}

export interface AddAttestationDTO {
  identityId: string;
  attestation: IdentityAttestation;
}

export interface AddWalletDTO {
  identityId: string;
  wallet: WalletReference;
}
