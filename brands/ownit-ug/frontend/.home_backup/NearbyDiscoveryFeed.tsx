import { useEffect, useState } from 'react';
import { MapPin, Navigation, Shield, Star } from 'lucide-react';
import { ListingCard } from '../listings/ListingCard';
import { SkeletonCard } from '../ui/SkeletonCard';

export function NearbyDiscoveryFeed() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [locationLabel, setLocationLabel] = useState('near you');

  useEffect(() => {
    const fetchNearby = async () => {
      try {
        let coords = null;
        if (navigator.geolocation) {
          const position = await new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject));
          coords = `${position.coords.latitude},${position.coords.longitude}`;
          setLocationLabel('your area');
        } else {
          coords = '0.3136,32.5811';
          setLocationLabel('Kampala');
        }
        const res = await fetch(`/api/properties/nearby?latlng=${coords}&limit=6`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setProperties(data.data || []);
      } catch {
        const res = await fetch('/api/properties/trending?limit=6');
        const data = await res.json();
        setProperties(data.data || []);
        setLocationLabel('trending areas');
      } finally {
        setLoading(false);
      }
    };
    fetchNearby();
  }, []);

  if (loading) return <div className="max-w-7xl mx-auto px-4 py-10"><div className="flex items-center gap-2 mb-4"><MapPin className="w-5 h-5 text-blue-600" /><h2 className="text-xl font-bold">📍 Nearby Properties</h2></div><div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">{Array(6).fill().map((_,i)=><SkeletonCard key={i}/>)}</div></div>;
  if (properties.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center gap-2 mb-4 flex-wrap">
        <MapPin className="w-5 h-5 text-blue-600" />
        <h2 className="text-xl font-bold text-slate-900">📍 Properties in {locationLabel}</h2>
        <button onClick={() => { if(navigator.geolocation) navigator.geolocation.getCurrentPosition(pos => window.location.href=`/search?near=${pos.coords.latitude},${pos.coords.longitude}`, ()=>alert('Location required')); else alert('Not supported'); }} className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1 rounded-full flex items-center gap-1"><Navigation className="w-3 h-3" /> Update</button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {properties.map(prop => <ListingCard key={prop.id} property={prop} showTrustBadge />)}
      </div>
    </section>
  );
}
