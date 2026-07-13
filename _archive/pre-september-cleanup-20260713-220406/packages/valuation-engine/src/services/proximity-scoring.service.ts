import type { Coordinate } from "@creftys/spatial-core";
import { findNearest } from "@creftys/spatial-core";
import { HOSPITALS, ROADS, SHOPPING_MALLS } from "@creftys/geographic-data";

export interface ProximityScores {
  roadScore: number;            // 0‑1, 1 = on tarmac
  hospitalScore: number;
  schoolScore: number;
  mallScore: number;
  overallInfrastructureScore: number;
}

/**
 * Compute infrastructure proximity scores for a given coordinate.
 */
export function scoreProximity(coord: Coordinate): ProximityScores {
  const nearestRoad = findNearest(ROADS, coord, 1)[0];
  const nearestHospital = findNearest(HOSPITALS, coord, 1)[0];
  const nearestMall = findNearest(SHOPPING_MALLS, coord, 1)[0];

  const roadScore = nearestRoad ? Math.max(0, 1 - nearestRoad.distanceMetres / 5000) : 0;
  const hospitalScore = nearestHospital ? Math.max(0, 1 - nearestHospital.distanceMetres / 10000) : 0;
  const mallScore = nearestMall ? Math.max(0, 1 - nearestMall.distanceMetres / 15000) : 0;

  const overall = (roadScore * 0.5 + hospitalScore * 0.3 + mallScore * 0.2);

  return {
    roadScore,
    hospitalScore,
    schoolScore: 0,        // stub – add school data later
    mallScore,
    overallInfrastructureScore: Math.round(overall * 100) / 100,
  };
}
