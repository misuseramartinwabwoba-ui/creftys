import { useTopProfessionals } from '../../hooks/useTopProfessionals';
import { Star } from 'lucide-react';
import { Link } from 'react-router-dom';
export function MobileProfessionalsPreview() {
  const { data, loading } = useTopProfessionals(4);
  if (loading) return <div className="px-4 my-10 animate-pulse">Loading professionals...</div>;
  if (data.length === 0) return null;
  return (
    <div className="px-4 my-10">
      <h2 className="text-xl font-bold text-slate-900 mb-4">Verified Professionals</h2>
      <div className="grid grid-cols-2 gap-4">
        {data.map(pro => (
          <Link key={pro.id} to={`/professional/${pro.id}`} className="bg-slate-50 rounded-xl p-3 text-center hover:bg-slate-100">
            <img src={pro.avatar} alt={pro.name} className="w-16 h-16 rounded-full mx-auto mb-2 object-cover" />
            <div className="font-semibold text-sm text-slate-800">{pro.name}</div>
            <div className="text-xs text-slate-500">{pro.role}</div>
            <div className="text-xs text-green-600 mt-1 flex items-center justify-center gap-1"><Star className="w-3 h-3 fill-green-600" /> Verified</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
