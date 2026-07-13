export interface IdentityPolicy {
  requiresKyc: boolean;
  requiresBiometricVerification: boolean;
  supportsOrganizations: boolean;
  supportsIndividuals: boolean;
  supportsGovernmentEntities: boolean;
  allowsCrossTenantIdentityReuse: boolean;
}
