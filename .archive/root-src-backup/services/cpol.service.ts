import type { ProofPacket, GeoProof, PhotoProof, CellTower, WiFiAccessPoint, BluetoothBeacon, DeviceTelemetry } from "../value-objects/cpol.types";
import { computeProofScore } from "./proof-algorithm.service";
import { v4 as uuid } from "uuid";

export function createCPOLRequest(propertyId: string, agentId: string): ProofPacket {
  return {
    id: uuid(), propertyId, agentId,
    geoProofs: [], photoProofs: [], cellTowers: [], wifiNetworks: [],
    bluetoothDevices: [], deviceTelemetry: [],
    status: "REQUESTED", fraudConfidence: 1, anomalyFlags: [],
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
}
