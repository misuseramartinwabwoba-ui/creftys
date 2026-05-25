import type { ProofPacket } from "@creftys/cpol-core";

export function computeTrustScore(input: {
  cpolPackets: ProofPacket[];
  dealsClosed: number;
  dealsFailed: number;
  disputes: number;
  yearsActive: number;
}): number {
  const cpolAvg = input.cpolPackets.length > 0
    ? input.cpolPackets.reduce((sum, p) => sum + p.fraudConfidence, 0) / input.cpolPackets.length
    : 0;
  const completionRate = input.dealsClosed / Math.max(1, input.dealsClosed + input.dealsFailed);
  const penalty = Math.min(0.3, input.disputes * 0.1);
  const exp = Math.min(0.1, input.yearsActive * 0.02);
  return Math.max(0, Math.min(1, cpolAvg * 0.5 + completionRate * 0.3 + exp - penalty));
}