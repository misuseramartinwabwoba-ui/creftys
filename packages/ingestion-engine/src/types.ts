export type DataSource = "UBOS" | "KCCA" | "UNRA" | "OSM" | "broker" | "csv" | "api"

export interface IngestionJob {
  id: string
  source: DataSource
  payload: unknown
  status: "pending" | "normalizing" | "validating" | "enriching" | "complete" | "failed"
  startedAt?: Date
  completedAt?: Date
}
