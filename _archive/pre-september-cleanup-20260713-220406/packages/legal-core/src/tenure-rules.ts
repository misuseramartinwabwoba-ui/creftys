import type { TenureType, LandlordType, TitleDeed } from "./legal.types";

export function canSellKibanja(hasLandlordConsent: boolean): boolean {
  return hasLandlordConsent === true;
}

export function canBeFractional(tenureType: TenureType): boolean {
  return tenureType === "freehold" || tenureType === "mailo";
}

export function isFullTitle(tenureType: TenureType): boolean {
  return tenureType === "freehold" || tenureType === "mailo" || tenureType === "leasehold";
}

export function requiresLocalCouncilVerification(tenureType: TenureType): boolean {
  return tenureType === "customary";
}

export function getTenureHierarchy(tenureType: TenureType): "superior" | "subordinate" {
  if (tenureType === "mailo" || tenureType === "freehold") return "superior";
  if (tenureType === "kibanja" || tenureType === "kibanja_kabaka" || tenureType === "land_sale_agreement") return "subordinate";
  return "superior";
}

export function isDiasporaEligible(tenureType: TenureType): boolean {
  return isFullTitle(tenureType);
}

export function requiresURAStamp(tenureType: TenureType): boolean {
  return tenureType === "mailo" || tenureType === "freehold";
}

export function isNonCitizenEligible(tenureType: TenureType): boolean {
  return tenureType === "leasehold" || tenureType === "leasehold_kabaka";
}

export function isKabakaLand(tenureType: TenureType): boolean {
  return tenureType === "mailo_kabaka" || tenureType === "leasehold_kabaka" || tenureType === "kibanja_kabaka";
}

export function canSellOutright(tenureType: TenureType): boolean {
  return tenureType !== "mailo_kabaka" && tenureType !== "leasehold_kabaka" && tenureType !== "kibanja_kabaka";
}

export function requiresAutoRenewal(tenureType: TenureType): boolean {
  return tenureType === "leasehold_kabaka";
}

export function isBLBLandlord(landlordType: LandlordType): boolean {
  return landlordType === "BUGANDA_LAND_BOARD";
}

export function isTitleClean(title: TitleDeed): boolean {
  return !title.encumbrances.some(
    e => (e.type === "MORTGAGE" && !e.dischargeDocumentId) || e.type === "CAVEAT"
  );
}