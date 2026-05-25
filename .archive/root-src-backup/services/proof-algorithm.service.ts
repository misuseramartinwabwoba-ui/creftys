import type { ProofPacket, CellTower } from "../value-objects/cpol.types";
import { haversineDistance } from "@creftys/spatial-core";

export function computeProofScore(packet: ProofPacket): { confidence: number; anomalies: string[] } {
  const anomalies: string[] = [];
  let score = 0, maxScore = 0;

  // 1. GPS consistency
  if (packet.geoProofs.length >= 2) {
    maxScore += 0.25;
    const points = packet.geoProofs.map(p => p.coordinate);
    const maxDist = maxPairwiseDistance(points);
    if (maxDist < 50) score += 0.25;
    else if (maxDist < 200) score += 0.15;
    else if (maxDist < 500) score += 0.05;
    else anomalies.push("GPS_SPREAD_TOO_LARGE");
  }

  // 2. Accuracy quality
  if (packet.geoProofs.length > 0) {
    maxScore += 0.15;
    const avgAccuracy = packet.geoProofs.reduce((s, p) => s + p.accuracy, 0) / packet.geoProofs.length;
    if (avgAccuracy < 15) score += 0.15;
    else if (avgAccuracy < 30) score += 0.10;
    else if (avgAccuracy < 50) score += 0.05;
    else anomalies.push("GPS_ACCURACY_TOO_LOW");
  }

  // 3. Cell tower clustering
  if (packet.cellTowers.length >= 3) {
    maxScore += 0.15;
    if (towerClusterConsistency(packet.cellTowers)) score += 0.15;
    else anomalies.push("CELL_TOWERS_INCONSISTENT");
  }

  // 4. WiFi entropy
  if (packet.wifiNetworks.length >= 3) {
    maxScore += 0.10;
    const unique = new Set(packet.wifiNetworks.map(w => w.bssid.slice(0, 8))).size;
    if (unique >= 2) score += 0.10;
    else anomalies.push("WIFI_SUSPICIOUS_UNIFORMITY");
  }

  // 5. Photo evidence
  if (packet.photoProofs.length >= 4) { maxScore += 0.15; score += 0.15; }
  else if (packet.photoProofs.length >= 2) { maxScore += 0.15; score += 0.05; }
  else anomalies.push("PHOTO_PROOFS_INSUFFICIENT");

  // 6. GPS vs cell tower cross-validation (stub – no fake location)
  if (packet.geoProofs.length && packet.cellTowers.length) {
    maxScore += 0.10;
    const towerLoc = estimateLocationFromTowers(packet.cellTowers);
    if (towerLoc) {
      const gps = packet.geoProofs[0].coordinate;
      const dist = haversineDistance(gps.lat, gps.lng, towerLoc.lat, towerLoc.lng);
      if (dist < 5000) score += 0.10;
      else if (dist < 20000) score += 0.05;
      else anomalies.push("GPS_CELL_MISMATCH");
    }
  }

  // 7. Photo geo-tag validation
  const geoPhotos = packet.photoProofs.filter(p => p.coordinate);
  if (geoPhotos.length && packet.geoProofs.length) {
    maxScore += 0.10;
    const gps = packet.geoProofs[0].coordinate;
    const allClose = geoPhotos.every(p => {
      const d = haversineDistance(gps.lat, gps.lng, p.coordinate!.lat, p.coordinate!.lng);
      return d < 100;
    });
    if (allClose) score += 0.10;
    else anomalies.push("PHOTO_GEOTAG_MISMATCH");
  }

  const confidence = maxScore > 0 ? Math.min(1, score / maxScore) : 0;
  return { confidence: Math.round(confidence * 100) / 100, anomalies };
}

function maxPairwiseDistance(coords: { lat: number; lng: number }[]): number {
  let max = 0;
  for (let i = 0; i < coords.length; i++)
    for (let j = i + 1; j < coords.length; j++) {
      const d = haversineDistance(coords[i].lat, coords[i].lng, coords[j].lat, coords[j].lng);
      if (d > max) max = d;
    }
  return max;
}

function towerClusterConsistency(towers: CellTower[]): boolean {
  return new Set(towers.map(t => t.lac)).size <= 2;
}

function estimateLocationFromTowers(_: CellTower[]): null { return null; }
