import type { Worker } from "../value-objects/assurica-placements-core.vo";
export function findWorkersByCategory(workers: Worker[], category: string, district: string): Worker[] {
  return workers.filter(w => w.category === category && w.district === district && w.availability === "AVAILABLE");
}