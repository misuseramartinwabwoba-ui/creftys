const fs = require('fs');
const path = require('path');

// 1. agent‑core trust service
const trustSrc = [
  'import type { ProofPacket } from "@creftys/cpol-core";',
  '',
  'export function computeTrustScore(input: {',
  '  cpolPackets: ProofPacket[];',
  '  dealsClosed: number;',
  '  dealsFailed: number;',
  '  disputes: number;',
  '  yearsActive: number;',
  '}): number {',
  '  const cpolAvg = input.cpolPackets.length > 0',
  '    ? input.cpolPackets.reduce((sum, p) => sum + p.fraudConfidence, 0) / input.cpolPackets.length',
  '    : 0;',
  '  const completionRate = input.dealsClosed / Math.max(1, input.dealsClosed + input.dealsFailed);',
  '  const penalty = Math.min(0.3, input.disputes * 0.1);',
  '  const exp = Math.min(0.1, input.yearsActive * 0.02);',
  '  return Math.max(0, Math.min(1, cpolAvg * 0.5 + completionRate * 0.3 + exp - penalty));',
  '}',
].join('\n');
fs.writeFileSync('packages/agent-core/src/services/trust.service.ts', trustSrc);
console.log('✅ agent-core trust updated');

// 2. lead‑routing‑engine – add distance factor
const routerSrc = [
  'import type { Agent } from "@creftys/agent-core";',
  'import { canAgentOperate } from "@creftys/agent-core";',
  'import { haversineDistance } from "@creftys/spatial-core";',
  'import type { Lead } from "../value-objects/lead.types";',
  'import type { RoutingResult } from "../entities/routing-result.entity";',
  '',
  'export function routeLead(lead: Lead, agents: Agent[], propertyCoord?: { lat: number; lng: number }): RoutingResult {',
  '  const eligible = agents.filter(a =>',
  '    canAgentOperate(a, { district: lead.requirements.district }) &&',
  '    a.status === "ACTIVE"',
  '  );',
  '',
  '  if (eligible.length === 0) {',
  '    return { lead, assignedAgentId: null, fallbackAgentIds: [], score: 0, reason: "No eligible agents in " + lead.requirements.district };',
  '  }',
  '',
  '  const scored = eligible.map(agent => {',
  '    let score = agent.trustScore * 50 + Math.min(agent.dealsClosed, 20) * 2.5;',
  '',
  '    if (propertyCoord) {',
  '      const territoryCentre = { lat: 0.320, lng: 32.580 };',
  '      const dist = haversineDistance(propertyCoord.lat, propertyCoord.lng, territoryCentre.lat, territoryCentre.lng);',
  '      if (dist < 5000) score += 10;',
  '      else if (dist < 20000) score += 5;',
  '    }',
  '',
  '    return { agent, score };',
  '  }).sort((a, b) => b.score - a.score);',
  '',
  '  const best = scored[0];',
  '  return {',
  '    lead: { ...lead, status: "ASSIGNED", assignedAgentId: best.agent.id, slaDeadline: new Date(Date.now() + 24 * 60 * 60 * 1000) },',
  '    assignedAgentId: best.agent.id,',
  '    fallbackAgentIds: scored.slice(1, 3).map(s => s.agent.id),',
  '    score: best.score,',
  '    reason: "Agent " + best.agent.fullName + " selected (trust: " + best.agent.trustScore + ", deals: " + best.agent.dealsClosed + ")",',
  '  };',
  '}',
  '',
  'export function reassignLead(lead: Lead, agents: Agent[], excludeAgentId: string): RoutingResult {',
  '  const remaining = agents.filter(a => a.id !== excludeAgentId);',
  '  return routeLead(lead, remaining);',
  '}',
].join('\n');
fs.writeFileSync('packages/lead-routing-engine/src/services/lead-router.service.ts', routerSrc);
console.log('✅ lead-routing-engine updated');

