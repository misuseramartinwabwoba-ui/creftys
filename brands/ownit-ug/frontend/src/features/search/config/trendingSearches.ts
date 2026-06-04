export const TRENDING_SEARCHES = [
  { label: 'Houses under 100M', to: '/search?type=HOUSE&intent=FOR_SALE&maxPrice=100000000' },
  { label: 'Land with Mailo title', to: '/search?type=LAND&tenure=MAILO' },
  { label: 'Rentals in Kampala', to: '/search?intent=FOR_RENT&district=Kampala' },
  { label: 'Farmland Mukono', to: '/search?type=FARM_LAND&district=Mukono' },
] as const;
