import type { GeoEntity } from "../types"

export interface Junction extends GeoEntity {
  connectedRoads: string[]
}
