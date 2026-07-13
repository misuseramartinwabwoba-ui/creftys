import { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from 'react-router-dom';
import { Search, MapPin, Building2, School, ShoppingBag, Car, TrendingUp, Home, ArrowRight } from 'lucide-react';

const NEIGHBORHOODS = [
  { slug: 'kiwatule', name: 'Kiwatule', district: 'Kampala', division: 'Nakawa', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80', properties: 45, avgPrice: 'UGX 180M', highlights: ['Near Northern Bypass', 'Greenhill Academy', 'Metroplex Mall'] },
  { slug: 'najjera', name: 'Najjera', district: 'Wakiso', image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80', properties: 72, avgPrice: 'UGX 120M', highlights: ['Kyaliwajjala Road', 'Supermarkets', 'Quick access to Kira'] },
  { slug: 'namugongo', name: 'Namugongo', district: 'Wakiso', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80', properties: 38, avgPrice: 'UGX 95M', highlights: ['Martyrs Shrine', 'Quiet residential', 'Good schools'] },
  { slug: 'seeta', name: 'Seeta', district: 'Mukono', image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80', properties: 28, avgPrice: 'UGX 65M', highlights: ['Jinja Highway', 'Seeta High School', 'Growing area'] },
  { slug: 'bweyogerere', name: 'Bweyogerere', district: 'Wakiso', image: 'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?auto=format&fit=crop&q=80', properties: 55, avgPrice: 'UGX 85M', highlights: ['Namboole Stadium', 'Jinja Road', 'Affordable plots'] },
  { slug: 'kyaliwajjala', name: 'Kyaliwajjala', district: 'Wakiso', image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80', properties: 32, avgPrice: 'UGX 150M', highlights: ['Upmarket area', 'New developments', 'Near Kira'] },
  { slug: 'kololo', name: 'Kololo', district: 'Kampala', division: 'Central', image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&q=80', properties: 15, avgPrice: 'UGX 850M', highlights: ['Diplomatic zone', 'Airstrip', 'Premium'] },
  { slug: 'muyenga', name: 'Muyenga', district: 'Kampala', division: 'Makindye', image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80', properties: 20, avgPrice: 'UGX 650M', highlights: ['Tank Hill views', 'International schools', 'Quiet'] },
];

export default function Neighborhoods() {
  const [search, setSearch] = useState('');

  const filtered = NEIGHBORHOODS.filter(n =>
    n.name.toLowerCase().includes(search.toLowerCase()) ||
    n.district.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">Neighborhoods</h1>
        <p className="text-slate-500 text-sm mt-0.5">Explore Uganda's best places to live, work, and invest.</p>
      </div>

      <div className="relative mb-6">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
        <input type="text" value={search} onChange={e => setSearch(e.target.value)}
          placeholder="Search neighborhoods..." className="w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm" />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(n => (
          <Link key={n.slug} to={`/neighborhoods/${n.slug}`}
            className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#1A56DB] hover:shadow-md transition group">
            <div className="h-40 bg-slate-100 overflow-hidden">
              <img src={n.image} alt={n.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-slate-900 group-hover:text-[#1A56DB] transition">{n.name}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" />{n.district}{n.division ? `, ${n.division}` : ''}</p>
              <div className="flex items-center justify-between mt-3 text-sm">
                <span className="text-slate-600"><Home className="inline w-4 h-4 mr-1" />{n.properties} listings</span>
                <span className="font-bold text-[#1A56DB]">{n.avgPrice}</span>
              </div>
              <div className="flex flex-wrap gap-1 mt-3">
                {n.highlights.map(h => <span key={h} className="text-xs bg-slate-100 px-2 py-0.5 rounded-full text-slate-600">{h}</span>)}
              </div>
              <button className="mt-3 text-sm text-[#1A56DB] font-medium flex items-center gap-1 group-hover:underline">
                Explore <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
