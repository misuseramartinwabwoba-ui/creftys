import type { Agent } from "@creftys/shared-domain";
import { canAgentOperate } from "@creftys/shared-domain";
import { haversineDistance } from "@creftys/spatial-core";
import type { Lead } from "../value-objects/lead.types";
import type { RoutingResult } from "../entities/routing-result.entity";

export function routeLead(lead: Lead, agents: Agent[], propertyCoord?: { lat: number; lng: number }): RoutingResult {
  const eligible = agents.filter(a =>
    canAgentOperate(a, { district: lead.requirements.district }) &&
    a.status === "ACTIVE"
  );

  if (eligible.length === 0) {
    return { lead, assignedAgentId: null, fallbackAgentIds: [], score: 0, reason: "No eligible agents in " + lead.requirements.district };
  }

  const scored = eligible.map(agent => {
    let score = agent.trustScore * 50 + Math.min(agent.dealsClosed, 20) * 2.5;

    if (propertyCoord) {
      const territoryCentre = { lat: 0.320, lng: 32.580 };
      const dist = haversineDistance(propertyCoord.lat, propertyCoord.lng, territoryCentre.lat, territoryCentre.lng);
      if (dist < 5000) score += 10;
      else if (dist < 20000) score += 5;
    }

    return { agent, score };
  }).sort((a, b) => b.score - a.score);

  const best = scored[0];
  return {
    lead: { ...lead, status: "ASSIGNED", assignedAgentId: best.agent.id, slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000) },
    assignedAgentId: best.agent.id,
    fallbackAgentIds: scored.slice(1, 3).map(s => s.agent.id),
    score: best.score,
    reason: "Agent " + best.agent.fullName + " selected (trust: " + best.agent.trustScore + ", deals: " + best.agent.dealsClosed + ")",
  };
}

export function reassignLead(lead: Lead, agents: Agent[], excludeAgentId: string): RoutingResult {
  const remaining = agents.filter(a => a.id !== excludeAgentId);
  return routeLead(lead, remaining);
}