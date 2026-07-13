export const mockProperties = [
  {
    id: '1',
    title: 'Modern 4-Bedroom House in Kololo',
    price: 1200000000,
    currency: 'UGX',
    location: 'Kololo, Kampala',
    bedrooms: 4,
    bathrooms: 3,
    area: 450,
    images: ['https://placehold.co/600x400?text=Kololo+House'],
    type: 'HOUSE',
    purpose: 'SALE',
    isHotDeal: true,
  },
  {
    id: '2',
    title: 'Spacious 2-Bedroom Apartment for Rent',
    price: 1200000,
    currency: 'UGX',
    location: 'Najjera, Wakiso',
    bedrooms: 2,
    bathrooms: 2,
    area: 120,
    images: ['https://placehold.co/600x400?text=Najjera+Apartment'],
    type: 'APARTMENT',
    purpose: 'RENT',
    isHotDeal: false,
  },
  {
    id: '3',
    title: '12 Decimals Private Mailo Land in Kira',
    price: 65000000,
    currency: 'UGX',
    location: 'Kira, Wakiso',
    bedrooms: 0,
    bathrooms: 0,
    area: 12,
    images: ['https://placehold.co/600x400?text=Land+Kira'],
    type: 'LAND',
    purpose: 'SALE',
    isHotDeal: true,
  },
];

export const mockAgents = [
  { id: '1', name: 'John Mukasa', verified: true, operatingZones: ['Kololo', 'Naguru'], listingCount: 24, rating: 4.8, phone: '+256700111222', agency: 'Knight Frank' },
  { id: '2', name: 'Sarah Namutebi', verified: true, operatingZones: ['Najjera', 'Kira'], listingCount: 12, rating: 4.5, phone: '+256700333444', agency: null },
];

export const mockAgencies = [
  { id: '1', name: 'Knight Frank Uganda', verified: true, officeAddress: 'Kampala', listingCount: 342, phone: '+256700123456' },
  { id: '2', name: 'RE/MAX Uganda', verified: true, officeAddress: 'Kololo', listingCount: 215, phone: '+256700654321' },
];
