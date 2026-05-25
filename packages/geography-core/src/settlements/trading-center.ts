import type { GeoEntity } from "../types"

export interface TradingCenter extends GeoEntity {
  marketDays?: string[]
}
