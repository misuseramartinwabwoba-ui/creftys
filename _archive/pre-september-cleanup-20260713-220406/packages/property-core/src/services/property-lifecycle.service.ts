import type { PropertyStatus } from "../value-objects/property-types.vo";

const TRANSITIONS: Record<PropertyStatus, PropertyStatus[]> = {
  DRAFT: ["SUBMITTED","ARCHIVED"], SUBMITTED: ["UNDER_REVIEW","DRAFT"],
  UNDER_REVIEW: ["VERIFIED","REJECTED","DRAFT"], VERIFIED: ["ACTIVE","ARCHIVED","DRAFT"],
  ACTIVE: ["RESERVED","ARCHIVED"], RESERVED: ["SOLD","ACTIVE","ARCHIVED"],
  SOLD: ["ARCHIVED"], ARCHIVED: ["ACTIVE","DRAFT"], REJECTED: ["DRAFT"]
};

export function canTransition(from: PropertyStatus, to: PropertyStatus): boolean {
  return TRANSITIONS[from]?.includes(to) ?? false;
}

export function transitionStatus(p: { status: PropertyStatus }, to: PropertyStatus): { success: boolean; error?: string } {
  if (!canTransition(p.status, to)) return { success: false, error: `Invalid transition ${p.status} → ${to}` };
  return { success: true };
}
