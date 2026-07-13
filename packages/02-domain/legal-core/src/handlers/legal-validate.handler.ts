import type { PipelineHandler } from "@creftys/workflow-core";
import { validateTitleDeed } from "../title-verification.engine";

export const legalValidateHandler: PipelineHandler = async (ctx) => {
  if (ctx.event.type !== "LEAD_CREATED" || ctx.halted) return ctx;

  const propertyId = ctx.data.propertyId;
  // In production, fetch real title deed
  const validation = validateTitleDeed({ titleId: "TITLE-001" } as any); // placeholder

  ctx.data.legal = {
    propertyId,
    valid: validation.valid,
    tenure: validation.tenure,
    caveats: validation.caveats,
  };

  if (!ctx.data.legal.valid) {
    ctx.halted = true;
  }
  return ctx;
};
