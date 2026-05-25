export interface DomainEvent {
  id: string;
  type: string;
  domain: "property" | "agent" | "legal" | "lead";
  payload: Record<string, unknown>;
  timestamp: number;
  traceId: string;
}

export const EventTypes = {
  LEAD_CREATED: "LEAD_CREATED",
  CPOL_EVALUATED: "CPOL_EVALUATED",
  LEGAL_VALIDATED: "LEGAL_VALIDATED",
  FRAUD_ASSESSED: "FRAUD_ASSESSED",
  SPATIAL_SCORED: "SPATIAL_SCORED",
  ECONOMIC_VIABILITY_ASSESSED: "ECONOMIC_VIABILITY_ASSESSED",
  LEAD_ROUTED: "LEAD_ROUTED",
} as const;
