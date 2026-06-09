import { Menu } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function MobileHeader() {
  const navigate = useNavigate();
  return (
    <header className="sticky top-0 bg-white border-b border-slate-200 px-4 flex justify-between items-center h-14 z-20">
      <button className="w-11 h-11 flex items-center justify-center rounded-full hover:bg-slate-50">
        <Menu className="w-5 h-5 text-slate-700" />
      </button>
      <div className="font-bold text-lg tracking-tight text-slate-900">OwnIt UG</div>
      <button onClick={() => navigate('/login')} className="text-sm font-medium text-slate-700 hover:text-slate-900 px-3 py-2 rounded-full">
        Sign In
      </button>
    </header>
  );
}
