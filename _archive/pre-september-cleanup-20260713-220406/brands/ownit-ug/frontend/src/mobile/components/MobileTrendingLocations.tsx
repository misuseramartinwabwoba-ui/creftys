import { useTrendingLocations } from '../../hooks/useTrendingLocations';
import { MapPin, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function MobileTrendingLocations() {
  const { data, loading } = useTrendingLocations();
  const navigate = useNavigate();
  if (loading || data.length === 0) return null;
  return (
    <div className="my-8">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-xl font-bold text-slate-900">Trending Locations</h2>
        <button onClick={() => navigate('/search')} className="text-green-600 text-sm">See all</button>
      </div>
      <div className="overflow-x-auto no-scrollbar px-4">
        <div className="flex gap-4">
          {data.map(loc => (
            <div key={loc.name} className="flex-shrink-0 w-48 bg-white border border-slate-100 rounded-xl p-3 text-center">
              <MapPin className="w-6 h-6 text-green-600 mx-auto mb-1" />
              <div className="font-bold">{loc.name}</div>
              <div className="text-xs text-slate-500">{loc.count} properties</div>
              <div className="text-xs text-green-600 mt-1"><TrendingUp className="w-3 h-3 inline" /> {loc.trend}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
