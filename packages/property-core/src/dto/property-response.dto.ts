import type { Property } from "../entities/property.entity";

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
