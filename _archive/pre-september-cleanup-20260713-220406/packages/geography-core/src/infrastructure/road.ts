import type { GeoEntity } from "../types"

export interface Road extends GeoEntity {
  roadType: "TARMAC" | "MURRAM" | "DIRT"
}
