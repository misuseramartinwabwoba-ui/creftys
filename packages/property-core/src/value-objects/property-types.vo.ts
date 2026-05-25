import type { TenureType, LandlordType, TitleType } from "@creftys/legal-core";

// ── Enums ──────────────────────────────────────────────────
export type PropertyType = "LAND" | "BUILDING" | "UNIT" | "LEASEHOLD_INTEREST";

export type PropertyStatus =
  | "DRAFT" | "SUBMITTED" | "UNDER_REVIEW" | "VERIFIED"
  | "ACTIVE" | "RESERVED" | "SOLD" | "ARCHIVED" | "REJECTED";

export type VerificationStatus =
  | "UNVERIFIED" | "PENDING_DOCUMENTS" | "UNDER_REVIEW"
  | "VERIFIED" | "FAILED";

export type EncumbranceType = "MORTGAGE" | "CAVEAT" | "EASEMENT" | "RESTRICTIVE_COVENANT";
export type ConstructionType = "PERMANENT" | "SEMI_PERMANENT" | "TEMPORARY";
export type ZoningIntent = "RESIDENTIAL" | "COMMERCIAL" | "MIXED" | "AGRICULTURAL";

// ── Value objects ─────────────────────────────────────────
export interface Area { value: number; unit: "acre" | "hectare" | "sqm"; }
export interface Encumbrance {
  type: EncumbranceType;
  holder: string;
  registeredDate: Date;
  dischargeDocumentId?: string;
}
export interface KibanjaDetails {
  landlordType: LandlordType;               // ← from legal-core
  landlordName: string;
  landlordConsentDocumentId?: string;
  endagaanoDocumentId: string;
  annualGroundRent?: number;
  busuuluReceiptDocumentId?: string;
}
export interface BuildingDetails {
  floors: number;
  yearBuilt?: number;
  constructionType: ConstructionType;
  unitNumber?: string;
}
