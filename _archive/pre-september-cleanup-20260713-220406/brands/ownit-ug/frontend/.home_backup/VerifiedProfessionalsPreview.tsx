import { Users, Star, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
export function VerifiedProfessionalsPreview() {
  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4"><div className="text-center mb-8"><h2 className="text-3xl font-bold text-slate-900">Verified Professionals</h2><p className="text-slate-600">Agents, brokers, valuers, lawyers – all verified.</p></div>
      <div className="grid md:grid-cols-2 gap-6"><div className="bg-slate-50 p-5 rounded-2xl flex items-center gap-4"><div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-xl font-bold">JM</div><div><h3 className="font-bold">John Mukasa</h3><p className="text-sm text-slate-500">Broker • Kampala</p><div className="flex items-center gap-1 text-xs"><Star className="w-3 h-3 fill-amber-400 text-amber-400"/><span>4.9 (124 reviews)</span></div></div></div><div className="bg-slate-50 p-5 rounded-2xl flex items-center gap-4"><div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-xl font-bold">SN</div><div><h3 className="font-bold">Sarah Nakamya</h3><p className="text-sm text-slate-500">Agency Owner • Wakiso</p><div className="flex items-center gap-1 text-xs"><Star className="w-3 h-3 fill-amber-400 text-amber-400"/><span>4.8 (98 reviews)</span></div></div></div></div>
      <div className="text-center mt-8"><Link to="/professionals" className="text-blue-600 font-medium">Find more professionals →</Link></div></div>
    </section>
  );
}
