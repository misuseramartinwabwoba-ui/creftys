import type { Location } from "./types"

export function validateHierarchy(loc: Omit<Location, "id" | "fullPath">): string[] {
  const errors: string[] = []

  if (!loc.district) {
    errors.push("District is required in Uganda location model")
  }

  if (loc.village && !loc.parish) {
    errors.push("Village cannot exist without Parish")
  }

  if (loc.parish && !loc.subCounty) {
    errors.push("Parish cannot exist without SubCounty")
  }

  if (loc.subCounty && !loc.county) {
    errors.push("SubCounty cannot exist without County")
  }

  return errors
}
