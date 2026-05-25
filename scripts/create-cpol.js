const fs = require('fs');
const path = require('path');

const root = 'packages/CPOL';
if (fs.existsSync(root)) fs.rmSync(root, { recursive: true, force: true });
['src/value-objects','src/services','tests'].forEach(d =>
  fs.mkdirSync(path.join(root, d), { recursive: true })
);

const pkg = {
  name: '@creftys/cpol-core',
  version: '1.0.0',
  private: true,
  type: 'module',
  main: './dist/index.js',
  module: './dist/index.mjs',
  types: './dist/index.d.ts',
  scripts: { build: 'tsup', test: 'jest --config jest.config.cjs' },
  dependencies: {
    '@creftys/shared-types': 'workspace:*',
    '@creftys/spatial-core': 'workspace:*',
    'uuid': '^11.1.0'
  },
  devDependencies: {
    '@types/uuid': '^10.0.0',
    'tsup': '^8.5.1',
    'typescript': '^6.0.3',
    'jest': '^29.7.0',
    'ts-jest': '^29.1.0',
    '@types/jest': '^29.5.0',
    'ts-node': '^10.9.2'
  }
};
fs.writeFileSync(path.join(root, 'package.json'), JSON.stringify(pkg, null, 2));

fs.writeFileSync(path.join(root, 'tsconfig.json'), JSON.stringify({
  extends: '../../tsconfig.base.json',
  compilerOptions: { rootDir: './src', outDir: './dist', ignoreDeprecations: '6.0' },
  include: ['src/**/*.ts']
}, null, 2));

fs.writeFileSync(path.join(root, 'tsup.config.ts'), "import { defineConfig } from 'tsup';\nexport default defineConfig({ entry: ['src/index.ts'], format: ['esm'], dts: true, sourcemap: true, clean: true });");
fs.writeFileSync(path.join(root, 'jest.config.cjs'), "module.exports = { preset: 'ts-jest', testEnvironment: 'node', roots: ['<rootDir>/tests'], testMatch: ['**/*.test.ts'], verbose: true };");
fs.writeFileSync(path.join(root, '.gitignore'), 'dist\nnode_modules');
fs.writeFileSync(path.join(root, 'README.md'), '# @creftys/cpol-core\nCreftys Proof of Location – environmental-signal proof engine.');

// ── TYPES ──
const typesContent = `import type { UUID } from "@creftys/shared-types";
import type { Coordinate } from "@creftys/spatial-core";

export type CPOLStatus = "REQUESTED" | "ASSIGNED" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";

export interface CellTower {
  mcc: number;
  mnc: number;
  lac: number;
  cellId: number;
  signalStrength: number;
  timingAdvance?: number;
}

export interface WiFiAccessPoint {
  ssid: string;
  bssid: string;
  signalStrength: number;
  frequency?: number;
}

export interface BluetoothBeacon {
  name?: string;
  mac: string;
  signalStrength: number;
}

export interface DeviceTelemetry {
  deviceId: string;
  batteryLevel?: number;
  isCharging?: boolean;
  barometricPressure?: number;
  magnetometerHeading?: number;
  accelerometer?: { x: number; y: number; z: number };
  timestamp: Date;
}

export interface GeoProof {
  coordinate: Coordinate;
  accuracy: number;
  altitude?: number;
  capturedAt: Date;
  source: "GPS" | "NETWORK" | "FUSED";
}

export interface PhotoProof {
  url: string;
  hash: string;
  direction: "N" | "S" | "E" | "W";
  coordinate?: Coordinate;
  capturedAt: Date;
}

export interface ProofPacket {
  id: UUID;
  propertyId: UUID;
  agentId: UUID;
  geoProofs: GeoProof[];
  photoProofs: PhotoProof[];
  cellTowers: CellTower[];
  wifiNetworks: WiFiAccessPoint[];
  bluetoothDevices: BluetoothBeacon[];
  deviceTelemetry: DeviceTelemetry[];
  status: CPOLStatus;
  reviewedBy?: UUID;
  reviewedAt?: Date;
  fraudConfidence: number;
  anomalyFlags: string[];
  createdAt: Date;
  completedAt?: Date;
}`;
fs.writeFileSync(path.join(root, 'src/value-objects/cpol.types.ts'), typesContent);

// ── ALGORITHM ──
const algoContent = `import type { ProofPacket, CellTower } from "../value-objects/cpol.types";
import { haversineDistance } from "@creftys/spatial-core";

export function computeProofScore(packet: ProofPacket): { confidence: number; anomalies: string[] } {
  const anomalies: string[] = [];
  let score = 0, maxScore = 0;

  if (packet.geoProofs.length >= 2) {
    maxScore += 0.25;
    const points = packet.geoProofs.map(p => p.coordinate);
    const maxDist = maxPairwiseDistance(points);
    if (maxDist < 50) score += 0.25;
    else if (maxDist < 200) score += 0.15;
    else if (maxDist < 500) score += 0.05;
    else anomalies.push("GPS_SPREAD_TOO_LARGE");
  }

  if (packet.geoProofs.length > 0) {
    maxScore += 0.15;
    const avgAccuracy = packet.geoProofs.reduce((s, p) => s + p.accuracy, 0) / packet.geoProofs.length;
    if (avgAccuracy < 15) score += 0.15;
    else if (avgAccuracy < 30) score += 0.10;
    else if (avgAccuracy < 50) score += 0.05;
    else anomalies.push("GPS_ACCURACY_TOO_LOW");
  }

  if (packet.cellTowers.length >= 3) {
    maxScore += 0.15;
    if (towerClusterConsistency(packet.cellTowers)) score += 0.15;
    else anomalies.push("CELL_TOWERS_INCONSISTENT");
  }

  if (packet.wifiNetworks.length >= 3) {
    maxScore += 0.10;
    const unique = new Set(packet.wifiNetworks.map(w => w.bssid.slice(0, 8))).size;
    if (unique >= 2) score += 0.10;
    else anomalies.push("WIFI_SUSPICIOUS_UNIFORMITY");
  }

  if (packet.photoProofs.length >= 4) { maxScore += 0.15; score += 0.15; }
  else if (packet.photoProofs.length >= 2) { maxScore += 0.15; score += 0.05; }
  else anomalies.push("PHOTO_PROOFS_INSUFFICIENT");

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

function estimateLocationFromTowers(_: CellTower[]): { lat: number; lng: number } | null {
  return null;
}`;
fs.writeFileSync(path.join(root, 'src/services/proof-algorithm.service.ts'), algoContent);

