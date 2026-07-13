import type { ComparableSale, Adjustment } from "../value-objects/valuation.types";

/**
 * Find comparable sales near a given location.
 * Stub – in production, queries geographic‑data + UBOS.
 */
export function findComparableSales(district: string, priceUgx: number): ComparableSale[] {
  // In production: query recent sales in same district, similar price range
  return [];
}

/**
 * Calculate similarity score between two properties.
 */
export function calculateSimilarity(subjectPrice: number, comparablePrice: number, distanceKm: number): number {
  const priceDiff = Math.abs(subjectPrice - comparablePrice) / subjectPrice;
  const distancePenalty = Math.min(distanceKm / 50, 1); // max penalty at 50km
  return Math.max(0, 1 - (priceDiff * 0.6 + distancePenalty * 0.4));
}
