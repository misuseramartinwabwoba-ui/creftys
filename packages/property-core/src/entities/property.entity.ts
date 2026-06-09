import type { TenureType, LandlordType, TitleType } from "@creftys/legal-core";
import type { PropertyType, PropertyStatus, VerificationStatus, KibanjaDetails, BuildingDetails, ZoningIntent } from "../value-objects/property-types.vo";
import type { Parcel } from "./parcel.entity";
import type { Title } from "./title.entity";

export interface Property {
  id: string;
  type: PropertyType;
  tenureType: TenureType;
  parcels: Parcel[];
  titles: Title[];
  status: PropertyStatus;
  verification: VerificationStatus;
  priceUgx: number;
  currency: "UGX" | "USD";
  countryCode: "UG";
  buildingDetails?: BuildingDetails;
  kibanjaDetails?: KibanjaDetails;
  saleAgreementDocumentId?: string;
  listingAgentId: string;
  sellingAgentId?: string;
  diasporaEligible: boolean;
  fractionalAvailable: boolean;
  isFamilyLand?: boolean;
  spousalConsentDocumentId?: string;
  sellerIsDeceased?: boolean;
  lettersOfAdministrationDocumentId?: string;
  mortgageDischargeDocumentId?: string;
  zoningIntent?: ZoningIntent;
  zoningComplianceDocumentId?: string;
  // Future‑proof area fields (optional)
  landAreaSqm?: number;
  buildingAreaSqm?: number;
  createdAt: Date;
  updatedAt: Date;
}
