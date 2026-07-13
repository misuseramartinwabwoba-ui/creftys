import type { DataSource, IngestionJob } from "./types";
export type { DataSource, IngestionJob };
export function startIngestion(job: IngestionJob): IngestionJob {
  return { ...job, status: "normalizing", startedAt: new Date() };
}
