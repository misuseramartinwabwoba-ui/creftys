import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Navigation } from 'lucide-react';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface NearbyPlace {
  lat: number;
  lng: number;
  name: string;
  type: 'school' | 'hospital' | 'boda';
}

interface PropertyMapProps {
  lat: number;
  lng: number;
  propertyName: string;
}

const getDirectionsUrl = (lat: number, lng: number) =>
  `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

const fetchNearby = async (lat: number, lng: number): Promise<NearbyPlace[]> => {
  const overpassUrl = 'https://overpass-api.de/api/interpreter';
  const radius = 1500;
  const query = `
    [out:json];
    (
      node["amenity"="school"](around:${radius},${lat},${lng});
      node["amenity"="hospital"](around:${radius},${lat},${lng});
      node["amenity"="bus_station"](around:${radius},${lat},${lng});
      node["highway"="bus_stop"](around:${radius},${lat},${lng});
    );
    out body;
  `;
  try {
    const res = await fetch(overpassUrl, { method: 'POST', body: query });
    const data = await res.json();
    return data.elements.map((el: any) => ({
      lat: el.lat,
      lng: el.lon,
      name: el.tags.name || (el.tags.amenity === 'school' ? 'School' : el.tags.amenity === 'hospital' ? 'Hospital' : 'Boda Stage'),
      type: el.tags.amenity === 'school' ? 'school' : el.tags.amenity === 'hospital' ? 'hospital' : 'boda',
    }));
  } catch {
    return [];
  }
};

const FitBounds = ({ places, lat, lng }: { places: NearbyPlace[]; lat: number; lng: number }) => {
  const map = useMap();
  useEffect(() => {
    if (places.length) {
      const bounds = L.latLngBounds([[lat, lng]]);
      places.forEach(p => bounds.extend([p.lat, p.lng]));
      map.fitBounds(bounds, { padding: [50, 50] });
    } else {
      map.setView([lat, lng], 15);
    }
  }, [places, lat, lng, map]);
  return null;
};

const getIconHtml = (type: string) => {
  if (type === 'school') return '<div class="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs">🏫</div>';
  if (type === 'hospital') return '<div class="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">🏥</div>';
  return '<div class="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-white text-xs">🛵</div>';
};

export default function PropertyMap({ lat, lng, propertyName }: PropertyMapProps) {
  const [nearby, setNearby] = useState<NearbyPlace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchNearby(lat, lng).then(places => {
      setNearby(places);
      setLoading(false);
    });
  }, [lat, lng]);

  return (
    <div className="space-y-3">
      <div className="rounded-xl overflow-hidden border border-neutral-200 shadow-sm h-80">
        <MapContainer center={[lat, lng]} zoom={14} style={{ height: '100%', width: '100%' }} zoomControl>
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; OSM' />
          <Marker position={[lat, lng]}>
            <Popup><strong>{propertyName}</strong><br />📍 Exact location</Popup>
          </Marker>
          {nearby.map((place, idx) => (
            <Marker key={idx} position={[place.lat, place.lng]} icon={L.divIcon({ html: getIconHtml(place.type), className: 'custom-div-icon', iconSize: [24, 24] })}>
              <Popup><strong>{place.name}</strong><br />{place.type === 'school' ? '🏫 School' : place.type === 'hospital' ? '🏥 Hospital' : '🛵 Boda Stage'}</Popup>
            </Marker>
          ))}
          <FitBounds places={nearby} lat={lat} lng={lng} />
        </MapContainer>
      </div>
      {loading && <p className="text-xs text-neutral-500 text-center">Loading nearby places...</p>}
      <div className="flex justify-between items-center">
        <button onClick={() => window.open(getDirectionsUrl(lat, lng), '_blank')} className="text-primary-600 text-sm font-medium flex items-center gap-1 border border-primary-200 px-3 py-1.5 rounded-lg hover:bg-primary-50">
          <Navigation className="w-4 h-4" /> Get Directions
        </button>
        <span className="text-xs text-neutral-400">📍 {nearby.length} nearby {nearby.length === 1 ? 'place' : 'places'}</span>
      </div>
    </div>
  );
}
