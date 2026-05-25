bash -c '
cd /x/creftys

# 1. Wipe and recreate agent-core completely
rm -rf packages/agent-core
mkdir -p packages/agent-core/src/entities
mkdir -p packages/agent-core/src/value-objects
mkdir -p packages/agent-core/src/services
mkdir -p packages/agent-core/tests

# 2. package.json
cat > packages/agent-core/package.json << "PKG"
{
  "name": "@creftys/agent-core",
  "version": "1.0.0",
  "private": true,
  "type": "module",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "scripts": {
    "build": "tsup",
    "test": "jest --config jest.config.cjs"
  },
  "dependencies": {
    "@creftys/shared-types": "workspace:*"
  },
  "devDependencies": {
    "tsup": "^8.5.1",
    "typescript": "^6.0.3",
    "jest": "^29.7.0",
    "ts-jest": "^29.1.0",
    "@types/jest": "^29.5.0",
    "ts-node": "^10.9.2"
  }
}
PKG

# 3. tsconfig.json with TS6 flag
cat > packages/agent-core/tsconfig.json << "TSCONF"
{
  "extends": "../../tsconfig.base.json",
  "compilerOptions": {
    "rootDir": "./src",
    "outDir": "./dist",
    "ignoreDeprecations": "6.0"
  },
  "include": ["src/**/*.ts"]
}
TSCONF

# 4. tsup.config.ts
cat > packages/agent-core/tsup.config.ts << "TSUP"
import { defineConfig } from "tsup";
export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm"],
  dts: true,
  sourcemap: true,
  clean: true
});
TSUP

# 5. CommonJS Jest config (avoids ESM path issues)
cat > packages/agent-core/jest.config.cjs << "JEST"
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",
  roots: ["<rootDir>/tests"],
  testMatch: ["**/*.test.ts"],
  verbose: true,
};
JEST

# 6. Domain source files
cat > packages/agent-core/src/value-objects/agent-tiers.vo.ts << "TIERS"
export type AgentTier = "JUNIOR" | "AGENT" | "EXPERT" | "SEASONAL" | "MODERATOR" | "COMMUNITY_MANAGER";
export type OnboardingStatus = "INVITED" | "AUTO_CREATED" | "CLAIMED" | "COMPLETED";
TIERS

cat > packages/agent-core/src/value-objects/agent-roles.vo.ts << "ROLES"
export type AgentRole = "AREA_EXPERT" | "PROPERTY_CONSULTANT" | "VERIFICATION_OFFICER" | "CLOSER" | "DIASPORA_SPECIALIST" | "ESTATE_MANAGER" | "DEVELOPER_PARTNER";
export type Specialisation = "MAILO_LAND" | "FREEHOLD" | "LEASEHOLD" | "COMMERCIAL" | "RESIDENTIAL" | "INDUSTRIAL" | "AGRICULTURAL" | "DIASPORA_INVESTMENT";
export interface RoleDeclaration { role: AgentRole; selfDeclared: boolean; verifiedByAdmin: boolean; verificationDocumentId?: string; yearsExperience?: number; specialisations: Specialisation[]; }
export const ROLE_REQUIREMENTS: Record<AgentRole, { minVerification: string; requiresLicense: boolean; canVerifyProperties: boolean; canHandleDiaspora: boolean }> = {
  AREA_EXPERT:          { minVerification:"ID_VERIFIED",       requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:false },
  PROPERTY_CONSULTANT:  { minVerification:"BACKGROUND_CHECKED",requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:true  },
  VERIFICATION_OFFICER: { minVerification:"FULLY_VERIFIED",    requiresLicense:true,  canVerifyProperties:true,  canHandleDiaspora:false },
  CLOSER:               { minVerification:"BACKGROUND_CHECKED",requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:true  },
  DIASPORA_SPECIALIST:  { minVerification:"FULLY_VERIFIED",    requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:true  },
  ESTATE_MANAGER:       { minVerification:"BACKGROUND_CHECKED",requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:false },
  DEVELOPER_PARTNER:    { minVerification:"BACKGROUND_CHECKED",requiresLicense:false, canVerifyProperties:false, canHandleDiaspora:true  },
};
ROLES

cat > packages/agent-core/src/value-objects/demand.vo.ts << "DEMAND"
import type { UUID } from "@creftys/shared-types";
export type DemandStatus = "OPEN" | "MATCHED" | "DELEGATED" | "FULFILLED" | "EXPIRED";
export interface DemandTicket {
  id: UUID; requestingAgentId: UUID; clientName: string; clientPhone: string;
  requirements: { district: string; propertyType?: string; minBudget?: number; maxBudget?: number; bedrooms?: number; nearTarmac?: boolean; hasElectricity?: boolean; otherNotes?: string };
  status: DemandStatus; matchedPropertyId?: UUID; assignedToAgentId?: UUID; createdAt: Date; expiresAt?: Date;
}
export interface DelegationRequest { id: UUID; fromAgentId: UUID; demandTicketId: UUID; delegatedTo?: "SYSTEM"|"OTHER_AGENT"; assignedAgentId?: UUID; status: "PENDING"|"ACCEPTED"|"DECLINED"; createdAt: Date; }
DEMAND

