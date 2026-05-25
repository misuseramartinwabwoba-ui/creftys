export function composeSpatialScore(weights: Record<string, number>, scores: Record<string, number>): number {
  let total = 0
  for (const key of Object.keys(weights)) {
    total += (weights[key] ?? 0) * (scores[key] ?? 0)
  }
  return Math.min(100, Math.max(0, total))
}
