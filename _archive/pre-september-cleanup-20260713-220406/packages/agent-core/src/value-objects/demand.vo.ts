import type { UUID } from "@creftys/shared-types";
export type DemandStatus = "OPEN" | "MATCHED" | "DELEGATED" | "FULFILLED" | "EXPIRED";
export interface DemandTicket { id: UUID; requestingAgentId: UUID; clientName: string; clientPhone: string; requirements: { district: string; propertyType?: string; minBudget?: number; maxBudget?: number; bedrooms?: number; nearTarmac?: boolean; hasElectricity?: boolean; otherNotes?: string }; status: DemandStatus; matchedPropertyId?: UUID; assignedToAgentId?: UUID; createdAt: Date; expiresAt?: Date; }
export interface DelegationRequest { id: UUID; fromAgentId: UUID; demandTicketId: UUID; delegatedTo?: "SYSTEM"|"OTHER_AGENT"; assignedAgentId?: UUID; status: "PENDING"|"ACCEPTED"|"DECLINED"; createdAt: Date; }
