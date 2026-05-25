import type { PointOfInterest } from "./types";

function toRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function haversineDistance(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371000;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

export function findNearest(
  pois: PointOfInterest[],
  target: { lat: number; lng: number },
  maxResults = 5
): { poi: PointOfInterest; distanceMetres: number }[] {
  return pois
    .map((poi) => ({
      poi,
      distanceMetres: haversineDistance(
        target.lat,
        target.lng,
        poi.coordinate.lat,
        poi.coordinate.lng
      ),
    }))
    .sort((a, b) => a.distanceMetres - b.distanceMetres)
    .slice(0, maxResults);
}

// Also export the raw haversine function for direct use
export { haversineDistance };
