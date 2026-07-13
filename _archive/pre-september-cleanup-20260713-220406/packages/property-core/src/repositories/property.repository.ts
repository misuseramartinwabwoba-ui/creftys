import type { Property } from "../entities/property.entity";

export interface IPropertyRepository {
  findById(id: string): Promise<Property | null>;
  save(property: Property): Promise<void>;
  findByDistrict(district: string): Promise<Property[]>;
}
