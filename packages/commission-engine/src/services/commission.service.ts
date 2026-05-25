import type { Agent } from "../entities/agent.entity";
import type { CommissionWallet } from "../entities/commission-wallet.entity";

/**
 * Calculate commission payout for a deal.
 * Stub – real implementation uses deal value + agent split.
 */
export function calculatePayout(dealValue: number, agent: Agent): number {
  const split = agent.defaultCommissionSplit || 0.05;
  return Math.round(dealValue * split);
}

/**
 * Apply a payout to a wallet.
 */
export function creditWallet(wallet: CommissionWallet, amount: number): CommissionWallet {
  return {
    ...wallet,
    balance: wallet.balance + amount,
    totalEarned: wallet.totalEarned + amount,
  };
}
