import type { Agent } from "../entities/agent.entity";
import type { CoverageRadius } from "../value-objects/agent-types.vo";

/**
 * Check whether an agent is eligible for a lead in a given district.
 */
export function isAgentEligible(agent: Agent, district: string, requireActive: boolean = true): boolean {
  if (requireActive && agent.availability !== "AVAILABLE") return false;
  return agent.territories.some(t => t.district === district);
}

/**
 * Score an agent for lead assignment.
 * Higher score = better candidate.
 */
export function scoreAgent(agent: Agent, district: string): number {
  let score = agent.trustScore.score;
  if (isAgentEligible(agent, district)) score += 10;
  if (agent.tier === "PLATINUM" || agent.tier === "PREMIUM") score += 5;
  return score;
}
