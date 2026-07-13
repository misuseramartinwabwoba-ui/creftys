export interface LocationScore {
  cellCode: string
  overallScore: number
  categoryScores: Record<string, number>
}
