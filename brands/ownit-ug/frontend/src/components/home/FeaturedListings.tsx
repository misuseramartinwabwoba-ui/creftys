import { Link } from 'react-router-dom';
import { Sparkles, TrendingUp } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';

// Featured properties - curated from network
const FEATURED_PROPERTIES = [
  {
    id: '1',
    title: 'Kololo Executive Apartment',
    price: 850000000,
    location: 'Kololo, Kampala',
    bedrooms: 3,
    bathrooms: 2,
    image: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=600&h=400&fit=crop',
    badges: ['Luxury', 'Pool'],
    installment: true,
    diasporaReady: true,
    verified: true,
  },
  {
    id: '2',
    title: 'Najjera Modern Villa',
    price: 420000000,
    location: 'Najjera, Wakiso',
    bedrooms: 4,
    bathrooms: 3,
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=600&h=400&fit=crop',
    badges: ['New', 'Gated'],
    installment: true,
    verified: true,
  },
  {
    id: '3',
    title: 'Entebbe Lake View Plot',
    price: 280000000,
    location: 'Entebbe, Wakiso',
    landSize: '50x100 ft',
    image: 'https://images.unsplash.com/photo-1578645635737-6a88e706e0f1?w=600&h=400&fit=crop',
    badges: ['Prime Location', 'Title Verified'],
    diasporaReady: true,
    verified: true,
  },
  {
    id: '4',
    title: 'Ntinda Commercial Space',
    price: 1200000000,
    location: 'Ntinda, Kampala',
    landSize: '500 sqm',
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=600&h=400&fit=crop',
    badges: ['High Traffic', 'Investment'],
    verified: true,
  },
  {
    id: '5',
    title: 'Kira Smart Home',
    price: 380000000,
    location: 'Kira, Wakiso',
    bedrooms: 3,
    bathrooms: 2,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=400&fit=crop',
    badges: ['Eco-Friendly', 'Solar'],
    installment: true,
    verified: true,
  },
  {
    id: '6',
    title: 'Muyenga Heights',
    price: 650000000,
    location: 'Muyenga, Kampala',
    bedrooms: 2,
    bathrooms: 2,
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=600&h=400&fit=crop',
    badges: ['Luxury', 'Pool Access'],
    diasporaReady: true,
    verified: true,
  },
];

export function FeaturedListings() {
  return (
    <section className="py-12 bg-gradient-to-b from-white to-slate-50/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-medium text-emerald-700 mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Handpicked for You</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
            Featured Properties
          </h2>
          <p className="text-slate-500 text-sm mt-2">
            Curated listings from our trusted network
          </p>
        </div>

        {/* Property Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURED_PROPERTIES.map((property) => (
            <ListingCard key={property.id} property={property} />
          ))}
        </div>

        {/* View All */}
        <div className="text-center mt-8">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-blue-600 text-blue-600 rounded-xl font-medium text-sm hover:bg-blue-600 hover:text-white transition-all duration-200"
          >
            Browse All Properties
            <TrendingUp className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedListings;
