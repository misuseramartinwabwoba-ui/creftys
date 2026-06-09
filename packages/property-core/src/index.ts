export { PropertyAggregate } from './aggregates/property.aggregate';
export type { Property } from './entities/property.entity';
export type { PropertyDTO } from './dto/property-response.dto';
export type { PropertyType, PropertyStatus, VerificationStatus, KibanjaDetails, BuildingDetails } from './value-objects/property-types.vo';
// validation service exports will be added when that module is ready

export { toPropertyValidationData } from './dto/property-validation.dto';
