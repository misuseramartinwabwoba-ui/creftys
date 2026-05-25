import type { PipelineHandler } from "@creftys/workflow-core";

export const spatialScoreHandler: PipelineHandler = async (ctx) => {
  if (ctx.event.type !== "LEAD_CREATED" || ctx.halted) return ctx;

  // Placeholder spatial scoring
  ctx.data.spatial = {
    agentId: ctx.data.agentId || "agent-001",
    proximityScore: 0.91,
    accessibilityScore: 0.85,
  };
  return ctx;
};
