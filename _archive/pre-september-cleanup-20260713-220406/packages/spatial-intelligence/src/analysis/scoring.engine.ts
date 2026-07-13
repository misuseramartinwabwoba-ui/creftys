import { composeSpatialScore } from "../services/spatial-composition.service"

export function computeOverallScore(scores: Record<string, number>): number {
  const weights = {
    accessibility: 0.25,
    growth: 0.25,
    risk: 0.20,
    landValue: 0.15,
    infrastructure: 0.15,
  }
  return composeSpatialScore(weights, scores)
}
