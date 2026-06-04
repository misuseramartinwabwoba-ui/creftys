import React, { useEffect, useState, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Loader2, School, Bus, ShoppingBag, Hospital, Landmark, Layers } from 'lucide-react';

interface MarkerData {
  lat: number;
  lng: number;
  name: string;
  category: 'school' | 'boda' | 'shop' | 'health' | 'bank';
}

interface PropertyLocationMapProps {
  propertyLat: number;
  propertyLng: number;
  propertyName: string;
}

const CATEGORIES = [
  { id: 'school', label: 'Schools', icon: School, color: '#3b82f6', osmTags: ['amenity=school'] },
  { id: 'boda', label: 'Boda Stages', icon: Bus, color: '#10b981', osmTags: ['highway=bus_stop', 'amenity=bus_station'] },
  { id: 'shop', label: 'Shops & Eateries', icon: ShoppingBag, color: '#f97316', osmTags: ['shop=supermarket', 'shop=convenience', 'amenity=restaurant', 'amenity=cafe'] },
  { id: 'health', label: 'Health Facilities', icon: Hospital, color: '#ef4444', osmTags: ['amenity=hospital', 'amenity=clinic'] },
  { id: 'bank', label: 'Banks & SACCOs', icon: Landmark, color: '#8b5cf6', osmTags: ['amenity=bank', 'amenity=financial'] },
];

const fetchNearbyMarkers = async (lat: number, lng: number, tags: string[]): Promise<MarkerData[]> => {
  const overpassUrl = 'https://overpass-api.de/api/interpreter';
  const radius = 2000;
  const tagFilter = tags.map(t => `node["${t.split('=')[0]}"="${t.split('=')[1]}"]`).join(';');
  const query = `
    [out:json];
    (
      ${tagFilter}(around:${radius},${lat},${lng});
    );
    out body;
  `;
  try {
    const res = await fetch(overpassUrl, { method: 'POST', body: query });
    const data = await res.json();
    return data.elements.map((el: any) => ({
      lat: el.lat,
      lng: el.lon,
      name: el.tags.name || (tags[0].includes('school') ? 'School' : tags[0].includes('bank') ? 'Bank' : 'Location'),
      category: tags[0].includes('school') ? 'school' : tags[0].includes('bus') ? 'boda' : tags[0].includes('shop') ? 'shop' : tags[0].includes('hospital') ? 'health' : 'bank',
    }));
  } catch {
    return [];
  }
};

// Fix leaflet default icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createCustomIcon = (color: string) => {
  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">📍</div>`,
    iconSize: [24, 24],
    className: 'custom-marker',
  });
};

export const PropertyLocationMap: React.FC<PropertyLocationMapProps> = ({ propertyLat, propertyLng, propertyName }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<L.Map | null>(null);
  const [loading, setLoading] = useState(true);
  const [visibleCategories, setVisibleCategories] = useState<string[]>(['school', 'boda', 'shop', 'health', 'bank']);
  const [markers, setMarkers] = useState<MarkerData[]>([]);
  const markerLayers = useRef<Map<string, L.LayerGroup>>(new Map());

  useEffect(() => {
    if (!mapRef.current || map) return;

    const leafletMap = L.map(mapRef.current).setView([propertyLat, propertyLng], 15);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(leafletMap);

    // Add property marker
    const propertyIcon = L.divIcon({
      html: `<div style="background-color: #0A7F2E; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">🏠</div>`,
      iconSize: [32, 32],
      className: 'property-marker',
    });
    L.marker([propertyLat, propertyLng], { icon: propertyIcon }).addTo(leafletMap)
      .bindPopup(`<strong>${propertyName}</strong><br/>📍 Exact location`);

    setMap(leafletMap);

    // Load all markers
    const loadAllMarkers = async () => {
      const allMarkers: MarkerData[] = [];
      for (const cat of CATEGORIES) {
        const fetched = await fetchNearbyMarkers(propertyLat, propertyLng, cat.osmTags);
        allMarkers.push(...fetched);
        // Create layer group for this category
        const layerGroup = L.layerGroup().addTo(leafletMap);
        markerLayers.current.set(cat.id, layerGroup);
      }
      setMarkers(allMarkers);
      setLoading(false);
    };

    loadAllMarkers();
  }, [propertyLat, propertyLng, propertyName, map]);

  // Update visible markers when toggles change
  useEffect(() => {
    if (!map) return;
    // Clear all marker layers
    CATEGORIES.forEach(cat => {
      const layer = markerLayers.current.get(cat.id);
      if (layer) layer.clearLayers();
    });

    // Add markers for visible categories
    markers.forEach(marker => {
      if (visibleCategories.includes(marker.category)) {
        const cat = CATEGORIES.find(c => c.id === marker.category);
        if (cat) {
          const layer = markerLayers.current.get(cat.id);
          if (layer) {
            const icon = createCustomIcon(cat.color);
            L.marker([marker.lat, marker.lng], { icon })
              .bindPopup(`<strong>${marker.name}</strong><br/>${cat.label}`)
              .addTo(layer);
          }
        }
      }
    });
  }, [visibleCategories, markers, map]);

  const toggleCategory = (catId: string) => {
    setVisibleCategories(prev =>
      prev.includes(catId) ? prev.filter(c => c !== catId) : [...prev, catId]
    );
  };

  if (loading) {
    return (
      <div className="h-80 flex items-center justify-center bg-neutral-100 rounded-xl">
        <Loader2 className="w-6 h-6 animate-spin text-primary-600" />
        <span className="ml-2 text-neutral-500">Loading map & nearby places...</span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2 items-center justify-between">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map(cat => {
            const Icon = cat.icon;
            const isActive = visibleCategories.includes(cat.id);
            return (
              <button
                key={cat.id}
                onClick={() => toggleCategory(cat.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
                style={isActive ? {} : {}}
              >
                <Icon className="w-3.5 h-3.5" />
                <span className="whitespace-nowrap">{cat.label}</span>
              </button>
            );
          })}
        </div>
        <div className="text-xs text-neutral-400 flex items-center gap-1">
          <Layers className="w-3 h-3" /> Toggle layers
        </div>
      </div>
      <div ref={mapRef} className="h-80 w-full rounded-xl overflow-hidden border border-neutral-200 shadow-sm" />
    </div>
  );
};
