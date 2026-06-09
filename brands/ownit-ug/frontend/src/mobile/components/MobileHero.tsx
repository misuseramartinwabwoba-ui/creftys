import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
const FALLBACK_HERO = 'https://images.pexels.com/photos/2587054/pexels-photo-2587054.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2';
export function MobileHero() {
  const navigate = useNavigate();
  return (
    <div className="relative bg-slate-900 pt-12 pb-16 px-4" style={{ backgroundImage: `url(${FALLBACK_HERO})`, backgroundSize: 'cover', backgroundPosition: 'center 30%' }}>
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative z-10 max-w-md mx-auto text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-white leading-tight mb-4">Buy With Trust.<br />Own With Confidence.</h1>
        <button onClick={() => navigate('/search')} className="w-full bg-white rounded-full shadow-lg py-3 px-4 flex items-center justify-center gap-2 text-slate-700 font-medium">
          <Search className="w-5 h-5 text-slate-400" />
          <span>Search by district, neighborhood or property</span>
        </button>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {['Buy', 'Rent', 'Land', 'Commercial'].map(tag => (
            <span key={tag} className="bg-white/20 backdrop-blur-sm rounded-full px-4 py-1 text-sm font-medium text-white">{tag}</span>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-3 mt-4 text-xs font-medium text-white/90">
          <span className="flex items-center gap-1">✓ Verified Listings</span>
          <span className="flex items-center gap-1">✓ Title Verification</span>
          <span className="flex items-center gap-1">✓ Trust Score</span>
        </div>
      </div>
    </div>
  );
}
