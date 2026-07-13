export const LAND_TENURES = [
  { value: '', label: 'Any Tenure', tip: '' },
  { value: 'MAILO', label: 'Mailo (Private)', tip: 'Owned by landlords in Buganda. Comes with a land title. Most secure. Full ownership.' },
  { value: 'FREEHOLD', label: 'Freehold', tip: 'Absolute ownership with registered title. Can be inherited or sold. Best for investment.' },
  { value: 'LEASEHOLD', label: 'Leasehold', tip: 'Land leased from owner (often Kabaka/Government) for 49–99 years. You own structures, not land. Has title.' },
  { value: 'KIBANJA', label: 'Kibanja (Customary)', tip: 'Occupancy rights on Mailo land. Protected by Busulu law. Can sell interest but need landlord consent. No title — only agreement.' },
] as const;

export const CURRENCIES = [
  { value: 'UGX', label: 'UGX', symbol: 'Shs' },
  { value: 'USD', label: 'USD', symbol: '$' },
  { value: 'GBP', label: 'GBP', symbol: '£' },
  { value: 'EUR', label: 'EUR', symbol: '€' },
  { value: 'AED', label: 'AED', symbol: 'د.إ' },
  { value: 'SAR', label: 'SAR', symbol: '﷼' },
] as const;
