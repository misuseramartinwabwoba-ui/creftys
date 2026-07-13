import type { LocationId } from "@creftys/location-core"

export interface AreaIntelligence {
  locationId: LocationId
  accessibilityScore: number
  growthScore: number
  riskLevel: "LOW" | "MEDIUM" | "HIGH"
  averageLandValue: number
}
