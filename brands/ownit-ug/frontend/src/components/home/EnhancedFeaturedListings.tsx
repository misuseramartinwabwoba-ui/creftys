import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';
import { SaveSearchWhatsApp } from '../common/SaveSearchWhatsApp';
import type { Property } from '../listings/ListingCard';

export const EnhancedFeaturedListings = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [filterType, setFilterType] = useState<'all' | 'sale' | 'rent' | 'lease'>('all');
  const [properties, setProperties] = useState<Property[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProperties = async () => {
      setIsLoading(true);
      try {
        const res = await fetch('/api/properties');
        if (res.ok) {
          const data = await res.json();
          // Map backend fields to Property interface
          const mapped: Property[] = data.map((p: any) => ({
            id: p.id,
            title: p.title,
            price: p.priceUgx,
            location: p.town || p.district,
            bedrooms: p.bedrooms,
            bathrooms: p.bathrooms,
            area: p.landArea,
            images: p.images,
            trustScore: p.trustScore,
            isVerified: p.isVerified,
            listingType: p.listingIntent === 'FOR_SALE' ? 'sale' : (p.listingIntent === 'FOR_RENT' ? 'rent' : 'lease')
          }));
          setProperties(mapped);
        } else {
          console.error('Failed to fetch properties');
        }
      } catch (error) {
        console.error('Error fetching properties:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProperties();
  }, []);

  const filteredProperties = filterType === 'all'
    ? properties
    : properties.filter(p => p.listingType === filterType);

  const propertiesPerPage = 4;
  const totalPages = Math.ceil(filteredProperties.length / propertiesPerPage);
  const displayedProperties = filteredProperties.slice(
    currentPage * propertiesPerPage,
    (currentPage + 1) * propertiesPerPage
  );

  if (isLoading) {
    return (
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-center py-20">
            <div className="w-8 h-8 border-2 border-primary-600 border-t-transparent rounded-full animate-spin" />
          </div>
        </div>
      </section>
    );
  }

  if (properties.length === 0) {
    return (
      <section className="py-16 bg-neutral-50">
        <div className="container mx-auto px-4 text-center">
          <p className="text-neutral-600">No properties found. Please check back later.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-neutral-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-6 h-6 text-primary-600" />
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Featured Properties</h2>
          </div>
          <p className="text-neutral-600 text-lg">Handpicked properties just for you</p>
          <div className="w-20 h-1 bg-secondary-600 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Filter Tabs */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {[
            { value: 'all', label: 'All Properties' },
            { value: 'sale', label: 'For Sale' },
            { value: 'rent', label: 'For Rent' },
            { value: 'lease', label: 'For Lease' }
          ].map((filter) => (
            <button
              key={filter.value}
              onClick={() => { setFilterType(filter.value as typeof filterType); setCurrentPage(0); }}
              className={`px-6 py-2 rounded-full font-semibold transition-all ${
                filterType === filter.value
                  ? 'bg-primary-600 text-white shadow-lg'
                  : 'bg-white text-neutral-700 hover:bg-neutral-100'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Pagination Controls */}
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

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayedProperties.map((property) => (
            <ListingCard key={property.id} property={property} />
          ))}
        </div>

        {/* Save Search CTA */}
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
};

export default EnhancedFeaturedListings;
