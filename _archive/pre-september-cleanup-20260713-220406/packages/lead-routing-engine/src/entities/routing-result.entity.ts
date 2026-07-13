import type { UUID } from "@creftys/shared-types";
import type { Lead } from "../value-objects/lead.types";

export interface RoutingResult {
  lead: Lead;
  assignedAgentId: UUID | null;
  fallbackAgentIds: UUID[];
  score: number;
  reason: string;
}
