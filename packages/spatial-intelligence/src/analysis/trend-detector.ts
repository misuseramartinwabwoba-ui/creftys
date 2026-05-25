export function detectTrend(historicalScores: number[]): "RISING" | "FALLING" | "STABLE" {
  if (historicalScores.length < 2) return "STABLE"
  const last = historicalScores[historicalScores.length - 1]
  const prev = historicalScores[historicalScores.length - 2]
  if (last > prev * 1.05) return "RISING"
  if (last < prev * 0.95) return "FALLING"
  return "STABLE"
}
