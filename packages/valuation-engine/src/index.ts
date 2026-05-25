import type { ValuationMethod, ValuationRequest, ValuationResult, Adjustment, ComparableSale } from "./value-objects/valuation.types";
export type {
  ValuationMethod,
  ValuationRequest,
  ValuationResult,
  Adjustment,
  ComparableSale,
} from "./value-objects/valuation.types";

export { findComparableSales, calculateSimilarity } from "./services/comparable-sales.service";
export { scoreProximity, type ProximityScores } from "./services/proximity-scoring.service";
export { performValuation } from "./services/valuation.service";
