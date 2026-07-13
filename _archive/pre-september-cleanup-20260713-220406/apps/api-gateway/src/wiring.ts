import { Pipeline } from "@creftys/workflow-core";
import { EventBus } from "@creftys/workflow-core";
import { cpolTrustHandler } from "@creftys/cpol-core";
import { legalValidateHandler } from "@creftys/legal-core";
import { fraudAssessHandler } from "@creftys/fraud-engine";
import { spatialScoreHandler } from "@creftys/spatial-intelligence";
import { economicViabilityHandler } from "@creftys/economic-engine";
import { routingDecisionHandler } from "@creftys/lead-routing-engine";
import type { DomainEvent } from "@creftys/shared-types";
import { v4 as uuidv4 } from "uuid";

export function createLeadRoutingPipeline() {
  return new Pipeline()
    .use(cpolTrustHandler)
    .use(legalValidateHandler)
    .use(fraudAssessHandler)
    .use(spatialScoreHandler)
    .use(economicViabilityHandler)
    .use(routingDecisionHandler);
}

export async function handleLeadRoutingRequest(leadData: any) {
  const event: DomainEvent = {
    id: uuidv4(),
    type: "LEAD_CREATED",
    domain: "lead",
    payload: leadData,
    timestamp: Date.now(),
    traceId: uuidv4(),
  };

  const pipeline = createLeadRoutingPipeline();
  const result = await pipeline.execute(event);

  // Optional: emit final decision event
  const bus = new EventBus();
  bus.emit({
    id: uuidv4(),
    type: "LEAD_ROUTED",
    domain: "lead",
    payload: result.data,
    timestamp: Date.now(),
    traceId: event.traceId,
  });

  return result.data;
}
