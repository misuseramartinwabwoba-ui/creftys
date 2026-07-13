import { createCPOLRequest, addGeoProof, completeCPOL } from "@creftys/cpol-core";
import { computeTrustScore } from "@creftys/shared-domain";
import { routeLead } from "../src/services/lead-router.service";

describe("CPOL integration", () => {
  it("updates agent trust from CPOL confidence", () => {
    const packet = createCPOLRequest("prop-001", "agent-001");
    const withGeo = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });
    const completed = completeCPOL(withGeo);
    const trust = computeTrustScore({ cpolPackets: [completed], dealsClosed: 10, dealsFailed: 1, disputes: 0, yearsActive: 2 });
    expect(trust).toBeGreaterThan(0.5);
  });

  it("routes lead using CPOL-assisted trust", () => {
    const packet = createCPOLRequest("prop-001", "a1");
    const withGeo = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });
    const completed = completeCPOL(withGeo);
    const trust = computeTrustScore({ cpolPackets: [completed], dealsClosed: 10, dealsFailed: 1, disputes: 0, yearsActive: 2 });
    const agents = [{ id: "a1", fullName: "Robert", phone: "256700000001", tier: "AGENT", trustScore: trust, dealsClosed: 10, status: "ACTIVE", defaultTerritories: [{ district: "Wakiso" }] }];
    const lead = { id: "l1", clientName: "Nakamya", clientPhone: "256712345678", requirements: { district: "Wakiso" }, status: "NEW", createdAt: new Date() };
    const result = routeLead(lead as any, agents as any, { lat: 0.320, lng: 32.580 });
    expect(result.assignedAgentId).toBe("a1");
    expect(result.score).toBeGreaterThan(50);
  });
});
