import { useState, useEffect } from 'react';
import { X, MapPin, School, ShoppingBag, Bus, Hospital, Landmark, Navigation } from 'lucide-react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  lat: number;
  lng: number;
  propertyName: string;
}

type Tab = 'map' | 'streetview' | 'schools' | 'shops' | 'boda' | 'hospitals' | 'banks';

export const LocationModal = ({ isOpen, onClose, lat, lng, propertyName }: LocationModalProps) => {
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [places, setPlaces] = useState<Record<string, any[]>>({});
  const [loading, setLoading] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  useEffect(() => {
    if (!isOpen || !window.google || !window.google.maps) return;

    const fetchPlaces = async (type: string) => {
      return new Promise<any[]>((resolve) => {
        const service = new window.google.maps.places.PlacesService(document.createElement('div'));
        service.nearbySearch(
          { location: { lat, lng }, radius: 2000, type },
          (results, status) => {
            if (status === window.google.maps.places.PlacesServiceStatus.OK && results) {
              resolve(results.slice(0, 8));
            } else {
              resolve([]);
            }
          }
        );
      });
    };

    const loadAll = async () => {
      setLoading(true);
      const categories = {
        schools: await fetchPlaces('school'),
        shops: await fetchPlaces('store'),
        boda: await fetchPlaces('bus_station'),
        hospitals: await fetchPlaces('hospital'),
        banks: await fetchPlaces('bank'),
      };
      setPlaces(categories);
      setLoading(false);
    };

    loadAll();
  }, [isOpen, lat, lng]);

  if (!isOpen) return null;

  const renderContent = () => {
    if (activeTab === 'map') {
      return (
        <div className="w-full h-full">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src={`https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${lat},${lng}&zoom=16`}
            allowFullScreen
          />
        </div>
      );
    }

    if (activeTab === 'streetview') {
      return (
        <div className="w-full h-full">
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src={`https://www.google.com/maps/embed/v1/streetview?key=${apiKey}&location=${lat},${lng}&heading=210&pitch=10&fov=35`}
            allowFullScreen
          />
        </div>
      );
    }

    // For categories: schools, shops, boda, hospitals, banks
    const categoryKey = activeTab === 'shops' ? 'shops' : activeTab === 'boda' ? 'boda' : activeTab === 'hospitals' ? 'hospitals' : activeTab === 'banks' ? 'banks' : 'schools';
    const items = places[categoryKey] || [];
    return (
      <div className="p-4 overflow-y-auto h-full">
        <h3 className="text-xl font-bold mb-4 capitalize">{activeTab}</h3>
        {loading ? (
          <div className="flex justify-center py-8">Loading places...</div>
        ) : items.length === 0 ? (
          <div className="text-neutral-500">No {activeTab} found nearby.</div>
        ) : (
          <div className="space-y-3">
            {items.map((place, idx) => (
              <div key={idx} className="flex justify-between items-center border-b pb-2">
                <span className="font-medium">{place.name}</span>
                <span className="text-xs text-neutral-500">{place.vicinity?.split(',')[0]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/95 flex flex-col" onClick={onClose}>
      <div className="flex justify-between items-center p-4 border-b border-neutral-800">
        <div className="text-white text-lg font-semibold">{propertyName} – Explore Area</div>
        <button onClick={onClose} className="text-white p-2 hover:bg-neutral-800 rounded-full">
          <X className="w-6 h-6" />
        </button>
      </div>
      <div className="flex gap-2 overflow-x-auto px-4 py-2 border-b border-neutral-800">
        {(['map', 'streetview', 'schools', 'shops', 'boda', 'hospitals', 'banks'] as Tab[]).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition whitespace-nowrap ${
              activeTab === tab ? 'bg-white text-black' : 'text-neutral-400 hover:text-white'
            }`}
          >
            {tab === 'map' && '🗺️ Map'}
            {tab === 'streetview' && '🌍 Street View'}
            {tab === 'schools' && '🎓 Schools'}
            {tab === 'shops' && '🛍️ Shops & Malls'}
            {tab === 'boda' && '🛵 Boda Stages'}
            {tab === 'hospitals' && '🏥 Hospitals'}
            {tab === 'banks' && '🏦 Banks & SACCOs'}
          </button>
        ))}
      </div>
      <div className="flex-1 overflow-hidden">{renderContent()}</div>
      <div className="p-2 text-center text-neutral-500 text-xs border-t border-neutral-800">
        Powered by Google Places
      </div>
    </div>
  );
};
