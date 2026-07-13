import { useNavigate } from 'react-router-dom';
import { Shield } from 'lucide-react';
export function MobileRecommendationCard() {
  const navigate = useNavigate();
  return (
    <div className="mx-4 my-8 bg-slate-50 rounded-2xl p-5 shadow-sm flex flex-col items-center text-center">
      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-3"><Shield className="w-8 h-8 text-green-600" /></div>
      <h2 className="text-xl font-bold text-slate-900">Get personalized property recommendations</h2>
      <p className="text-slate-500 text-sm mt-1">Save searches, track listings and receive verified opportunities.</p>
      <button onClick={() => navigate('/signup')} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-full text-sm font-medium">Sign In</button>
    </div>
  );
}
