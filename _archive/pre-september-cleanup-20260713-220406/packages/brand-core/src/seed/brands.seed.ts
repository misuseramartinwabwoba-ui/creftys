import type { Brand } from "../domain/entities/brand.entity";

export const ALL_BRANDS: Brand[] = [
  // Real Estate
  { id: "OWNIT_UG",    tenantId: "REALESTATE",   type: "PRIMARY",   displayName: "OwnIt UG",        active: true },
  { id: "SURENTALS",   tenantId: "REALESTATE",   type: "SUB_BRAND", parentBrandId: "OWNIT_UG", displayName: "Surentals", active: true },
  { id: "GOLDCRANE",   tenantId: "REALESTATE",   type: "SUB_BRAND", parentBrandId: "OWNIT_UG", displayName: "GoldCrane", active: true },
  { id: "BUILDGRID",   tenantId: "REALESTATE",   type: "SUB_BRAND", parentBrandId: "OWNIT_UG", displayName: "BuildGrid", active: true },
  // Labour
  { id: "ASSURICA",    tenantId: "LABOUR",       type: "PRIMARY",   displayName: "Assurica Placements", active: true },
  // Agriculture
  { id: "AGRIGRID",    tenantId: "AGRICULTURE",  type: "PRIMARY",   displayName: "AgriGrid",        active: true },
  // Finance
  { id: "WEALTHGRID",  tenantId: "FINANCE",      type: "PRIMARY",   displayName: "WealthGrid",      active: true },
  // Health
  { id: "CAREGRID",    tenantId: "HEALTH",       type: "PRIMARY",   displayName: "CareGrid",        active: true },
];
