import { useTopProfessionals } from '../../hooks/useTopProfessionals';
import { useNavigate } from 'react-router-dom';
export function MobileProfessionalCarousel() {
  const { data, loading } = useTopProfessionals();
  const navigate = useNavigate();
  if (loading || data.length === 0) return null;
  return (
    <div className="my-8">
      <div className="flex justify-between items-center px-4 mb-3">
        <h2 className="text-xl font-bold text-slate-900">Verified Professionals</h2>
        <button onClick={() => navigate('/professionals')} className="text-green-600 text-sm">See all</button>
      </div>
      <div className="overflow-x-auto no-scrollbar px-4">
        <div className="flex gap-4">
          {data.map(pro => (
            <div key={pro.id} className="w-[220px] flex-shrink-0 bg-white border border-slate-100 rounded-xl p-4 shadow-sm text-center">
              <img src={pro.avatar} alt={pro.name} className="w-16 h-16 rounded-full mx-auto mb-2 object-cover" />
              <div className="font-semibold text-slate-800">{pro.name}</div>
              <div className="text-xs text-slate-500">{pro.role}</div>
              <div className="text-xs text-green-600 mt-1">✓ Verified</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
