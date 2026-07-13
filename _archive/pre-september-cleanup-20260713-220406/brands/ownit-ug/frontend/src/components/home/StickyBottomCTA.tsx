import { MessageCircle, Phone, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITE_CONTACTS } from '../../config/site';
export function StickyBottomCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-lg z-50 py-2 px-4 flex justify-around items-center">
      <a href={`https://wa.me/${SITE_CONTACTS.whatsapp.replace(/\\D/g,'')}`} target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-0.5 text-green-600"><MessageCircle className="w-5 h-5" /><span className="text-[10px]">WhatsApp</span></a>
      <a href={`tel:${SITE_CONTACTS.phone.replace(/\\D/g,'')}`} className="flex flex-col items-center gap-0.5 text-blue-600"><Phone className="w-5 h-5" /><span className="text-[10px]">Call</span></a>
      <Link to="/contact" className="flex flex-col items-center gap-0.5 text-amber-600"><HelpCircle className="w-5 h-5" /><span className="text-[10px]">Ask Expert</span></Link>
    </div>
  );
}
