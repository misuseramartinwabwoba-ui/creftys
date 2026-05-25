import type { TenureType, LandlordType, TitleType } from "@creftys/legal-core";
import type { PropertyType, PropertyStatus, VerificationStatus, KibanjaDetails, BuildingDetails } from "../value-objects/property-types.vo";
import type { Parcel } from "./parcel.entity";
import type { Title } from "./title.entity";

export interface Property {
  id: string;
  type: PropertyType;
  tenureType: TenureType;                       // ← from legal-core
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
  zoningIntent?: "RESIDENTIAL" | "COMMERCIAL" | "MIXED" | "AGRICULTURAL";
  zoningComplianceDocumentId?: string;
  createdAt: Date;
  updatedAt: Date;
}
