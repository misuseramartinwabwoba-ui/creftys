import type { PropertyValidationData } from '@creftys/shared-validation';
import type { Property } from '../entities/property.entity';

export function toPropertyValidationData(property: Property): PropertyValidationData {
  return {
    id: property.id,
    tenureType: property.tenureType,
    status: property.status,
    verification: property.verification,
    type: property.type,
    parcels: property.parcels.map(p => ({
      // Convert Coordinate[] to number[][] using lat/lng
      geometry: p.geometry
        ? p.geometry.map(coord => [coord.lat, coord.lng] as [number, number])
        : null,
      areaSqm: p.areaSqm,
      locationId: p.locationId,
      district: (p as any).district,
      plotNumber: (p as any).plotNumber,
    })),
    titles: property.titles.map(t => ({
      type: (t as any).type,
      autoRenewal: (t as any).autoRenewal,
      encumbrances: (t as any).encumbrances?.map((e: any) => ({
        type: e.type,
        dischargeDocumentId: e.dischargeDocumentId,
      })),
    })),
    kibanjaDetails: property.kibanjaDetails ? {
      landlordType: property.kibanjaDetails.landlordType,
      endagaanoDocumentId: property.kibanjaDetails.endagaanoDocumentId,
      landlordConsentDocumentId: property.kibanjaDetails.landlordConsentDocumentId,
    } : undefined,
    priceUgx: property.priceUgx,
    isFamilyLand: property.isFamilyLand,
    spousalConsentDocumentId: property.spousalConsentDocumentId,
    sellerIsDeceased: property.sellerIsDeceased,
    lettersOfAdministrationDocumentId: property.lettersOfAdministrationDocumentId,
    mortgageDischargeDocumentId: property.mortgageDischargeDocumentId,
    zoningIntent: property.zoningIntent,
    zoningComplianceDocumentId: property.zoningComplianceDocumentId,
    saleAgreementDocumentId: property.saleAgreementDocumentId,
    listingAgentId: property.listingAgentId,
  };
}
