import { useNavigate } from 'react-router-dom';
import { Home, Search, Heart, MessageCircle, User } from 'lucide-react';
import { SITE_CONTACTS } from '../../config/site';
export function MobileBottomNav() {
  const navigate = useNavigate();
  const whatsapp = (SITE_CONTACTS?.whatsapp || '+256700123456').replace(/\D/g,'');
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 py-2 px-4 flex justify-around items-center z-50 pb-safe">
      <button onClick={() => navigate('/')} className="flex flex-col items-center gap-0.5 text-green-600"><Home className="w-5 h-5"/><span className="text-[10px]">Home</span></button>
      <button onClick={() => navigate('/search')} className="flex flex-col items-center gap-0.5 text-slate-500"><Search className="w-5 h-5"/><span className="text-[10px]">Search</span></button>
      <button onClick={() => navigate('/saved')} className="flex flex-col items-center gap-0.5 text-slate-500"><Heart className="w-5 h-5"/><span className="text-[10px]">Saved</span></button>
      <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 text-green-600"><MessageCircle className="w-5 h-5"/><span className="text-[10px]">WhatsApp</span></a>
      <button onClick={() => navigate('/profile')} className="flex flex-col items-center gap-0.5 text-slate-500"><User className="w-5 h-5"/><span className="text-[10px]">Account</span></button>
    </div>
  );
}
