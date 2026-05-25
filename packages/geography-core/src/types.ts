import type { LocationId } from "@creftys/location-core"

export type GeoId = string & { readonly __brand: "GeoId" }

export interface Coordinate {
  lat: number
  lng: number
}

export interface GeoEntity {
  id: GeoId
  name: string
  locationId: LocationId
  coordinates: Coordinate
}
