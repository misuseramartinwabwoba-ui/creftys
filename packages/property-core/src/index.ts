import type { Property } from "./entities/property.entity";
export type { Property } from "./entities/property.entity";
export type { Parcel } from "./entities/parcel.entity";
export type { Title, Encumbrance } from "./entities/title.entity";

export type {
  PropertyType,
  PropertyStatus,
  VerificationStatus,
  EncumbranceType,
  ConstructionType,
  ZoningIntent,
  Area,
  KibanjaDetails,
  BuildingDetails,
} from "./value-objects/property-types.vo";
export { VALID_TENURE_TYPES, MAX_PRICE_UGX } from "./value-objects/constants.vo";

export { validateProperty, type ValidationResult } from "./aggregates/property.aggregate";
export { canTransition, transitionStatus } from "./services/property-lifecycle.service";

export type { IPropertyRepository } from "./repositories/property.repository";

export { PropertyCreatedEvent } from "./events/property-created.event";
export { PropertyVerifiedEvent } from "./events/property-verified.event";
export { PropertyListedEvent } from "./events/property-listed.event";
export { PropertySoldEvent } from "./events/property-sold.event";

export type { CreatePropertyDTO } from "./dto/create-property.dto";
export type { UpdatePropertyDTO } from "./dto/update-property.dto";
export { toPropertyResponse } from "./dto/property-response.dto";

