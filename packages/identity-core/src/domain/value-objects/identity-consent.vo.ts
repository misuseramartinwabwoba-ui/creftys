export interface IdentityConsent {
  brandId: string;
  fields: string[];
  grantedAt: Date;
  expiresAt?: Date;
  revokedAt?: Date;
}
