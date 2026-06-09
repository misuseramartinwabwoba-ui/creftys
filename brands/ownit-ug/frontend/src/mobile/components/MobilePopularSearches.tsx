import { usePopularSearches } from '../../hooks/usePopularSearches';
import { TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function MobilePopularSearches() {
  const { data, loading } = usePopularSearches(6);
  const navigate = useNavigate();
  if (loading) return <div className="px-4 my-8 animate-pulse">Loading popular searches...</div>;
  if (data.length === 0) return null;
  return (
    <div className="px-4 my-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Popular Searches</h2>
      <div className="grid grid-cols-2 gap-3">
        {data.map(item => (
          <button
            key={item.label}
            onClick={() => navigate(`/search?q=${encodeURIComponent(item.query)}`)}
            className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-left flex items-center justify-between"
          >
            <span className="font-medium text-slate-800">{item.label}</span>
            {item.count && <span className="text-xs text-slate-400">{item.count}+</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
