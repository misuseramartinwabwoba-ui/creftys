import { Link } from 'react-router-dom';
import { LandPlot, TrendingUp, MapPin, Users, Factory, Zap } from 'lucide-react';

const CORRIDORS = [
  { title: 'Kitende-Kajjansi Corridor', tenure: 'FREEHOLD', price: '85M UGX/acre', potential: 'Road expansion, new residential estates', slug: 'kitende-kajjansi', keyDriver: 'Northern Bypass extension' },
  { title: 'Bulindo-Kira Growth Belt', tenure: 'MAILO', price: '120M UGX/acre', potential: 'University zone, commercial development', slug: 'bulindo-kira', keyDriver: 'Kira-Kasangati road upgrade' },
  { title: 'Seguku-Expressway Link', tenure: 'LEASEHOLD', price: '95M UGX/acre', potential: 'Proximity to Kampala-Entebbe expressway', slug: 'seguku-expressway', keyDriver: 'Industrial park planning' },
];

export function LandBankingSection() {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900">Growth Corridors To Watch</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto mt-2">Road projects, industrial growth, and population shifts are creating new opportunities.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CORRIDORS.map((item, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl p-6 hover:shadow-md transition">
              <LandPlot className="w-10 h-10 text-emerald-600 mb-3" />
              <h3 className="text-xl font-bold text-slate-900">{item.title}</h3>
              <div className="text-xs text-slate-500 mb-2">{item.tenure} • from {item.price}</div>
              <div className="flex items-start gap-2 mb-3"><Zap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5"/><p className="text-sm text-slate-600">{item.keyDriver}</p></div>
              <p className="text-slate-600 text-sm mb-4">{item.potential}</p>
              <Link to={`/land-banking/${item.slug}`} className="text-blue-600 font-medium inline-flex items-center gap-1 hover:gap-2 transition">Learn more →</Link>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center"><Link to="/land-banking" className="text-blue-600 font-medium">View all growth corridors →</Link></div>
      </div>
    </div>
  );
}
