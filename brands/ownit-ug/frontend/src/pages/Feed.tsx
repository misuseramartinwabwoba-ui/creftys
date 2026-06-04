import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ListingCard } from '../components/listings/ListingCard';

const fetchProperties = async () => {
  const res = await fetch('/api/properties');
  if (!res.ok) throw new Error('Failed to load');
  const data = await res.json();
  return data.properties;
};

export const Feed = () => {
  const navigate = useNavigate();
  const { data: properties, isLoading } = useQuery({
    queryKey: ['properties'],
    queryFn: fetchProperties,
    placeholderData: [],
  });

  return (
    <section className="py-16 max-w-7xl mx-auto px-6">
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Featured Listings</h2>
          <p className="text-slate-500 mt-1">Curated properties from our trusted network.</p>
        </div>
        <button
          onClick={() => navigate('/search')}
          className="text-sm font-semibold text-[#1A56DB] hover:text-blue-800 flex items-center gap-1 transition-colors"
        >
          View all <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <div className="w-8 h-8 border-2 border-[#1A56DB] border-t-transparent rounded-full animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties?.map((p: any) => (
            <ListingCard key={p.id} property={p} />
          ))}
        </div>
      )}
    </section>
  );
};
