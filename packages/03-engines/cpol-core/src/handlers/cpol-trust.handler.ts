import type { PipelineHandler, PipelineContext } from "@creftys/workflow-core";
import { computeTrustScore } from "@creftys/shared-domain";
import type { ProofPacket } from "../value-objects/cpol.types";

export const cpolTrustHandler: PipelineHandler = async (ctx) => {
  if (ctx.event.type !== "LEAD_CREATED") return ctx;

  const agentId = ctx.data.agentId || "agent-001"; // would be resolved from context
  // In production, fetch real CPOL packets for agent
  const mockPackets: ProofPacket[] = [{ fraudConfidence: 0.9 } as ProofPacket];
  const trustScore = computeTrustScore({
    cpolPackets: mockPackets,
    dealsClosed: 10,
    dealsFailed: 1,
    disputes: 0,
    yearsActive: 2,
  });

  ctx.data.cpol = {
    agentId,
    trustScore,
    confidence: trustScore,
    riskLevel: trustScore > 0.7 ? "LOW" : trustScore > 0.4 ? "MEDIUM" : "HIGH",
    allowed: trustScore > 0.4,
  };

  if (!ctx.data.cpol.allowed) {
    ctx.halted = true;
  }
  return ctx;
};
