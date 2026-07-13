import type { UUID } from "@creftys/shared-types";

export interface VikinaCircle {
  id: UUID;
  name: string;
  description?: string;
  founderId: UUID;
  memberIds: UUID[];
  createdAt: Date;
  isPublic: boolean;          // can other agents join?
}
