import { useEffect, useState } from 'react';
import { ListingCard } from '../listings/ListingCard';
import { SkeletonCard } from '../ui/SkeletonCard';
export function RecentlyViewed() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const stored = localStorage.getItem('recentlyViewed');
    if (stored) {
      const ids = JSON.parse(stored).slice(0, 6);
      if (ids.length) {
        fetch(`/api/properties/batch?ids=${ids.join(',')}`)
          .then(r => r.ok ? r.json() : Promise.reject())
          .then(data => { setProperties(data); setLoading(false); })
          .catch(() => setLoading(false));
      } else setLoading(false);
    } else setLoading(false);
  }, []);
  if (loading) return <div className="max-w-7xl mx-auto px-4 py-10"><h2 className="text-xl font-bold mb-4">Recently Viewed</h2><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{Array(3).fill().map((_,i)=><SkeletonCard key={i}/>)}</div></div>;
  if (properties.length === 0) return null;
  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">🕘 Recently Viewed</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{properties.map(p => <ListingCard key={p.id} property={p} />)}</div>
    </section>
  );
}
