export interface InvestmentProfile {
  propertyId: string
  roiEstimate: number
  riskRating: "LOW" | "MEDIUM" | "HIGH"
  recommendation: "STRONG_BUY" | "BUY" | "HOLD" | "SELL"
}
