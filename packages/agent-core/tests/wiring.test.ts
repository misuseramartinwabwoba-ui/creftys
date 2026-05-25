import { autoCreateAgent, promoteAgent } from "../src/services/onboarding.service";
import { matchDemand, delegateDemand } from "../src/services/demand.service";
import { canAgentOperate } from "../src/services/territory.service";

describe("agent-core wiring", () => {
  let agent: any;

  it("creates JUNIOR agent", () => {
    agent = autoCreateAgent("+256700000001", "Robert");
    expect(agent.tier).toBe("JUNIOR");
  });

  it("promotes to AGENT after 5 deals", () => {
    agent = { ...agent, dealsClosed: 5 };
    agent = promoteAgent(agent);
    expect(agent.tier).toBe("AGENT");
  });

  it("matches demand", () => {
    const ticket = {
      id: "d1", requestingAgentId: agent.id, clientName: "Nakamya", clientPhone: "256712345678",
      requirements: { district: "Wakiso", propertyType: "residential", maxBudget: 250_000_000 },
      status: "OPEN", createdAt: new Date(),
    };
    const available = [{ id: "p1", district: "Wakiso", type: "residential", priceUgx: 240_000_000 }];
    const match = matchDemand(ticket as any, available);
    expect(match).not.toBeNull();
  });

  it("delegates demand", () => {
    const ticket = {
      id: "d2", requestingAgentId: agent.id, clientName: "Okello", clientPhone: "256701000002",
      requirements: { district: "Gulu", propertyType: "land", maxBudget: 50_000_000 },
      status: "OPEN", createdAt: new Date(),
    };
    const delegation = delegateDemand(ticket as any, agent.id);
    expect(delegation.status).toBe("PENDING");
  });

  it("territory match", () => {
    agent = { ...agent, defaultTerritories: [{ district: "Wakiso" }] };
    expect(canAgentOperate(agent, { district: "Wakiso" })).toBe(true);
    expect(canAgentOperate(agent, { district: "Kampala" })).toBe(false);
  });
});
