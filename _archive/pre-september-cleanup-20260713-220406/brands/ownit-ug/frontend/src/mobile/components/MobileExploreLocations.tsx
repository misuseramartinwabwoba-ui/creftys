import { useTrendingLocations } from '../../hooks/useTrendingLocations';
import { MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function MobileExploreLocations() {
  const { data, loading } = useTrendingLocations(6);
  const navigate = useNavigate();
  if (loading) return <div className="px-4 my-10 animate-pulse">Loading locations...</div>;
  if (data.length === 0) return null;
  return (
    <div className="px-4 my-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Explore Kampala</h2>
      <div className="grid grid-cols-2 gap-3">
        {data.map(loc => (
          <button key={loc.name} onClick={() => navigate(`/search?q=${loc.name}`)} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center hover:bg-slate-100">
            <MapPin className="w-5 h-5 text-green-600 mx-auto mb-1" />
            <div className="font-semibold text-slate-800">{loc.name}</div>
            <div className="text-xs text-slate-500">{loc.count} properties</div>
          </button>
        ))}
      </div>
    </div>
  );
}
