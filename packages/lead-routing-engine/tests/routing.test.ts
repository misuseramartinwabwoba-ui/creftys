import { routeLead } from "../src/services/lead-router.service";

describe("lead-routing-engine", () => {
  const agents = [
    { id: "a1", fullName: "Robert", phone: "256700000001", tier: "AGENT", trustScore: 0.9, dealsClosed: 15, status: "ACTIVE", defaultTerritories: [{ district: "Wakiso" }] },
    { id: "a2", fullName: "Sarah", phone: "256700000002", tier: "AGENT", trustScore: 0.6, dealsClosed: 3, status: "ACTIVE", defaultTerritories: [{ district: "Wakiso" }] },
    { id: "a3", fullName: "Kato", phone: "256700000003", tier: "JUNIOR", trustScore: 0.4, dealsClosed: 1, status: "ACTIVE", defaultTerritories: [{ district: "Kampala" }] },
  ];

  it("routes lead to best agent in district", () => {
    const lead = { id: "l1", clientName: "Nakamya", clientPhone: "256712345678", requirements: { district: "Wakiso" }, status: "NEW", createdAt: new Date() };
    const result = routeLead(lead as any, agents as any);
    expect(result.assignedAgentId).toBe("a1");
    expect(result.fallbackAgentIds).toContain("a2");
  });

  it("returns null assignment if no agent in district", () => {
    const lead = { id: "l2", clientName: "Okello", clientPhone: "256701000002", requirements: { district: "Gulu" }, status: "NEW", createdAt: new Date() };
    const result = routeLead(lead as any, agents as any);
    expect(result.assignedAgentId).toBeNull();
  });
});
