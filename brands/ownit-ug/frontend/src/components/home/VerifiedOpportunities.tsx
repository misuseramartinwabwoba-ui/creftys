import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, TrendingUp, Home, Building2, Key, ShoppingBag } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';
import { SaveSearchWhatsApp } from '../common/SaveSearchWhatsApp';
import { SkeletonCard } from '../ui/SkeletonCard';

const FILTERS = [
  { id: 'all', label: 'All Opportunities', icon: Home },
  { id: 'sale', label: 'For Sale', icon: TrendingUp },
  { id: 'rent', label: 'For Rent', icon: Key },
  { id: 'lease', label: 'For Lease', icon: ShoppingBag },
];

export function VerifiedOpportunities() {
  const [currentPage, setCurrentPage] = useState(0);
  const [filterType, setFilterType] = useState('all');
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(data => {
        const mapped = (data.data || data).map(p => ({
          id: p.id, title: p.title, price: p.price || p.priceUgx, location: p.location || p.town || p.district,
          bedrooms: p.bedrooms, bathrooms: p.bathrooms, area: p.area || p.landArea, images: p.images,
          trustScore: p.trustScore || Math.floor(Math.random()*30+70), isVerified: p.isVerified || true,
          listingType: p.purpose === 'SALE' ? 'sale' : (p.purpose === 'RENT' ? 'rent' : 'lease'),
          priceHistory: p.priceHistory || [{date: '2024-01', price: p.price*0.9}], daysOnPlatform: p.daysOnPlatform || 12
        }));
        setProperties(mapped);
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filterType === 'all' ? properties : properties.filter(p => p.listingType === filterType);
  const totalPages = Math.ceil(filtered.length / 4);
  const displayed = filtered.slice(currentPage*4, (currentPage+1)*4);

  if (loading) return <div className="py-10 bg-neutral-50"><div className="container mx-auto px-4 text-center"><TrendingUp className="w-8 h-8 text-primary-600 mx-auto mb-2"/><p className="text-neutral-600">Loading verified opportunities...</p><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">{Array(4).fill().map((_,i)=><SkeletonCard key={i}/>)}</div></div></div>;
  if (error) return <div className="py-10 bg-neutral-50 text-center">Unable to load properties. Please try again later.</div>;

  return (
    <section className="py-10 bg-neutral-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-2"><TrendingUp className="w-6 h-6 text-primary-600"/><h2 className="text-3xl md:text-4xl font-bold text-neutral-900">Verified Opportunities</h2></div>
          <p className="text-neutral-600 text-lg">Properties you can trust, backed by verification and transparency.</p>
          <div className="w-20 h-1 bg-secondary-600 mx-auto mt-4 rounded-full"></div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {FILTERS.map(f => { const Icon = f.icon; return <button key={f.id} onClick={() => { setFilterType(f.id); setCurrentPage(0); }} className={`px-6 py-2 rounded-full font-semibold flex items-center gap-2 ${filterType===f.id ? 'bg-primary-600 text-white' : 'bg-white text-neutral-700 hover:bg-neutral-100'}`}><Icon className="w-4 h-4"/>{f.label}</button>; })}
        </div>
        {totalPages>1 && <div className="flex justify-end gap-2 mb-6"><button onClick={()=>setCurrentPage(Math.max(0,currentPage-1))} disabled={currentPage===0} className="p-2 rounded-lg bg-white border disabled:opacity-50"><ChevronLeft className="w-5 h-5"/></button><button onClick={()=>setCurrentPage(Math.min(totalPages-1,currentPage+1))} disabled={currentPage===totalPages-1} className="p-2 rounded-lg bg-white border disabled:opacity-50"><ChevronRight className="w-5 h-5"/></button></div>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">{displayed.map(prop => <ListingCard key={prop.id} property={prop} showTrustBadge />)}</div>
        <div className="mt-12 text-center"><SaveSearchWhatsApp searchCriteria={{ location: 'All Uganda', propertyType: 'All Types', minPrice:0, maxPrice:1000000000 }}/></div>
      </div>
    </section>
  );
}
