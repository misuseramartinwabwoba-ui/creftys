import { useEffect, useState } from 'react';
import { MapPin, Navigation } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';
import { SkeletonCard } from '../ui/SkeletonCard';
import { mockProperties } from '../../services/mockData';

export function NearbyDiscoveryFeed() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationLabel, setLocationLabel] = useState('near you');

  useEffect(() => {
    const fetchProperties = async () => {
      try {
        // Try to get user location
        let coords = null;
        if (navigator.geolocation) {
          const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
          });
          coords = `${position.coords.latitude},${position.coords.longitude}`;
          setLocationLabel('your area');
        } else {
          setLocationLabel('Kampala');
        }
        // Fetch from main properties endpoint
        const res = await fetch('/api/properties');
        if (!res.ok) throw new Error('API failed');
        const data = await res.json();
        const items = data.data || data;
        // If we have coords, we could filter by distance (simplified: just take first 6)
        setProperties(items.slice(0, 6));
      } catch (err) {
        console.warn('Using mock data for nearby feed');
        // Fallback to mock data
        setProperties(mockProperties.slice(0, 6));
        setLocationLabel('popular areas');
      } finally {
        setLoading(false);
      }
    };
    fetchProperties();
  }, []);

  if (loading) {
    return (
      <section className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-blue-600" />
          <h2 className="text-xl font-bold text-slate-900">📍 Nearby Properties</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </section>
    );
  }

  if (properties.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <MapPin className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-slate-900">📍 Properties in {locationLabel}</h2>
        <button
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  window.location.href = `/search?near=${pos.coords.latitude},${pos.coords.longitude}`;
                },
                () => alert('Location access required to update nearby results')
              );
            } else {
              alert('Geolocation not supported');
            }
          }}
          className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1 transition"
        >
          <Navigation className="w-3 h-3" /> Update
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map((prop: any) => (
          <ListingCard key={prop.id} property={prop} showTrustBadge />
        ))}
      </div>
    </section>
  );
}
