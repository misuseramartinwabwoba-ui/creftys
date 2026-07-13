import type { Location } from "./types"
import { validateHierarchy } from "./hierarchy"

export function validateLocation(loc: Location): { valid: boolean; errors: string[] } {
  const errors: string[] = []

  if (!loc.id) errors.push("Missing LocationId")
  if (!loc.country) errors.push("Country is required")
  if (!loc.district) errors.push("District is required")

  errors.push(...validateHierarchy(loc))

  return {
    valid: errors.length === 0,
    errors,
  }
}
