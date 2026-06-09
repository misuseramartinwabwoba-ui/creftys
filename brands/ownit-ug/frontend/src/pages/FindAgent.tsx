// src/pages/FindAgent.tsx
import { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { User, MapPin, CheckCircle, Star, Phone, Building2, Search } from 'lucide-react';
import { mockAgents } from '../services/mockData';

export default function FindAgent() {
  const [search, setSearch] = useState('');
  const filtered = mockAgents.filter(a => a.name.toLowerCase().includes(search.toLowerCase()) || a.operatingZones.some(z => z.toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-4">Find an Agent</h1>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search by name or location..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(agent => (
          <div key={agent.id} className="border rounded-xl p-5 shadow-sm">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-neutral-500" />
              </div>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h3 className="font-semibold">{agent.name}</h3>
                  {agent.verified && <CheckCircle className="w-5 h-5 text-emerald-600" />}
                </div>
                {agent.agencyName ? (
                  <div className="flex items-center gap-1 text-xs text-neutral-500"><Building2 size={12} /> {agent.agencyName}</div>
                ) : (
                  <span className="inline-block text-xs bg-neutral-100 px-2 py-0.5 rounded-full mt-1">Independent Broker</span>
                )}
                <div className="flex items-center gap-2 mt-2 text-xs"><MapPin size={12} /> {agent.operatingZones.join(', ')}</div>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-sm">{agent.listingCount} listings</span>
                  <div className="flex items-center gap-1"><Star className="w-4 h-4 fill-amber-500 text-amber-500" /><span className="text-sm">{agent.rating}</span></div>
                  <a href={`tel:${agent.phone}`} className="text-secondary-600 text-sm">Contact</a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}