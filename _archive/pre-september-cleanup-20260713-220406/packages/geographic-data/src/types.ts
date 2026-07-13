import type { Coordinate, CellId } from "@creftys/spatial-core"

export type POICategory =
  | "hospital" | "clinic" | "school" | "university"
  | "shopping_mall" | "market" | "landmark" | "tourist_attraction"
  | "religious_site" | "hotel" | "restaurant" | "bank" | "atm"
  | "petrol_station" | "police_station" | "post_office" | "library"
  | "museum" | "park" | "swamp" | "wetland" | "lake" | "river"
  | "mountain" | "hill" | "valley" | "estate" | "industrial_park"
  | "airport" | "airstrip" | "road" | "highway" | "feeder_road" | "corridor"
  | "other"

export interface PointOfInterest {
  id: string
  name: string
  category: POICategory
  coordinate: Coordinate
  cellCode?: CellId
  metadata?: Record<string, unknown>
}
