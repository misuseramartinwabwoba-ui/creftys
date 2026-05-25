import type { UUID } from "@creftys/shared-types";
import type { AgentRole, AgentTier, AvailabilityStatus, CoverageRadius, TrustScore, VerificationLevel, CommissionSplit } from "../value-objects/agent-types.vo";

export interface Agent {
  id: UUID;
  name: string;
  phone: string;
  email?: string;
  role: AgentRole;
  tier: AgentTier;
  availability: AvailabilityStatus;
  territories: CoverageRadius[];
  trustScore: TrustScore;
  verification: VerificationLevel;
  defaultCommissionSplit: CommissionSplit;
  walletId?: UUID;
  joinedAt: Date;
  lastActiveAt: Date;
}