// 3. property‑core – CPOL‑driven verification
const verifySrc = [
  'import type { ProofPacket } from "@creftys/cpol-core";',
  'import type { Property } from "../entities/property.entity";',
  '',
  'export function updateVerificationFromCPOL(property: Property, packet: ProofPacket): Property {',
  '  if (packet.status !== "COMPLETED") return property;',
  '  if (packet.fraudConfidence >= 0.8) {',
  '    return { ...property, verification: "VERIFIED", updatedAt: new Date() };',
  '  }',
  '  return property;',
  '}',
].join('\n');
fs.mkdirSync('packages/property-core/src/services', { recursive: true });
fs.writeFileSync('packages/property-core/src/services/verification.service.ts', verifySrc);

// Add to barrel
const barrelPath = 'packages/property-core/src/index.ts';
let barrel = fs.readFileSync(barrelPath, 'utf8');
if (!barrel.includes('verification.service')) {
  barrel += '\nexport { updateVerificationFromCPOL } from "./services/verification.service";\n';
  fs.writeFileSync(barrelPath, barrel);
}
console.log('✅ property-core verification service added');

// 4. Integration test
const testSrc = [
  'import { createCPOLRequest, addGeoProof, completeCPOL } from "@creftys/cpol-core";',
  'import { computeTrustScore } from "@creftys/agent-core";',
  'import { routeLead } from "../src/services/lead-router.service";',
  'import { updateVerificationFromCPOL } from "@creftys/property-core";',
  '',
  'describe("CPOL integration", () => {',
  '  it("updates agent trust from CPOL confidence", () => {',
  '    const packet = createCPOLRequest("prop-001", "agent-001");',
  '    const withGeo = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });',
  '    const completed = completeCPOL(withGeo);',
  '',
  '    const trust = computeTrustScore({',
  '      cpolPackets: [completed],',
  '      dealsClosed: 10,',
  '      dealsFailed: 1,',
  '      disputes: 0,',
  '      yearsActive: 2,',
  '    });',
  '    expect(trust).toBeGreaterThan(0.5);',
  '  });',
  '',
  '  it("routes lead using CPOL‑assisted trust", () => {',
  '    const packet = createCPOLRequest("prop-001", "a1");',
  '    const withGeo = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });',
  '    const completed = completeCPOL(withGeo);',
  '    const trust = computeTrustScore({ cpolPackets: [completed], dealsClosed: 10, dealsFailed: 1, disputes: 0, yearsActive: 2 });',
  '',
  '    const agents = [',
  '      { id: "a1", fullName: "Robert", phone: "256700000001", tier: "AGENT", trustScore: trust, dealsClosed: 10, status: "ACTIVE", defaultTerritories: [{ district: "Wakiso" }] },',
  '    ];',
  '    const lead = { id: "l1", clientName: "Nakamya", clientPhone: "256712345678", requirements: { district: "Wakiso" }, status: "NEW", createdAt: new Date() };',
  '    const result = routeLead(lead as any, agents as any, { lat: 0.320, lng: 32.580 });',
  '    expect(result.assignedAgentId).toBe("a1");',
  '    expect(result.score).toBeGreaterThan(50);',
  '  });',
  '',
  '  it("updates property verification from CPOL", () => {',
  '    const property = { id: "prop-001", verification: "PENDING" } as any;',
  '    const packet = createCPOLRequest("prop-001", "agent-001");',
  '    const withGeo = addGeoProof(packet, { coordinate: { lat: 0.300, lng: 32.580 }, accuracy: 10, capturedAt: new Date(), source: "GPS" });',
  '    const completed = completeCPOL(withGeo);',
  '    completed.fraudConfidence = 0.9;',
  '    const updated = updateVerificationFromCPOL(property, completed);',
  '    expect(updated.verification).toBe("VERIFIED");',
  '  });',
  '});',
].join('\n');
fs.writeFileSync('packages/lead-routing-engine/tests/cpol-integration.test.ts', testSrc);
console.log('✅ integration test written');
