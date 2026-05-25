import type { ValuationRequest, ValuationResult, Adjustment, ComparableSale } from "../value-objects/valuation.types";
import { findComparableSales, calculateSimilarity } from "./comparable-sales.service";
import { scoreProximity } from "./proximity-scoring.service";

/**
 * Perform a full property valuation.
 * Returns a structured ValuationResult.
 */
export async function performValuation(request: ValuationRequest): Promise<ValuationResult> {
  // 1. Fetch property (stub – real implementation queries property-core repository)
  const property = {
    id: request.propertyId,
    priceUgx: 100_000_000,
    type: "LAND",
    parcels: [{ district: "Wakiso", geometry: [{ lat: 0.300, lng: 32.580 }] }],
  } as any;

  // 2. Find comparable sales
  const comparables = findComparableSales(property.parcels[0]?.district, property.priceUgx);

  // 3. Proximity scoring
  const proximity = scoreProximity(property.parcels[0]?.geometry[0] || { lat: 0, lng: 0 });

  // 4. Build adjustments
  const adjustments: Adjustment[] = [];
  if (proximity.roadScore > 0.7) {
    adjustments.push({ factor: "road_proximity", amount: property.priceUgx * 0.05, direction: "POSITIVE", weight: 0.25 });
  }

  // 5. Compute final estimate
  const infrastructureMultiplier = 1 + (proximity.overallInfrastructureScore - 0.5) * 0.2;
  const estimatedValue = Math.round(property.priceUgx * infrastructureMultiplier);

  return {
    id: `val-${Date.now()}`,
    propertyId: request.propertyId,
    method: request.method,
    estimatedValue,
    marketRangeMin: Math.round(estimatedValue * 0.9),
    marketRangeMax: Math.round(estimatedValue * 1.1),
    confidenceScore: comparables.length > 3 ? 0.8 : 0.5,
    comparableCount: comparables.length,
    adjustments,
    computedAt: new Date(),
    expiresAt: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days
  };
}
