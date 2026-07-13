import { useState } from 'react';
import { Building2, MapPin, CheckCircle, Search } from 'lucide-react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { mockAgencies } from '../services/mockData';

export default function AgenciesDirectory() {
  const [search, setSearch] = useState('');
  const filtered = mockAgencies.filter(a => a.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <Breadcrumbs />
      <h1 className="text-3xl font-bold mb-4">Agency Directory</h1>
      <div className="relative mb-6">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
        <input
          type="text"
          placeholder="Search agencies..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(agency => (
          <div key={agency.id} className="border rounded-xl p-5 shadow-sm">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-neutral-100 rounded-full flex items-center justify-center">
                  <Building2 className="w-6 h-6 text-neutral-500" />
                </div>
                <div>
                  <h3 className="font-semibold">{agency.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-neutral-500">
                    <MapPin size={12} /> {agency.officeAddress}
                  </div>
                </div>
              </div>
              {agency.verified && <CheckCircle className="w-5 h-5 text-emerald-600" />}
            </div>
            <div className="mt-4 flex justify-between text-sm">
              <span>{agency.listingCount} listings</span>
              <a href={`tel:${agency.phone}`} className="text-secondary-600">Contact</a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
