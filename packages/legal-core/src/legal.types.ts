import type { UUID } from "@creftys/shared-types";

export type TenureType =
  | "mailo"
  | "mailo_kabaka"
  | "freehold"
  | "leasehold"
  | "leasehold_kabaka"
  | "kibanja"
  | "kibanja_kabaka"
  | "customary"
  | "land_sale_agreement";

export type LandlordType = "PRIVATE_MAILO_OWNER" | "BUGANDA_LAND_BOARD" | "OTHER";
export type TitleType = "MAILO" | "FREEHOLD" | "LEASEHOLD" | "CONDOMINIUM";
export type EncumbranceType = "MORTGAGE" | "CAVEAT" | "EASEMENT" | "RESTRICTIVE_COVENANT";
export type OccupantType = "LAWFUL" | "BONA_FIDE" | "TENANT_AT_WILL";

export interface TitleDeed {
  id: UUID; tenureType: TenureType; ownerName: string; registrationDate: Date;
  volume: string; folio: string; isVerified: boolean; encumbrances: Encumbrance[];
  expiryDate?: Date; autoRenewal?: boolean;
}

export interface Encumbrance {
  type: EncumbranceType; holder: string; registeredDate: Date; dischargeDocumentId?: UUID;
}

export interface OccupancyInterest {
  id: UUID; propertyId: UUID; occupantName: string; occupantType: OccupantType;
  landlordName: string; landlordType: LandlordType; endagaanoDocumentId: UUID;
  landlordConsentDocumentId?: UUID; annualGroundRent?: number;
  busuuluReceiptDocumentId?: UUID; startDate: Date;
}

export interface OwnershipRecord {
  id: UUID; propertyId: UUID; currentOwner: string; previousOwners: string[];
  chainOfTitle: UUID[]; hasDisputes: boolean; disputeCount: number;
}

export interface DisputeRecord {
  id: UUID; propertyId: UUID;
  type: "OWNERSHIP" | "BOUNDARY" | "TENANCY" | "SUCCESSION" | "FRAUD" | "OTHER";
  status: "OPEN" | "UNDER_MEDIATION" | "COURT_REFERRED" | "RESOLVED" | "DORMANT";
  filedBy: string; filedDate: Date; description: string;
  resolvedDate?: Date; resolution?: string;
}

export interface SaleAgreement {
  id: UUID; propertyId: UUID; buyerName: string; sellerName: string;
  date: Date; isRegistered: boolean; registrationNumber?: string;
}