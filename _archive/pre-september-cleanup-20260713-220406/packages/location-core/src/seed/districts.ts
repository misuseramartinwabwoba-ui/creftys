import type { District } from "../types"
export const DISTRICT_REGION_MAP: Record<District, "Central" | "Eastern" | "Northern" | "Western"> = {} as any
export const DISTRICTS: District[] = []
export function getRegion(_d: District): "Central" { return "Central" }
