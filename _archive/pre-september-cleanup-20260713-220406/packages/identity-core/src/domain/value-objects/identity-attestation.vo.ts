export interface IdentityAttestation {
  id: string;
  issuerId: string;
  subjectId: string;
  type: string;
  claim: string;
  trustWeight: number;
  issuedAt: Date;
  expiresAt?: Date;
}
