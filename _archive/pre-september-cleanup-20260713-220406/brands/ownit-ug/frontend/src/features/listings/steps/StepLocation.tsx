import { useState, useEffect } from 'react';
import { Crosshair, MapPin, Loader2, Search } from 'lucide-react';
import type { ListingState } from '../hooks/useCreateListing';

const LOCATION_DATA: Record<string, { towns: Record<string, string[]> }> = {
  'Kampala': {
    towns: {
      'Central': ['Kololo', 'Nakasero', 'Kamwokya'],
      'Nakawa': ['Ntinda', 'Bukoto', 'Naguru'],
    }
  },
  'Wakiso': {
    towns: {
      'Kira': ['Kira', 'Bulindo', 'Najjera'],
      'Entebbe': ['Entebbe', 'Kitoro', 'Abayita'],
    }
  },
};

interface StepLocationProps {
  state: ListingState;
  updateField: (field: string, value: any) => void;
  gpsLoading: boolean;
  captureGPS: () => void;
  errors: Record<string, string>;
}

export function StepLocation({ state, updateField, gpsLoading, captureGPS, errors }: StepLocationProps) {
  const [addressQuery, setAddressQuery] = useState('');
  const [searching, setSearching] = useState(false);

  const districts = Object.keys(LOCATION_DATA);
  const towns = state.district ? Object.keys(LOCATION_DATA[state.district]?.towns || {}) : [];
  const zones = state.town ? LOCATION_DATA[state.district]?.towns[state.town] || [] : [];

  useEffect(() => {
    updateField('town', '');
    updateField('zone', '');
  }, [state.district]);

  const handleAddressSearch = async () => {
    if (!addressQuery.trim()) return;
    setSearching(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(addressQuery + ', Uganda')}`
      );
      const data = await res.json();
      if (data && data[0]) {
        updateField('latitude', data[0].lat);
        updateField('longitude', data[0].lon);
        const addr = data[0].display_name.split(',');
        if (addr.length >= 2) updateField('district', addr[addr.length - 3]?.trim() || '');
        if (addr.length >= 3) updateField('town', addr[addr.length - 4]?.trim() || '');
        if (addr.length >= 4) updateField('zone', addr[addr.length - 5]?.trim() || '');
      }
    } catch {}
    setSearching(false);
  };

  const mapPosition: [number, number] = state.latitude && state.longitude
    ? [Number(state.latitude), Number(state.longitude)]
    : [0.3476, 32.5825];

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl border p-5">
        <h2 className="font-semibold mb-3">Location</h2>

        <div className="grid sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-xs text-slate-500 block mb-1">District *</label>
            <select
              value={state.district}
              onChange={e => updateField('district', e.target.value)}
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              required
            >
              <option value="">Select District</option>
              {districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            {errors.district && <p className="text-red-500 text-xs mt-1">{errors.district}</p>}
          </div>
          <div>
            <label className="text-xs text-slate-500 block mb-1">Town</label>
            <select
              value={state.town}
              onChange={e => updateField('town', e.target.value)}
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              disabled={!state.district}
            >
              <option value="">Select Town</option>
              {towns.map(t => <option key={t} value={t}>{t}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs text-slate-500 block mb-1">Zone / Village</label>
            <select
              value={state.zone}
              onChange={e => updateField('zone', e.target.value)}
              className="w-full border rounded-lg px-3 py-2.5 text-sm"
              disabled={!state.town}
            >
              <option value="">Select Zone</option>
              {zones.map(z => <option key={z} value={z}>{z}</option>)}
            </select>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={addressQuery}
              onChange={e => setAddressQuery(e.target.value)}
              placeholder="Search address, place, or landmark"
              className="w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm"
            />
          </div>
          <button
            type="button"
            onClick={handleAddressSearch}
            disabled={searching}
            className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200"
          >
            {searching ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Find'}
          </button>
        </div>

        <button
          type="button"
          onClick={captureGPS}
          disabled={gpsLoading}
          className="mb-3 px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 flex items-center gap-2"
        >
          {gpsLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Crosshair className="w-4 h-4" />}
          {gpsLoading ? 'Getting GPS...' : 'Use My Current Location'}
        </button>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            value={state.latitude}
            onChange={e => updateField('latitude', e.target.value)}
            placeholder="Latitude"
            className="border rounded-lg px-3 py-2 text-sm"
          />
          <input
            type="text"
            value={state.longitude}
            onChange={e => updateField('longitude', e.target.value)}
            placeholder="Longitude"
            className="border rounded-lg px-3 py-2 text-sm"
          />
        </div>
      </div>

      {/* Map removed temporarily – will be restored when free GL integration is ready */}
      <div className="bg-white rounded-xl border p-5 text-center text-sm text-slate-400">
        <MapPin className="inline w-4 h-4 mr-1" />
        Location coordinates will be enriched with parcel intelligence (A5, H3, S2, UTM) automatically.
      </div>
    </div>
  );
}