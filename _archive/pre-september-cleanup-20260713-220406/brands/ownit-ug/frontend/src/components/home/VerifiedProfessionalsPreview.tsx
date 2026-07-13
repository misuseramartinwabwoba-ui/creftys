import { useEffect, useState } from 'react';
import { Users, Star, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
export function VerifiedProfessionalsPreview() {
  const [professionals, setProfessionals] = useState([]);
  useEffect(() => {
    fetch('/api/professionals/top?limit=4').then(r => r.json()).then(data => setProfessionals(data)).catch(()=>{});
  }, []);
  if (professionals.length === 0) return null;
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4"><h2 className="text-3xl font-bold text-center text-slate-900 mb-4">Top Verified Professionals</h2><p className="text-center text-slate-600 mb-10">Agents, brokers, valuers, and lawyers you can trust.</p>
      <div className="grid md:grid-cols-2 gap-6">{professionals.map(p => <div key={p.id} className="bg-slate-50 p-5 rounded-2xl flex items-center gap-4"><div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl font-bold">{p.name.charAt(0)}</div><div><h3 className="font-bold">{p.name}</h3><p className="text-sm text-slate-500">{p.role} • {p.district}</p><div className="flex items-center gap-1 text-xs"><Star className="w-3 h-3 fill-amber-400 text-amber-400"/><span>{p.rating} ({p.reviewCount} reviews)</span></div></div><Link to={`/professional/${p.id}`} className="ml-auto text-blue-600 text-sm">View →</Link></div>)}</div>
      <div className="text-center mt-8"><Link to="/professionals" className="text-blue-600 font-medium">All verified professionals →</Link></div></div>
    </section>
  );
}
