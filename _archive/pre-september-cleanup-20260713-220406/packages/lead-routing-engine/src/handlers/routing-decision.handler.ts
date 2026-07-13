import type { PipelineHandler } from "@creftys/workflow-core";

export const routingDecisionHandler: PipelineHandler = async (ctx) => {
  if (ctx.event.type !== "LEAD_CREATED" || ctx.halted) return ctx;

  // Use all intelligence outputs to pick best agent
  const trust = ctx.data.cpol?.trustScore || 0;
  const spatial = (ctx.data.spatial?.proximityScore || 0) * 0.5 +
                 (ctx.data.spatial?.accessibilityScore || 0) * 0.3;
  const economic = ctx.data.economic?.roi ? ctx.data.economic.roi / 100 : 0;
  const composite = trust * 0.4 + spatial * 0.3 + economic * 0.3;

  ctx.data.routing = {
    assignedAgentId: ctx.data.agentId || "agent-001",
    confidence: composite,
  };
  return ctx;
};
