import type { Coordinate, CellId } from "@creftys/spatial-core"
import type { LocationId } from "@creftys/location-core"

export type IntelligenceCategory =
  | "accessibility" | "investment_attractiveness" | "growth_potential"
  | "risk" | "diaspora_eligibility" | "land_value" | "infrastructure_quality"

export interface SpatialScore {
  id: string; cellCode: CellId; category: IntelligenceCategory
  score: number; confidence: number; inputs: Record<string, unknown>; computedAt: Date
}

export interface InvestmentProfile {
  propertyId: string; roiEstimate: number
  riskRating: "LOW" | "MEDIUM" | "HIGH"
  diasporaEligible: boolean; recommendation: "STRONG_BUY" | "BUY" | "HOLD" | "SELL"
}

export interface ProximityInput {
  coordinate: Coordinate; pois: string[]; maxDistanceMetres?: number
}

export interface ProximityResult {
  poiId: string; distanceMetres: number; score: number
}
