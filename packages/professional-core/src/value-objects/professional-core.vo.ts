export type ProfessionalCategory = "PROPERTY_DEVELOPER" | "PROPERTY_MANAGER" | "RENTAL_SPECIALIST" | "VALUER" | "LAWYER" | "MORTGAGE_OFFICER" | "CIVIL_ENGINEER" | "STRUCTURAL_ENGINEER" | "QUANTITY_SURVEYOR" | "CONTRACTOR" | "BUILDING_MATERIAL_SUPPLIER" | "ARCHITECT" | "LAND_SURVEYOR" | "ENVIRONMENTAL_ASSESSOR" | "PROPERTY_TAX_CONSULTANT";
export type VerificationLevel = "UNVERIFIED" | "DOCUMENTS_SUBMITTED" | "VERIFIED" | "PREMIUM";
export interface ProfessionalCapabilities { category: ProfessionalCategory; specialisations: string[]; yearsOfExperience: number; licenses: string[]; insuranceProvided: boolean; }
export interface ServiceRegion { districts: string[]; radiusKm?: number; }
export interface Review { rating: number; comment?: string; reviewerId: string; createdAt: Date; }