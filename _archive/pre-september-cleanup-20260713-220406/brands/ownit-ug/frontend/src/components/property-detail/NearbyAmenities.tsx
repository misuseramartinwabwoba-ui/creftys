import React, { useState, useEffect } from 'react';
import { School, Utensils, Hospital, Bus, Landmark, MapPin, Loader2, RefreshCw } from 'lucide-react';

const CATEGORIES = [
  { id: 'schools', label: 'Super Schools UG', icon: School, placeType: 'school' },
  { id: 'restaurants', label: 'Eateries', icon: Utensils, placeType: 'restaurant|cafe' },
  { id: 'hospitals', label: 'Clinics', icon: Hospital, placeType: 'hospital|clinic' },
  { id: 'boda', label: 'Boda Stages', icon: Bus, placeType: 'bus_station|bus_stop' },
  { id: 'banks', label: 'Banks & SACCOs', icon: Landmark, placeType: 'bank' },
];

export const NearbyAmenities: React.FC<{ lat: number; lng: number }> = ({ lat, lng }) => {
  const [active, setActive] = useState('schools');
  const [data, setData] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(false);

    const cacheKey = `nearby-${lat}-${lng}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const { timestamp, value } = JSON.parse(cached);
      if (Date.now() - timestamp < 3600000) {
        setData(value);
        setLoading(false);
        return;
      }
    }

    if (!window.google || !window.google.maps || !window.google.maps.places) {
      setError(true);
      setLoading(false);
      return;
    }

    const service = new window.google.maps.places.PlacesService(document.createElement('div'));
    const results: any = {};

    for (const cat of CATEGORIES) {
      const placeTypes = cat.placeType.split('|');
      const all: any[] = [];
      for (const type of placeTypes) {
        await new Promise<void>((resolve) => {
          service.nearbySearch(
            { location: { lat, lng }, radius: 2000, type: type },
            (places: any[], status: any) => {
              if (status === window.google.maps.places.PlacesServiceStatus.OK && places) {
                places.forEach((p: any) => {
                  const distance = Math.round(
                    google.maps.geometry.spherical.computeDistanceBetween(
                      new google.maps.LatLng(lat, lng),
                      p.geometry.location
                    )
                  );
                  all.push({
                    name: p.name,
                    distance: distance,
                    vicinity: p.vicinity,
                  });
                });
              }
              resolve();
            }
          );
        });
      }
      // Sort by distance and remove duplicates
      const unique = all.filter((p, i, self) => self.findIndex(t => t.name === p.name) === i);
      results[cat.id] = unique.sort((a, b) => a.distance - b.distance).slice(0, 10);
    }

    localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), value: results }));
    setData(results);
    setLoading(false);
  };

  useEffect(() => {
    // Wait for Google Maps to be fully loaded
    const checkGoogle = setInterval(() => {
      if (window.google && window.google.maps && window.google.maps.places) {
        clearInterval(checkGoogle);
        load();
      }
    }, 500);
    return () => clearInterval(checkGoogle);
  }, [lat, lng]);

  const list = data[active] || [];
  const activeCat = CATEGORIES.find(c => c.id === active);

  if (loading) {
    return (
      <div className="bg-white rounded-xl border p-5">
        <div className="flex items-center justify-center py-6 text-neutral-500">
          <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading nearby places...
        </div>
      </div>
    );
  }

  if (error || Object.keys(data).length === 0) {
    return (
      <div className="bg-white rounded-xl border p-5 text-center">
        <p className="text-neutral-600 text-sm">Unable to load nearby places.</p>
        <button onClick={load} className="mt-3 text-primary-600 text-sm flex items-center gap-1 mx-auto">
          <RefreshCw className="w-3.5 h-3.5" /> Retry
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border p-5 space-y-4">
      <h3 className="text-lg font-semibold flex items-center gap-2">
        <MapPin className="w-5 h-5 text-primary-600" />
        What's Nearby
      </h3>
      <div className="flex flex-wrap gap-2 border-b pb-2">
        {CATEGORIES.map(c => {
          const Icon = c.icon;
          const count = data[c.id]?.length || 0;
          return (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm ${active === c.id ? 'bg-primary-600 text-white' : 'bg-neutral-100'}`}
            >
              <Icon className="w-3.5 h-3.5" />{c.label} ({count})
            </button>
          );
        })}
        <button onClick={load} className="ml-auto text-neutral-400 hover:text-primary-600">
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>
      {list.length === 0 ? (
        <p className="text-neutral-500 text-sm py-4 text-center">No places found within 2km.</p>
      ) : (
        list.slice(0, 8).map((p, i) => (
          <div key={i} className="flex justify-between items-center p-2 hover:bg-neutral-50">
            <span className="text-sm truncate">{p.name}</span>
            <span className="text-xs bg-neutral-100 px-2 py-0.5 rounded-full">{p.distance < 1000 ? `${p.distance}m` : `${(p.distance/1000).toFixed(1)}km`}</span>
          </div>
        ))
      )}
    </div>
  );
};
