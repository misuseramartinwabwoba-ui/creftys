// ML‑based trust scoring model (simulated for now)
import type { ProofPacket } from "@creftys/cpol-core";

export class AdaptiveTrustModel {
  predict(packets: ProofPacket[], features: { dealsClosed: number; dealsFailed: number; disputes: number; yearsActive: number }): number {
    // TODO: replace with real ML model (e.g., TensorFlow.js, ONNX)
    const base = packets.length > 0
      ? packets.reduce((sum, p) => sum + p.fraudConfidence, 0) / packets.length
      : 0;
    const completion = features.dealsClosed / Math.max(1, features.dealsClosed + features.dealsFailed);
    const penalty = Math.min(0.3, features.disputes * 0.1);
    const exp = Math.min(0.1, features.yearsActive * 0.02);
    return Math.max(0, Math.min(1, base * 0.5 + completion * 0.3 + exp - penalty));
  }
}
