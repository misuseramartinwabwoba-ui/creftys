import type { GeoEntity } from "../types"

export interface School extends GeoEntity {
  level: "PRIMARY" | "SECONDARY" | "UNIVERSITY"
}
