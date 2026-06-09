import { useFeaturedProperties } from '../../hooks/useFeaturedProperties';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
export function MobileFeaturedListings() {
  const { data, loading } = useFeaturedProperties(4);
  if (loading) return <div className="px-4 my-10 animate-pulse">Loading featured properties...</div>;
  if (data.length === 0) return null;
  return (
    <div className="px-4 my-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Featured Verified Listings</h2>
      <div className="grid grid-cols-2 gap-4">
        {data.map(prop => (
          <Link key={prop.id} to={`/property/${prop.id}`} className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
            <img src={prop.image} alt={prop.title} className="w-full h-32 object-cover" />
            <div className="p-2">
              <div className="font-bold text-sm text-slate-900">{prop.price}</div>
              <div className="text-xs font-medium text-slate-800 truncate">{prop.title}</div>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-1"><MapPin className="w-3 h-3" />{prop.location}</div>
              <div className="text-xs text-green-600 mt-1">✓ Verified</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
