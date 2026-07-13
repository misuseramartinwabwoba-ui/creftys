import type { GeoEntity } from "../types"

export interface Restaurant extends GeoEntity {
  cuisine?: string
  rating?: number
}
