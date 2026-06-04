import { Link } from 'react-router-dom';
import { TrendingUp, MapPin, Home, Building2, ChevronRight, Sparkles } from 'lucide-react';

const TRENDING_LOCATIONS = [
  {
    name: 'Kampala',
    slug: 'kampala',
    region: 'Central',
    forSale: 1240,
    forRent: 890,
    avgPrice: '850M',
    image: 'https://images.unsplash.com/photo-1584466977773-e625c37cdd50?w=800&h=500&fit=crop',
    description: 'Capital city, commercial hub, embassies, and luxury homes',
    badge: 'Most Active',
  },
  {
    name: 'Entebbe',
    slug: 'entebbe',
    region: 'Central',
    forSale: 320,
    forRent: 180,
    avgPrice: '720M',
    image: 'https://images.unsplash.com/photo-1578645635737-6a88e706e0f1?w=800&h=500&fit=crop',
    description: 'Lake Victoria waterfront, international airport, tourism hub',
    badge: 'Waterfront',
  },
  {
    name: 'Jinja',
    slug: 'jinja',
    region: 'Eastern',
    forSale: 280,
    forRent: 150,
    avgPrice: '350M',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=800&h=500&fit=crop',
    description: 'Source of the Nile, adventure capital of East Africa',
    badge: 'Adventure',
  },
  {
    name: 'Mukono',
    slug: 'mukono',
    region: 'Central',
    forSale: 450,
    forRent: 220,
    avgPrice: '320M',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=500&fit=crop',
    description: 'University town, growing residential and commercial center',
    badge: 'University Hub',
  },
  {
    name: 'Mbarara',
    slug: 'mbarara',
    region: 'Western',
    forSale: 310,
    forRent: 140,
    avgPrice: '280M',
    image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=500&fit=crop',
    description: "Western Uganda's commercial and academic hub",
    badge: 'Fast Growing',
  },
  {
    name: 'Gulu',
    slug: 'gulu',
    region: 'Northern',
    forSale: 190,
    forRent: 95,
    avgPrice: '220M',
    image: 'https://images.unsplash.com/photo-1574362848149-11496d93a7c7?w=800&h=500&fit=crop',
    description: 'Northern Uganda\'s fastest-growing commercial center',
    badge: 'Emerging',
  },
];

export function TrendingLocations() {
  return (
    <section className="py-20 bg-gradient-to-b from-white to-slate-50/50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header - matches HeroSection badge style */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-xs font-medium text-amber-700 mb-4">
            <Sparkles className="w-3.5 h-3.5 text-amber-500" />
            <span>Discover Uganda</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Trending Locations
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Explore Uganda's most dynamic real estate markets. From the capital to emerging cities,
            find properties where opportunity meets demand.
          </p>
        </div>

        {/* Grid - matches HeroSection card styling */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TRENDING_LOCATIONS.map((loc) => (
            <Link
              key={loc.name}
              to={`/search?q=${loc.slug}`}
              className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              {/* Image Container - matches HeroSection image handling */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={loc.image}
                  alt={loc.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                
                {/* Badge - matches HeroSection badge style */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-slate-700 text-xs font-medium px-3 py-1 rounded-full shadow-md">
                  {loc.badge}
                </div>
                
                {/* Location Info Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="text-2xl font-bold tracking-tight">{loc.name}</h3>
                  <p className="text-sm text-white/80 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {loc.region}
                  </p>
                </div>
              </div>

              {/* Stats - matches HeroSection filter styling */}
              <div className="p-5">
                <div className="flex justify-between items-center mb-3">
                  <div className="flex items-center gap-3 text-sm">
                    <span className="flex items-center gap-1 text-slate-600">
                      <Home className="w-4 h-4 text-blue-500" />
                      {loc.forSale.toLocaleString()} for sale
                    </span>
                    <span className="flex items-center gap-1 text-slate-600">
                      <Building2 className="w-4 h-4 text-emerald-500" />
                      {loc.forRent.toLocaleString()} for rent
                    </span>
                  </div>
                  <span className="text-xs font-medium text-amber-600 bg-amber-50 px-2 py-1 rounded-full">
                    <TrendingUp className="w-3 h-3 inline mr-1" />
                    Trending
                  </span>
                </div>

                <p className="text-slate-500 text-sm mb-4 line-clamp-2">{loc.description}</p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-xs text-slate-400">Average Price</p>
                    <p className="text-lg font-bold text-blue-600">{loc.avgPrice} UGX</p>
                  </div>
                  <span className="text-blue-600 text-sm font-semibold group-hover:translate-x-1 transition-transform duration-200 flex items-center gap-1">
                    Explore <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTA - matches HeroSection button style */}
        <div className="text-center mt-12">
          <Link
            to="/search"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-black text-white rounded-2xl font-semibold text-sm transition-all duration-200 shadow-lg shadow-slate-900/25 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-0.5 active:translate-y-0"
          >
            Explore All Locations
            <TrendingUp className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default TrendingLocations;
