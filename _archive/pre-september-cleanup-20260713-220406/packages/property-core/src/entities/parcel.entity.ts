import type { Coordinate, CellId } from "@creftys/spatial-core";
import type { LocationId } from "@creftys/location-core";
import type { TenureType } from "@creftys/legal-core";       // ← legal-core owns tenure

export interface Parcel {
  id: string;
  geometry: Coordinate[];
  areaSqm: number;
  locationId: LocationId;
  district: string;
  tenureType: TenureType;                                     // ← from legal-core
  cellCode: CellId;
}
