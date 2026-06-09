/**
 * Canonical Domain Event Envelope (Generic)
 * All 36 economic domains must conform to this.
 * Generic payload ensures type safety per domain.
 */
export interface DomainEvent<TPayload = any> {
  id: string;
  type: string;
  aggregateId: string;
  aggregateType: string;
  version: number;
  timestamp: string;       // ISO‑8601 string – consistent across all domains
  payload: TPayload;
}

export const EventTypes = {
  LEAD_CREATED: "LEAD_CREATED",
  PROPERTY_LISTED: "PROPERTY_LISTED",
  CPOL_EVALUATED: "CPOL_EVALUATED",
  LEGAL_VALIDATED: "LEGAL_VALIDATED",
  FRAUD_ASSESSED: "FRAUD_ASSESSED",
  SPATIAL_SCORED: "SPATIAL_SCORED",
  ECONOMIC_VIABILITY_ASSESSED: "ECONOMIC_VIABILITY_ASSESSED",
  LEAD_ROUTED: "LEAD_ROUTED",
} as const;