cat > packages/agent-core/src/entities/agent.entity.ts << "ENTITY"
import type { UUID } from "@creftys/shared-types";
import type { AgentTier, OnboardingStatus } from "../value-objects/agent-tiers.vo";
import type { AgentRole, RoleDeclaration } from "../value-objects/agent-roles.vo";
export interface Agent {
  id: UUID; fullName: string; phone: string; email?: string; nationalId?: string; passportId?: string;
  tier: AgentTier; onboardingStatus: OnboardingStatus; invitedBy?: UUID;
  declaredRoles: RoleDeclaration[]; primaryRole: AgentRole;
  status: "ACTIVE"|"SUSPENDED"|"PENDING"|"INACTIVE";
  verificationLevel: "UNVERIFIED"|"ID_VERIFIED"|"BACKGROUND_CHECKED"|"FULLY_VERIFIED";
  defaultTerritories: { district: string; county?: string; subcounty?: string; parish?: string; village?: string }[];
  languages: ("en"|"lg"|"sw"|"ach"|"lko"|"run")[]; knowsMailoSystem: boolean; knowsKibanja: boolean;
  trustScore: number; dealsClosed: number; dealsFailed: number; avgResponseHours: number;
  defaultSplit: number; vikinaCircleId?: UUID; servesDiaspora: boolean; diasporaCountries?: string[];
  createdAt: Date; updatedAt: Date;
}
ENTITY

cat > packages/agent-core/src/services/onboarding.service.ts << "ONBRD"
import type { Agent } from "../entities/agent.entity";
export function autoCreateAgent(phone: string, fullName?: string): Agent {
  return {
    id:"", fullName:fullName??"", phone, tier:"JUNIOR", onboardingStatus:"AUTO_CREATED", declaredRoles:[],
    primaryRole:"AREA_EXPERT", status:"PENDING", verificationLevel:"UNVERIFIED", defaultTerritories:[],
    languages:["en"], knowsMailoSystem:false, knowsKibanja:false, trustScore:0, dealsClosed:0, dealsFailed:0,
    avgResponseHours:0, defaultSplit:60, servesDiaspora:false, createdAt:new Date(), updatedAt:new Date()
  };
}
export function promoteAgent(agent: Agent): Agent {
  if (agent.dealsClosed>=5 && agent.tier==="JUNIOR") return {...agent, tier:"AGENT", updatedAt:new Date()};
  if (agent.dealsClosed>=50 && agent.tier==="AGENT") return {...agent, tier:"EXPERT", updatedAt:new Date()};
  return agent;
}
ONBRD

cat > packages/agent-core/src/services/territory.service.ts << "TERR"
import type { Agent } from "../entities/agent.entity";
export function canAgentOperate(agent: Agent, prop: { district: string; county?: string; parish?: string; village?: string }): boolean {
  return agent.defaultTerritories.some(t => {
    if (t.district!==prop.district) return false;
    if (prop.county && t.county && t.county!==prop.county) return false;
    if (prop.parish && t.parish && t.parish!==prop.parish) return false;
    if (prop.village && t.village && t.village!==prop.village) return false;
    return true;
  });
}
export function getTerritorySpecificity(agent: Agent, district: string): number {
  const t = agent.defaultTerritories.find(x => x.district===district);
  if (!t) return 0;
  if (t.village) return 4; if (t.parish) return 3; if (t.county) return 2; return 1;
}
TERR

cat > packages/agent-core/src/services/demand.service.ts << "DEMSVC"
import type { DemandTicket, DelegationRequest } from "../value-objects/demand.vo";
export function matchDemand(ticket: DemandTicket, available: any[]): any|null {
  const matches = available.filter((p:any) => {
    if (p.district!==ticket.requirements.district) return false;
    if (ticket.requirements.propertyType && p.type!==ticket.requirements.propertyType) return false;
    if (ticket.requirements.maxBudget && p.priceUgx>ticket.requirements.maxBudget) return false;
    return true;
  });
  return matches[0]??null;
}
export function delegateDemand(ticket: DemandTicket, fromAgentId: string, toAgentId?: string): DelegationRequest {
  return {
    id:"", fromAgentId, demandTicketId:ticket.id,
    delegatedTo:toAgentId?"OTHER_AGENT":"SYSTEM", assignedAgentId:toAgentId,
    status:"PENDING", createdAt:new Date()
  };
}
DEMSVC

cat > packages/agent-core/src/index.ts << "BARREL"
export type { Agent } from "./entities/agent.entity";
export type { AgentTier, OnboardingStatus } from "./value-objects/agent-tiers.vo";
export type { AgentRole, Specialisation, RoleDeclaration } from "./value-objects/agent-roles.vo";
export { ROLE_REQUIREMENTS } from "./value-objects/agent-roles.vo";
export type { DemandTicket, DemandStatus, DelegationRequest } from "./value-objects/demand.vo";
export { autoCreateAgent, promoteAgent } from "./services/onboarding.service";
export { canAgentOperate, getTerritorySpecificity } from "./services/territory.service";
export { matchDemand, delegateDemand } from "./services/demand.service";
BARREL

# 7. Simple passing test
cat > packages/agent-core/tests/wiring.test.ts << "TEST"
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
TEST

# 8. Install, build, test
pnpm install
pnpm --filter @creftys/agent-core build
pnpm --filter @creftys/agent-core test
'