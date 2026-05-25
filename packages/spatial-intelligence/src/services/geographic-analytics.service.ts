import type { Coordinate } from "@creftys/spatial-core"
import { scoreAccessibility } from "../engines/accessibility.engine"
import { isWithinGrowthCorridor } from "../engines/corridor-strategy.engine"
import { predictAppreciation } from "../engines/growth-analysis.engine"
import { estimateLandValue } from "../engines/land-value.engine"
import { assessRisk } from "../engines/risk.engine"

export function generateInvestmentProfile(coord: Coordinate) {
  return {
    accessibility: scoreAccessibility(coord),
    inGrowthCorridor: isWithinGrowthCorridor(coord),
    appreciationRate: predictAppreciation(coord),
    estimatedLandValue: estimateLandValue(coord),
    risk: assessRisk(coord),
  }
}
