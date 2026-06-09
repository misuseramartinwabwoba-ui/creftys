export interface SpatialContext {
  parcels: Array<{
    geometry?: { length: number }[] | null;
    locationId?: string;
  }>;
}
