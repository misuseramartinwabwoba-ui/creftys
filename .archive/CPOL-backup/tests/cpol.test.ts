import { createCPOLRequest, addGeoProof, addPhotoProof, completeCPOL } from "../src/services/cpol.service";
import { computeProofScore } from "../src/services/proof-algorithm.service";

describe("CPOL", () => {
  it("creates a CPOL request", () => { const packet = createCPOLRequest("prop-001", "agent-001"); expect(packet.status).toBe("REQUESTED"); expect(packet.id).toBeTruthy(); });
  it("adds geo proof and transitions to IN_PROGRESS", () => { const packet = createCPOLRequest("prop-001", "agent-001"); const updated = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" }); expect(updated.status).toBe("IN_PROGRESS"); expect(updated.geoProofs).toHaveLength(1); });
  it("completes CPOL with a confidence score", () => { let packet = createCPOLRequest("prop-001", "agent-001"); packet = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" }); packet = addPhotoProof(packet, { url: "https://photos.ownit.ug/p1.jpg", hash: "abc123", direction: "N", capturedAt: new Date() }); const completed = completeCPOL(packet); expect(completed.status).toBe("COMPLETED"); expect(completed.fraudConfidence).toBeGreaterThan(0); });
  it("algorithm returns low confidence for empty packet", () => { const packet = createCPOLRequest("prop-001", "agent-001"); const { confidence } = computeProofScore(packet); expect(confidence).toBe(0); });
});