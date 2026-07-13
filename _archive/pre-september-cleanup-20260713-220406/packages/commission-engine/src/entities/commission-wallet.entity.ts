import type { UUID } from "@creftys/shared-types";

export interface CommissionWallet {
  id: UUID;
  agentId: UUID;
  balance: number;           // UGX
  totalEarned: number;
  totalWithdrawn: number;
  lastWithdrawalAt?: Date;
  isActive: boolean;
}
