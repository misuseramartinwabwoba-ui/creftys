import { useNavigate } from 'react-router-dom';
export function MobileDiasporaCard() {
  const navigate = useNavigate();
  return (
    <div className="mx-4 my-10 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-5 shadow-sm">
      <h2 className="text-lg font-bold text-slate-900">Buying Property From Abroad?</h2>
      <p className="text-slate-600 text-sm mt-1">Remote verification, video inspections and legal assistance.</p>
      <button onClick={() => navigate('/diaspora')} className="mt-3 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-medium w-full hover:bg-green-700">Explore Services</button>
    </div>
  );
}
