export const QUICK_SEARCHES = [
  { label: 'Kololo', to: '/search?q=kololo' },
  { label: 'Najjera', to: '/search?q=najjera' },
  { label: 'Ntinda', to: '/search?q=ntinda' },
  { label: 'Muyenga', to: '/search?q=muyenga' },
  { label: 'Kira', to: '/search?q=kira' },
  { label: 'Seguku', to: '/search?q=seguku' },
  { label: 'Gayaza', to: '/search?q=gayaza' },
  { label: 'Entebbe', to: '/search?q=entebbe' },
  { label: 'Jinja', to: '/search?q=jinja' },
  { label: 'Mbarara', to: '/search?q=mbarara' },
] as const;

export const TRENDING_SEARCHES = [
  { label: 'Apartments for rent', to: '/search?type=APARTMENT&intent=RENT' },
  { label: 'Land for sale', to: '/search?type=LAND&intent=SALE' },
  { label: 'Cheap houses', to: '/search?maxPrice=100000000' },
  { label: 'Gated community', to: '/search?amenity=gated' },
];
