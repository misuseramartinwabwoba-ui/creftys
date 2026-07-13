export const PROPERTY_TYPES = [
  { value: '', label: 'All Types' },
  { value: 'HOUSE', label: 'House' },
  { value: 'APARTMENT', label: 'Apartment' },
  { value: 'LAND', label: 'Land' },
  { value: 'COMMERCIAL', label: 'Commercial' },
  { value: 'FARM_LAND', label: 'Farmland' },
] as const;

export const INTENTS = [
  { value: '', label: 'Buy or Rent' },
  { value: 'FOR_SALE', label: 'For Sale' },
  { value: 'FOR_RENT', label: 'For Rent' },
] as const;
