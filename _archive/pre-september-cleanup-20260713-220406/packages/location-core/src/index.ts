import type { Location, LocationId, CountryCode, Region, District, County, SubCounty, Parish, Village, DistrictInfo } from "./types";
export type {
  Location,
  LocationId,
  CountryCode,
  Region,
  District,
  County,
  SubCounty,
  Parish,
  Village,
  DistrictInfo,
} from "./types"

export { createLocation, createLocationId } from "./location.factory"
export { validateLocation } from "./location.validator"
export { validateHierarchy } from "./hierarchy"
export { InvalidLocationError } from "./errors"

export { CENTRAL_REGION_DISTRICTS } from "./seed/central-districts"
export { DISTRICT_REGION_MAP, DISTRICTS, getRegion } from "./seed/districts"
export { WAKISO_COUNTIES } from "./seed/wakiso-counties"
