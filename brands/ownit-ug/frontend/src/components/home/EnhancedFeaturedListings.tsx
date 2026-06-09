import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, Home, Building2, Key, ShoppingBag } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';
import { SaveSearchWhatsApp } from '../common/SaveSearchWhatsApp';
import { SkeletonCard } from '../ui/SkeletonCard';

const FILTERS = [
  { id: 'all', label: 'All Properties', icon: Home },
  { id: 'sale', label: 'For Sale', icon: TrendingUp },
  { id: 'rent', label: 'For Rent', icon: Key },
  { id: 'lease', label: 'For Lease', icon: ShoppingBag },
];

export function EnhancedFeaturedListings() {
  const [currentPage, setCurrentPage] = useState(0);
  const [filterType, setFilterType] = useState('all');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch('/api/properties')
      .then(res => {
        if (!res.ok) throw new Error('Network response was not ok');
        return res.json();
      })
      .then(data => {
        const mapped = (data.data || data).map(p => ({
          id: p.id,
          title: p.title,
          price: p.price || p.priceUgx,
          location: p.location || p.town || p.district,
          bedrooms: p.bedrooms,
          bathrooms: p.bathrooms,
          area: p.area || p.landArea,
          images: p.images,
          trustScore: p.trustScore,
          isVerified: p.isVerified,
          listingType: p.purpose === 'SALE' ? 'sale' : (p.purpose === 'RENT' ? 'rent' : 'lease')
        }));
        setProperties(mapped);
      })
      .catch(() => {
        setError(true);
        // fallback to mock data if desired – but better show error message
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredProperties = filterType === 'all' ? properties : properties.filter(p => p.listingType === filterType);
  const totalPages = Math.ceil(filteredProperties.length / 4);
  const displayedProperties = filteredProperties.slice(currentPage * 4, (currentPage + 1) * 4);

  if (loading) {
    return (
      <section className="py-10 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-primary-600" />
              <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Featured Properties</h2>
            </div>
            <p className="text-neutral-600 text-lg">Loading handpicked properties...</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
          </div>
        </div>
      </section>
    );
  }

  if (error || properties.length === 0) {
    return (
      <section className="py-10 bg-neutral-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-neutral-900">Featured Properties</h2>
          <p className="text-neutral-600 mt-2">Unable to load properties. Please try again later.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-10 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Featured Properties</h2>
          </div>
          <p className="text-neutral-600 text-lg">Handpicked properties just for you</p>
          <div className="w-20 h-1 bg-secondary-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter tabs with icons */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {FILTERS.map(filter => {
            const Icon = filter.icon;
            return (
              <button
                key={filter.id}
                onClick={() => { setFilterType(filter.id); setCurrentPage(0); }}
                className={`px-6 py-2 rounded-full font-semibold transition-all flex items-center gap-2 ${
                  filterType === filter.id
                    ? 'bg-primary-600 text-white shadow-lg'
                    : 'bg-white text-neutral-700 hover:bg-neutral-100'
                }`}
              >
                <Icon className="w-4 h-4" />
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Pagination controls */}
        {totalPages > 1 && (
          <div className="flex justify-end gap-2 mb-6">
            <button
              onClick={() => setCurrentPage(Math.max(0, currentPage - 1))}
              disabled={currentPage === 0}
              className="p-2 rounded-lg bg-white border border-neutral-200 disabled:opacity-50 hover:bg-neutral-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => setCurrentPage(Math.min(totalPages - 1, currentPage + 1))}
              disabled={currentPage === totalPages - 1}
              className="p-2 rounded-lg bg-white border border-neutral-200 disabled:opacity-50 hover:bg-neutral-50"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Property grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProperties.map(property => (
            <ListingCard key={property.id} property={property} />
          ))}
        </div>

        {/* WhatsApp Save Search CTA */}
        <div className="mt-12 text-center">
          <SaveSearchWhatsApp searchCriteria={{
            location: 'All Uganda',
            propertyType: 'All Types',
            minPrice: 0,
            maxPrice: 1000000000
          }} />
        </div>
      </div>
    </section>
  );
}

export default EnhancedFeaturedListings;
