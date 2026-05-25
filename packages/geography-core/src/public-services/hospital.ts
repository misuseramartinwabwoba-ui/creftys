import type { GeoEntity } from "../types"

export interface Hospital extends GeoEntity {
  type: "PUBLIC" | "PRIVATE"
}
