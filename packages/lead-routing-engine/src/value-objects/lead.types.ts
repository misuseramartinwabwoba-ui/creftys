import type { UUID } from "@creftys/shared-types";

export type LeadStatus = "NEW" | "ASSIGNED" | "CONTACTED" | "QUALIFIED" | "DELEGATED" | "WON" | "LOST";

export interface Lead {
  id: UUID;
  propertyId?: UUID;
  clientName: string;
  clientPhone: string;
  requirements: {
    district: string;
    propertyType?: string;
    budgetMin?: number;
    budgetMax?: number;
    bedrooms?: number;
  };
  status: LeadStatus;
  assignedAgentId?: UUID;
  createdAt: Date;
  slaDeadline?: Date;
}
