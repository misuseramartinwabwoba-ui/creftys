import { autoCreateAgent, promoteAgent } from "@creftys/shared-domain";
import { matchDemand, delegateDemand } from "@creftys/shared-domain";
import { canAgentOperate, getTerritorySpecificity } from "@creftys/shared-domain";
import { createCPOLRequest, addGeoProof, addPhotoProof, addCellTower, addWiFiNetwork, completeCPOL } from "@creftys/cpol-core";
import { computeProofScore } from "@creftys/cpol-core";
import { computeTrustScore } from "@creftys/shared-domain";
import { routeLead } from "../src/services/lead-router.service";

describe("OwnIt UG Full Domain Chain", () => {
  let agent: any;

  // ── 1. Agent lifecycle ──
  it("auto-creates a JUNIOR agent", () => {
    agent = autoCreateAgent("+256700000001", "Robert");
    expect(agent.tier).toBe("JUNIOR");
    expect(agent.onboardingStatus).toBe("AUTO_CREATED");
  });

  it("assigns Wakiso territory", () => {
    agent = { ...agent, defaultTerritories: [{ district: "Wakiso", county: "Busiro", parish: "Kibutika" }] };
    expect(canAgentOperate(agent, { district: "Wakiso" })).toBe(true);
    expect(canAgentOperate(agent, { district: "Kampala" })).toBe(false);
    expect(getTerritorySpecificity(agent, "Wakiso")).toBe(3); // parish-level
  });

  it("promotes to AGENT after 5 deals", () => {
    agent = { ...agent, dealsClosed: 5 };
    agent = promoteAgent(agent);
    expect(agent.tier).toBe("AGENT");
  });

  // ── 2. Demand matching (client looking for property) ──
  it("matches a client demand to an available property", () => {
    const ticket = {
      id: "dem-001",
      requestingAgentId: agent.id,
      clientName: "Nakamya",
      clientPhone: "+256712345678",
      requirements: { district: "Wakiso", propertyType: "residential", maxBudget: 250_000_000, bedrooms: 3 },
      status: "OPEN",
      createdAt: new Date(),
    };
    const available = [
      { id: "prop-001", district: "Wakiso", type: "residential", priceUgx: 240_000_000, bedrooms: 3 },
    ];
    const match = matchDemand(ticket as any, available);
    expect(match).not.toBeNull();
    expect(match!.id).toBe("prop-001");
  });

  it("delegates demand to system when no property matches", () => {
    const ticket = {
      id: "dem-002",
      requestingAgentId: agent.id,
      clientName: "Okello",
      clientPhone: "+256701000002",
      requirements: { district: "Gulu", propertyType: "land", maxBudget: 50_000_000 },
      status: "OPEN",
      createdAt: new Date(),
    };
    const available: any[] = [];
    const match = matchDemand(ticket as any, available);
    expect(match).toBeNull();
    const delegation = delegateDemand(ticket as any, agent.id);
    expect(delegation.status).toBe("PENDING");
    expect(delegation.delegatedTo).toBe("SYSTEM");
  });

  // ── 3. CPOL proof-of-location (agent visits property) ──
  it("creates a CPOL proof packet for a property visit", () => {
    const packet = createCPOLRequest("prop-001", agent.id);
    expect(packet.status).toBe("REQUESTED");
    expect(packet.propertyId).toBe("prop-001");

    // Agent arrives, GPS locks
    const withGeo = addGeoProof(packet, {
      coordinate: { lat: 0.300, lng: 32.580 },
      accuracy: 8,
      capturedAt: new Date(),
      source: "GPS",
    });
    expect(withGeo.status).toBe("IN_PROGRESS");

    // Takes photos in 4 directions
    let withPhotos = withGeo;
    for (const dir of ["N", "S", "E", "W"] as const) {
      withPhotos = addPhotoProof(withPhotos, {
        url: "https://photos.ownit.ug/prop-001-" + dir + ".jpg",
        hash: "sha256-" + dir,
        direction: dir,
        coordinate: { lat: 0.300, lng: 32.580 },
        capturedAt: new Date(),
      });
    }
    expect(withPhotos.photoProofs).toHaveLength(4);

    // Collects environmental signals (cell towers, WiFi)
    let withEnv = withPhotos;
    withEnv = addCellTower(withEnv, { mcc: 641, mnc: 1, lac: 1234, cellId: 56789, signalStrength: -65 });
    withEnv = addCellTower(withEnv, { mcc: 641, mnc: 1, lac: 1234, cellId: 56790, signalStrength: -72 });
    withEnv = addCellTower(withEnv, { mcc: 641, mnc: 1, lac: 1234, cellId: 56791, signalStrength: -80 });
    withEnv = addWiFiNetwork(withEnv, { ssid: "MuyengaNet", bssid: "00:11:22:33:44:55", signalStrength: -45 });
    withEnv = addWiFiNetwork(withEnv, { ssid: "Africell-4G", bssid: "AA:BB:CC:DD:EE:FF", signalStrength: -55 });
    withEnv = addWiFiNetwork(withEnv, { ssid: "CafeWifi", bssid: "11:22:33:44:55:66", signalStrength: -60 });

    // Complete the proof
    const completed = completeCPOL(withEnv);
    expect(completed.status).toBe("COMPLETED");
    expect(completed.fraudConfidence).toBeGreaterThan(0.5);
    expect(completed.fraudConfidence).toBeLessThanOrEqual(1);
  });

  // ── 4. CPOL algorithm detects anomalies ──
  it("flags suspicious proof packets (low GPS accuracy, no photos)", () => {
    const packet = createCPOLRequest("prop-002", "agent-002");
    const withGeo = addGeoProof(packet, {
      coordinate: { lat: 0.500, lng: 32.700 },
      accuracy: 75,  // very poor accuracy
      capturedAt: new Date(),
      source: "GPS",
    });
    const { confidence, anomalies } = computeProofScore(withGeo);
    expect(confidence).toBeLessThan(0.3);
    expect(anomalies).toContain("PHOTO_PROOFS_INSUFFICIENT");
    expect(anomalies).toContain("GPS_ACCURACY_TOO_LOW");
  });

  // ── 5. CPOL feeds into agent trust score ──
  it("computes agent trust from CPOL history", () => {
    const packet1 = createCPOLRequest("prop-001", agent.id);
    const p1 = addGeoProof(packet1, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });
    const c1 = completeCPOL(p1);

    const packet2 = createCPOLRequest("prop-003", agent.id);
    const p2 = addGeoProof(packet2, { coordinate: { lat: 0.310, lng: 32.585 }, accuracy: 12, capturedAt: new Date(), source: "GPS" });
    const c2 = completeCPOL(p2);

    const trust = computeTrustScore({
      cpolPackets: [c1, c2],
      dealsClosed: 10,
      dealsFailed: 1,
      disputes: 0,
      yearsActive: 2,
    });
    expect(trust).toBeGreaterThan(0.6);
    expect(trust).toBeLessThanOrEqual(1);
  });

  // ── 6. Lead routing uses trust scores ──
  it("routes a lead to the best available agent based on trust + territory", () => {
    const trustedAgent = {
      id: agent.id,
      fullName: "Robert",
      phone: "+256700000001",
      tier: "AGENT",
      trustScore: 0.85,
      dealsClosed: 10,
      status: "ACTIVE",
      defaultTerritories: [{ district: "Wakiso" }],
    };
    const weakerAgent = {
      id: "agent-002",
      fullName: "Sarah",
      phone: "+256700000002",
      tier: "JUNIOR",
      trustScore: 0.45,
      dealsClosed: 2,
      status: "ACTIVE",
      defaultTerritories: [{ district: "Wakiso" }],
    };

    const lead = {
      id: "lead-001",
      clientName: "Mugisha",
      clientPhone: "+256701000003",
      requirements: { district: "Wakiso", propertyType: "residential" },
      status: "NEW",
      createdAt: new Date(),
    };

    const result = routeLead(lead as any, [weakerAgent, trustedAgent] as any);
    expect(result.assignedAgentId).toBe(agent.id);
    expect(result.score).toBeGreaterThan(40);
    expect(result.reason).toContain("Robert");
  });

  // ── 7. No agent available in district ──
  it("returns null when no agent is available in the required district", () => {
    const lead = {
      id: "lead-002",
      clientName: "Auma",
      clientPhone: "+256701000004",
      requirements: { district: "Moroto" },
      status: "NEW",
      createdAt: new Date(),
    };
    const agents = [{
      id: "agent-003",
      fullName: "Kato",
      phone: "+256700000003",
      tier: "AGENT",
      trustScore: 0.7,
      dealsClosed: 5,
      status: "ACTIVE",
      defaultTerritories: [{ district: "Kampala" }],
    }];
    const result = routeLead(lead as any, agents as any);
    expect(result.assignedAgentId).toBeNull();
    expect(result.reason).toContain("Moroto");
  });
});