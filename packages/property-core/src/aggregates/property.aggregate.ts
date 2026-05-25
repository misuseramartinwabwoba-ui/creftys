import type { Property } from "../entities/property.entity";
import { VALID_TENURE_TYPES, MAX_PRICE_UGX } from "../value-objects/constants.vo";

export interface ValidationResult { valid: boolean; errors: string[]; warnings: string[]; }

export function validateProperty(property: Property): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (!property.parcels || property.parcels.length === 0) {
    errors.push("I1: Property must have at least one Parcel");
    return { valid: false, errors, warnings };
  }
  property.parcels.forEach((p, i) => {
    if (!p.geometry || p.geometry.length < 3) errors.push(`I2: Parcel[${i}] must have valid geometry`);
    if (!p.areaSqm || p.areaSqm <= 0) errors.push(`I3: Parcel[${i}] area must be >0`);
    if (!p.locationId) errors.push(`I4: Parcel[${i}] missing location`);
  });
  if (property.tenureType && !VALID_TENURE_TYPES.includes(property.tenureType)) errors.push(`I6: Invalid tenure ${property.tenureType}`);
  if (property.tenureType && (property.tenureType === "kibanja" || property.tenureType === "kibanja_kabaka") && property.titles.length > 0) errors.push("I7: kibanja cannot hold titles");
  if (property.tenureType && property.tenureType.includes("kibanja") && !property.kibanjaDetails?.endagaanoDocumentId) errors.push("I8: kibanja requires Endagaano");
  if (property.tenureType && property.tenureType.includes("kibanja") && property.status === "ACTIVE" && !property.kibanjaDetails?.landlordConsentDocumentId) warnings.push("I9: kibanja sale needs landlord consent");
  if (property.tenureType === "kibanja_kabaka" && property.kibanjaDetails?.landlordType !== "BUGANDA_LAND_BOARD") errors.push("I10: kibanja_kabaka landlord must be BLB");
  if (property.tenureType === "land_sale_agreement" && !property.saleAgreementDocumentId) errors.push("I11: land_sale_agreement needs saleAgreementDocumentId");
  if (property.tenureType === "land_sale_agreement" && property.titles.length > 0) errors.push("I12: land_sale_agreement cannot have titles");
  if (property.tenureType === "mailo_kabaka" && property.status === "SOLD") errors.push("I13: mailo_kabaka cannot be sold");
  if (property.tenureType === "leasehold_kabaka" && !property.titles.some(t => t.autoRenewal)) errors.push("I14: leasehold_kabaka must auto-renew");
  if (property.isFamilyLand && !property.spousalConsentDocumentId) errors.push("I15: Family land needs spousal consent");
  if (property.sellerIsDeceased && !property.lettersOfAdministrationDocumentId) errors.push("I16: Inherited property needs Letters of Administration");
  if (property.titles.some(t => t.encumbrances?.some(e => e.type === "MORTGAGE" && !e.dischargeDocumentId)) && !property.mortgageDischargeDocumentId) errors.push("I17: mortgage needs discharge");
  if (property.titles.some(t => t.encumbrances?.some(e => e.type === "CAVEAT"))) warnings.push("I18: active caveat");
  if (property.zoningIntent === "COMMERCIAL" && !property.zoningComplianceDocumentId) warnings.push("I19: commercial zoning compliance");
  if (property.type === "UNIT" && !property.titles.some(t => t.type === "CONDOMINIUM")) errors.push("I20: UNIT needs condominium title");
  if (property.verification === "VERIFIED" && !property.parcels.some(p => p.geometry.length >= 3 && p.locationId)) errors.push("I23: VERIFIED needs valid parcel");
  if (property.verification === "VERIFIED" && property.tenureType?.includes("kibanja") && (!property.kibanjaDetails?.endagaanoDocumentId || !property.kibanjaDetails?.landlordConsentDocumentId)) errors.push("I25: VERIFIED kibanja needs docs");
  if (property.status === "ACTIVE" && property.verification !== "VERIFIED") errors.push("I26: ACTIVE requires VERIFIED");
  if (property.priceUgx <= 0) errors.push("Price must be >0");
  if (property.priceUgx > MAX_PRICE_UGX) errors.push(`Price exceeds ${MAX_PRICE_UGX}`);

  return { valid: errors.length === 0, errors, warnings };
}
