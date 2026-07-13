import type { Property } from "@creftys/shared-domain";

export type ValuationMethod = "COMPARABLE_SALES" | "INCOME_CAPITALISATION" | "REPLACEMENT_COST" | "MARKET_SURVEY";

export interface ValuationRequest {
  propertyId: string;
  method: ValuationMethod;
  requestedBy: string;           // agent ID
}

export interface ValuationResult {
  id: string;
  propertyId: string;
  method: ValuationMethod;
  estimatedValue: number;        // UGX
  marketRangeMin: number;
  marketRangeMax: number;
  confidenceScore: number;       // 0‑1
  comparableCount: number;
  adjustments: Adjustment[];
  computedAt: Date;
  expiresAt: Date;               // valuations expire after 90 days
}

export interface Adjustment {
  factor: string;                // e.g. "road_proximity", "school_proximity"
  amount: number;                // UGX adjustment
  direction: "POSITIVE" | "NEGATIVE";
  weight: number;                // 0‑1, how much this factor influenced the final value
}

export interface ComparableSale {
  id: string;
  propertyId: string;
  salePrice: number;
  saleDate: Date;
  distanceKm: number;            // distance from subject property
  similarityScore: number;       // 0‑1, how similar the comparable is
  adjustments: Adjustment[];
}
