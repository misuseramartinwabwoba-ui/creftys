export interface Property {
  id: string;
  title: string;
  type: 'HOUSE' | 'APARTMENT' | 'LAND' | 'COMMERCIAL' | 'FARM_LAND';
  priceUgx: number;
  currency: string;
  location: string;
  district: string;
  
  // Payment options
  acceptsInstallments: boolean;     // Owner allows installment payments
  minDownPaymentPercent: number;    // Owner's minimum down payment (50-70% typical)
  maxInstallmentMonths: number;     // Owner's max term (1-6 months typical)
  mortgageAvailable: boolean;       // Bank mortgage option (<1% of buyers)
  
  // Owner info
  ownerId: string;
  ownerName: string;
  ownerPhone: string;
  ownerWhatsapp: string;
  
  // Verification
  verified: boolean;
  titleStatus: 'CLEAN' | 'PENDING' | 'DISPUTED';
  tenureType: 'MAILO' | 'FREEHOLD' | 'LEASEHOLD' | 'KIBANJA';
  
  // Optional
  images?: string[];
  bedrooms?: number;
  bathrooms?: number;
  landSize?: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
}
