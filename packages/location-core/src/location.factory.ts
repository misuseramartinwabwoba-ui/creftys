import type { Location, LocationId } from "./types"

let counter = 0

export function createLocationId(value: string): LocationId {
  return value as LocationId
}

export function createLocation(input: Omit<Location, "id" | "fullPath">): Location {
  const id = createLocationId(`${Date.now()}-${counter++}`)

  const fullPath = [
    input.country,
    input.district,
    input.county,
    input.subCounty,
    input.parish,
    input.village,
  ]
    .filter(Boolean)
    .join(" / ")

  return {
    id,
    ...input,
    fullPath,
  }
}
