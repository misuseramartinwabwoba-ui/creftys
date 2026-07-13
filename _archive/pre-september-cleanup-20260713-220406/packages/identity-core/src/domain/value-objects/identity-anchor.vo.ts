export type AnchorType = "PHONE" | "NIN" | "PASSPORT" | "BIOMETRIC" | "COMMUNITY_ATTESTATION" | "EMAIL";

export interface IdentityAnchor {
  type: AnchorType;
  value: string;
  verified: boolean;
  verifiedBy?: string;
  verifiedAt?: Date;
}
