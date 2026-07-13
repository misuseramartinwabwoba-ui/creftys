export type AgentRole =
  | "FIELD_AGENT"
  | "LAND_SCOUT"
  | "BROKER"
  | "VERIFICATION_OFFICER"
  | "CLOSER"
  | "ACRES_SPECIALIST"
  | "DIASPORA_CONCIERGE";

export type AgentTier = "BASIC" | "ID_VERIFIED" | "PREMIUM" | "PLATINUM";

export type AvailabilityStatus = "AVAILABLE" | "BUSY" | "OFFLINE" | "SUSPENDED";

export type CommissionSplit = number; // fraction of deal value the agent receives

export interface CoverageRadius {
  district: string;
  county?: string;
  subcounty?: string;
  radiusKm: number;
}

export interface TrustScore {
  score: number;          // 0‑100
  lastEvaluated: Date;
  positiveDeals: number;
  disputes: number;
}

export interface VerificationLevel {
  tier: AgentTier;
  documentsVerified: number;
  lastVerified: Date;
}
