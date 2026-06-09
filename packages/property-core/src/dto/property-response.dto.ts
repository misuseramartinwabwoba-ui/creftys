import type { Property } from "../entities/property.entity";

export interface PropertyDTO {
  id: string;
  title?: string;
  price: number;
  location?: { displayName: string };
  trust?: { level: number };
  isVerified: boolean;
  trustLevel?: number;
  status: string;
  landAreaSqm?: number;
  buildingAreaSqm?: number;
}

export function toPropertyResponse(property: Property) {
  return {
    id: property.id,
    type: property.type,
    tenure: property.tenureType,
    status: property.status,
    price: property.priceUgx,
    verification: property.verification,
    parcels: property.parcels.length,
    district: property.parcels[0]?.district,
  };
}
