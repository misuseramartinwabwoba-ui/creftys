import { useRecentlyVerified } from '../../hooks/useRecentlyVerified';
import { MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
export function MobileRecentlyVerified() {
  const { data, loading } = useRecentlyVerified();
  if (loading || data.length === 0) return null;
  return (
    <div className="mx-4 my-6">
      <h2 className="text-lg font-bold text-slate-900 mb-3">✓ Recently Verified This Week</h2>
      <div className="overflow-x-auto no-scrollbar">
        <div className="flex gap-3">
          {data.map(item => (
            <Link key={item.id} to={`/property/${item.id}`} className="flex-shrink-0 w-64 bg-white border rounded-xl p-3 flex items-center gap-3">
              <img src={item.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
              <div>
                <div className="font-semibold text-sm">{item.title}</div>
                <div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="w-3 h-3" />{item.location}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
