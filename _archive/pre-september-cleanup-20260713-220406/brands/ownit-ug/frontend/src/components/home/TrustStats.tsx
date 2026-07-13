import { useEffect, useState } from 'react';
export function TrustStats() {
  const [stats, setStats] = useState({ propertyCount: 0, verifiedCount: 0, districtCount: 0, professionalCount: 0, satisfaction: 96 });
  useEffect(() => {
    fetch('/api/stats').then(r => r.json()).then(setStats).catch(()=>{});
  }, []);
  return (
    <section className="py-12 bg-white border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center">
          <div><div className="text-3xl font-bold text-green-600">{stats.propertyCount.toLocaleString()}+</div><div className="text-sm text-slate-500">Properties Reviewed</div></div>
          <div><div className="text-3xl font-bold text-green-600">{stats.verifiedCount.toLocaleString()}+</div><div className="text-sm text-slate-500">Verified Listings</div></div>
          <div><div className="text-3xl font-bold text-green-600">{stats.professionalCount.toLocaleString()}+</div><div className="text-sm text-slate-500">Verified Professionals</div></div>
          <div><div className="text-3xl font-bold text-green-600">{stats.satisfaction}%</div><div className="text-sm text-slate-500">Buyer Satisfaction</div></div>
          <div><div className="text-3xl font-bold text-green-600">{stats.districtCount}+</div><div className="text-sm text-slate-500">Districts Covered</div></div>
        </div>
      </div>
    </section>
  );
}
