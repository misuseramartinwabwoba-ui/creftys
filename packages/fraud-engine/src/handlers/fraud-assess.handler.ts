import type { WorkflowContext } from "@creftys/workflow-core";
import type { PipelineHandler } from "@creftys/workflow-core";

export const fraudAssessHandler: PipelineHandler = async (ctx: WorkflowContext) => {
  if (ctx.event.type !== "LEAD_CREATED" || ctx.halted) return ctx;

  // Placeholder fraud check
  ctx.data.fraud = {
    riskLevel: "LOW",
  };
  return ctx;
};
