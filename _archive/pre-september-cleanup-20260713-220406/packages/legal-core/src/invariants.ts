import type { TitleDeed, SaleAgreement, OccupancyInterest, DisputeRecord } from "./legal.types";

export interface InvariantViolation { rule: string; message: string; }

export function validateTitleDeed(title: TitleDeed): InvariantViolation[] {
  const v: InvariantViolation[] = [];
  if (title.tenureType === "leasehold" && !title.expiryDate)
    v.push({ rule: "LEASEHOLD_EXPIRY", message: "Leasehold must have an expiry date." });
  if (title.tenureType === "leasehold_kabaka" && !title.autoRenewal)
    v.push({ rule: "KABAKA_LEASE_AUTO_RENEWAL", message: "Kabaka lease must auto‑renew." });
  if (!title.ownerName)
    v.push({ rule: "TITLE_NO_OWNER", message: "Title deed must have an owner." });
  return v;
}

export function validateSaleAgreement(agreement: SaleAgreement): InvariantViolation[] {
  const v: InvariantViolation[] = [];
  if (!agreement.buyerName || !agreement.sellerName)
    v.push({ rule: "SALE_AGREEMENT_PARTIES", message: "Both buyer and seller must be named." });
  return v;
}

export function validateOccupancyInterest(interest: OccupancyInterest): InvariantViolation[] {
  const v: InvariantViolation[] = [];
  if (!interest.endagaanoDocumentId)
    v.push({ rule: "ENDAGAANO_REQUIRED", message: "Kibanja must have Endagaano." });
  if (!interest.landlordConsentDocumentId)
    v.push({ rule: "LANDLORD_CONSENT", message: "Landlord consent recommended." });
  return v;
}

export function validateDispute(dispute: DisputeRecord): InvariantViolation[] {
  const v: InvariantViolation[] = [];
  if (!dispute.propertyId)
    v.push({ rule: "DISPUTE_NO_PROPERTY", message: "Dispute must reference a property." });
  return v;
}