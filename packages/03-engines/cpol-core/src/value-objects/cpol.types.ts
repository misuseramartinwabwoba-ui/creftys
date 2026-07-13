import type { UUID } from "@creftys/shared-types";
import type { Coordinate } from "@creftys/spatial-core";

export type CPOLStatus = "REQUESTED" | "ASSIGNED" | "IN_PROGRESS" | "COMPLETED" | "REJECTED";

export interface CellTower {
  mcc: number; mnc: number; lac: number; cellId: number;
  signalStrength: number; timingAdvance?: number;
}

export interface WiFiAccessPoint {
  ssid: string; bssid: string; signalStrength: number; frequency?: number;
}

export interface BluetoothBeacon {
  name?: string; mac: string; signalStrength: number;
}

export interface DeviceTelemetry {
  deviceId: string; batteryLevel?: number; isCharging?: boolean;
  barometricPressure?: number; magnetometerHeading?: number;
  accelerometer?: { x: number; y: number; z: number }; timestamp: Date;
}

export interface GeoProof {
  coordinate: Coordinate; accuracy: number; altitude?: number;
  capturedAt: Date; source: "GPS" | "NETWORK" | "FUSED";
}

export interface PhotoProof {
  url: string; hash: string; direction: "N" | "S" | "E" | "W";
  coordinate?: Coordinate; capturedAt: Date;
}

export interface ProofPacket {
  id: UUID; propertyId: UUID; agentId: UUID;
  geoProofs: GeoProof[]; photoProofs: PhotoProof[];
  cellTowers: CellTower[]; wifiNetworks: WiFiAccessPoint[];
  bluetoothDevices: BluetoothBeacon[]; deviceTelemetry: DeviceTelemetry[];
  status: CPOLStatus; reviewedBy?: UUID; reviewedAt?: Date;
  fraudConfidence: number; anomalyFlags: string[];
  createdAt: Date; completedAt?: Date;
}