// ── SERVICE ──
const serviceContent = `import type { ProofPacket, GeoProof, PhotoProof, CellTower, WiFiAccessPoint, BluetoothBeacon, DeviceTelemetry } from "../value-objects/cpol.types";
import { computeProofScore } from "./proof-algorithm.service";
import { v4 as uuid } from "uuid";

export function createCPOLRequest(propertyId: string, agentId: string): ProofPacket {
  return {
    id: uuid(),
    propertyId,
    agentId,
    geoProofs: [],
    photoProofs: [],
    cellTowers: [],
    wifiNetworks: [],
    bluetoothDevices: [],
    deviceTelemetry: [],
    status: "REQUESTED",
    fraudConfidence: 1,
    anomalyFlags: [],
    createdAt: new Date(),
  };
}

export const addGeoProof = (p: ProofPacket, proof: GeoProof): ProofPacket => ({ ...p, geoProofs: [...p.geoProofs, proof], status: "IN_PROGRESS" });
export const addPhotoProof = (p: ProofPacket, proof: PhotoProof): ProofPacket => ({ ...p, photoProofs: [...p.photoProofs, proof], status: "IN_PROGRESS" });
export const addCellTower = (p: ProofPacket, t: CellTower): ProofPacket => ({ ...p, cellTowers: [...p.cellTowers, t] });
export const addWiFiNetwork = (p: ProofPacket, w: WiFiAccessPoint): ProofPacket => ({ ...p, wifiNetworks: [...p.wifiNetworks, w] });
export const addBluetoothDevice = (p: ProofPacket, b: BluetoothBeacon): ProofPacket => ({ ...p, bluetoothDevices: [...p.bluetoothDevices, b] });
export const addDeviceTelemetry = (p: ProofPacket, t: DeviceTelemetry): ProofPacket => ({ ...p, deviceTelemetry: [...p.deviceTelemetry, t] });

export function completeCPOL(packet: ProofPacket): ProofPacket {
  const { confidence, anomalies } = computeProofScore(packet);
  return { ...packet, status: "COMPLETED", fraudConfidence: confidence, anomalyFlags: anomalies, completedAt: new Date() };
}`;
fs.writeFileSync(path.join(root, 'src/services/cpol.service.ts'), serviceContent);

// ── BARREL ──
const barrel = `export type { CPOLStatus, CellTower, WiFiAccessPoint, BluetoothBeacon, DeviceTelemetry, GeoProof, PhotoProof, ProofPacket } from "./value-objects/cpol.types";
export { createCPOLRequest, addGeoProof, addPhotoProof, addCellTower, addWiFiNetwork, addBluetoothDevice, addDeviceTelemetry, completeCPOL } from "./services/cpol.service";
export { computeProofScore } from "./services/proof-algorithm.service";`;
fs.writeFileSync(path.join(root, 'src/index.ts'), barrel);

// ── TEST ──
const testContent = `import { createCPOLRequest, addGeoProof, addPhotoProof, completeCPOL } from "../src/services/cpol.service";
import { computeProofScore } from "../src/services/proof-algorithm.service";

describe("CPOL", () => {
  it("creates a CPOL request", () => {
    const packet = createCPOLRequest("prop-001", "agent-001");
    expect(packet.status).toBe("REQUESTED");
    expect(packet.id).toBeTruthy();
  });

  it("adds geo proof and transitions to IN_PROGRESS", () => {
    const packet = createCPOLRequest("prop-001", "agent-001");
    const updated = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });
    expect(updated.status).toBe("IN_PROGRESS");
    expect(updated.geoProofs).toHaveLength(1);
  });

  it("completes CPOL with a confidence score", () => {
    let packet = createCPOLRequest("prop-001", "agent-001");
    packet = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });
    packet = addPhotoProof(packet, { url: "https://photos.ownit.ug/p1.jpg", hash: "abc123", direction: "N", capturedAt: new Date() });
    const completed = completeCPOL(packet);
    expect(completed.status).toBe("COMPLETED");
    expect(completed.fraudConfidence).toBeGreaterThan(0);
  });

  it("algorithm returns low confidence for empty packet", () => {
    const packet = createCPOLRequest("prop-001", "agent-001");
    const { confidence } = computeProofScore(packet);
    expect(confidence).toBe(0);
  });
});`;
fs.writeFileSync(path.join(root, 'tests/cpol.test.ts'), testContent);

console.log('✅ CPOL files written.');
