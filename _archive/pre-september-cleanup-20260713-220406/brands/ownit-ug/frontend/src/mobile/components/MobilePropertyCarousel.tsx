import { useFeaturedProperties } from '../../hooks/useFeaturedProperties';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function MobilePropertyCarousel() {
  const { data, loading } = useFeaturedProperties();
  const navigate = useNavigate();
  if (loading || data.length === 0) return null;
  return (
    <div className="my-8">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-xl font-bold text-slate-900">Featured Verified Listings</h2>
        <button onClick={() => navigate('/search')} className="text-green-600 text-sm">See all</button>
      </div>
      <div className="overflow-x-auto no-scrollbar px-4">
        <div className="flex gap-4">
          {data.map(prop => (
            <div key={prop.id} className="w-[280px] flex-shrink-0 bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
              <img src={prop.image} alt="" className="w-full h-40 object-cover" />
              <div className="p-3">
                <div className="font-bold text-slate-900">{prop.price}</div>
                <div className="text-sm font-medium text-slate-800 mt-1">{prop.title}</div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mt-1"><MapPin className="w-3 h-3" />{prop.location}</div>
                <div className="text-xs text-green-600 mt-2">✓ Verified</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
