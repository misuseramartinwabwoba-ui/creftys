import { MessageCircle } from 'lucide-react';

export const StickyMobileCTA = ({ priceFormatted, waFullUrl }: any) => (
  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-neutral-200 p-3 shadow-lg flex items-center justify-between z-40 md:hidden">
    <div><p className="text-xs text-neutral-500">Price</p><p className="text-lg font-bold text-primary-700">{priceFormatted}</p></div>
    <div className="flex gap-2">
      <a href={waFullUrl} target="_blank" rel="noopener noreferrer" className="bg-green-600 text-white px-4 py-2 rounded-lg font-semibold text-sm flex items-center gap-1"><MessageCircle className="w-4 h-4" /> WhatsApp</a>
      <button onClick={() => document.getElementById('book-tour-section')?.scrollIntoView({ behavior: 'smooth' })} className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold text-sm">Book tour</button>
    </div>
  </div>
);
