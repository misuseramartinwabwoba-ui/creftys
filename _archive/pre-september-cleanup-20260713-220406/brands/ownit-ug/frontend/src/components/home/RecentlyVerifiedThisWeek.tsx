import { useEffect, useState } from 'react';
import { CheckCircle, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SkeletonCard } from '../ui/SkeletonCard';

export function RecentlyVerifiedThisWeek() {
  const [verified, setVerified] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch('/api/properties/recently-verified?limit=4')
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(data => setVerified(data))
      .catch(() => setVerified([]))
      .finally(() => setLoading(false));
  }, []);
  if (loading) return <div className="max-w-7xl mx-auto px-4 py-10"><h2 className="text-xl font-bold mb-4">Recently Verified</h2><div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">{Array(4).fill().map((_,i)=><SkeletonCard key={i}/>)}</div></div>;
  if (verified.length === 0) return null;
  return (
    <section className="py-10 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2"><CheckCircle className="w-5 h-5 text-green-600" /> Recently Verified This Week</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {verified.map(p => (
            <Link key={p.id} to={`/property/${p.id}`} className="bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition">
              <div className="flex items-start gap-3">
                <img src={p.images?.[0] || 'https://placehold.co/80'} alt="" className="w-16 h-16 rounded-lg object-cover" />
                <div>
                  <div className="font-semibold text-slate-800">{p.title}</div>
                  <div className="flex items-center gap-1 text-xs text-slate-500"><MapPin className="w-3 h-3" />{p.location}</div>
                  <div className="text-xs text-green-600 mt-1">✓ Verified {p.verified_at ? new Date(p.verified_at).toLocaleDateString() : 'recently'}</div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
