/**
 * Flattened DTO containing every field needed by the LIOS validation rules.
 * This is the only shape that may cross into the validation engine.
 */
export interface PropertyValidationData {
  id: string;
  tenureType?: string;
  status?: string;
  verification?: string;
  type?: string;
  parcels: Array<{
    geometry?: number[][] | null;
    areaSqm?: number;
    locationId?: string;
    district?: string;
    plotNumber?: string;
  }>;
  titles: Array<{
    type?: string;
    autoRenewal?: boolean;
    encumbrances?: Array<{
      type?: string;
      dischargeDocumentId?: string;
    }>;
  }>;
  kibanjaDetails?: {
    landlordType?: string;
    endagaanoDocumentId?: string;
    landlordConsentDocumentId?: string;
  };
  priceUgx: number;
  isFamilyLand?: boolean;
  spousalConsentDocumentId?: string;
  sellerIsDeceased?: boolean;
  lettersOfAdministrationDocumentId?: string;
  mortgageDischargeDocumentId?: string;
  zoningIntent?: string;
  zoningComplianceDocumentId?: string;
  saleAgreementDocumentId?: string;
  listingAgentId?: string;
}
