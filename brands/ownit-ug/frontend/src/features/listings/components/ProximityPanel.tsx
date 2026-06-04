import { useMemo } from 'react';
import {
  School, Car, Building2, ShoppingBag, Waves, Plane,
  Factory, Landmark, TreePine, Clock, Bike, Navigation,
  Heart, Cross, Store
} from 'lucide-react';
import { findNearest, ROADS, HOSPITALS, SHOPPING_MALLS, WATER_BODIES, AIRPORTS, INDUSTRIAL_PARKS, WETLANDS, ESTATES } from '@creftys/geographic-data';

interface ProximityPanelProps {
  lat: number;
  lng: number;
}

type ProximityItem = {
  icon: any;
  label: string;
  name: string;
  distance: number;
};

export function ProximityPanel({ lat, lng }: ProximityPanelProps) {
  const items: ProximityItem[] = useMemo(() => {
    if (!lat || !lng || isNaN(lat) || isNaN(lng)) return [];

    const target = { lat, lng };
    const results: ProximityItem[] = [];

    const addResults = (pois: any[], icon: any, label: string, limit: number) => {
      if (!pois || pois.length === 0) return;
      try {
        findNearest(pois, target, limit).forEach((r: any) => {
          results.push({
            icon,
            label,
            name: r.poi.name || r.poi.NAME || label,
            distance: r.distanceMetres
          });
        });
      } catch (e) {
        console.warn(`Failed to find nearest ${label}`, e);
      }
    };

    // Uganda‑relevant POIs
    addResults(ROADS?.DATA || [], Car, 'Tarmac Road', 1);
    addResults(HOSPITALS?.DATA || [], Heart, 'Hospital', 2);
    addResults(SHOPPING_MALLS?.DATA || [], ShoppingBag, 'Shopping', 2);
    addResults(ESTATES?.DATA || [], Landmark, 'Estate', 1);
    addResults(WATER_BODIES?.DATA || [], Waves, 'Water', 1);
    addResults(INDUSTRIAL_PARKS?.DATA || [], Factory, 'Industrial', 1);
    addResults(AIRPORTS?.DATA || [], Plane, 'Airport', 1);
    addResults(WETLANDS?.DATA || [], TreePine, 'Wetland', 1);

    return results.sort((a, b) => a.distance - b.distance).slice(0, 6);
  }, [lat, lng]);

  if (items.length === 0) return null;

  const formatDistance = (m: number) => m < 1000 ? `${Math.round(m)}m` : `${(m / 1000).toFixed(1)}km`;
  const walkTime = (m: number) => `${Math.max(1, Math.round(m / 80))} min`;
  const bodaTime = (m: number) => `${Math.max(1, Math.round(m / 300))} min`;
  const bodaCost = (m: number) => {
    const cost = 2000 + (m / 1000) * 1000;
    return Math.ceil(cost / 500) * 500;
  };

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-5">
      <h3 className="font-semibold text-neutral-900 mb-4 flex items-center gap-2">
        <Navigation className="w-5 h-5 text-primary-600" />
        What's Nearby
        <span className="ml-auto text-xs font-normal text-neutral-500">Walk • Boda</span>
      </h3>

      <div className="space-y-3">
        {items.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0 group-hover:bg-primary-100 transition-colors">
                <Icon className="w-4 h-4 text-primary-600" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-neutral-900 truncate">{item.name}</p>
                <p className="text-xs text-neutral-500">{item.label} • {formatDistance(item.distance)}</p>
              </div>
              <div className="flex items-center gap-3 text-right">
                <div className="text-center">
                  <div className="flex items-center gap-1 text-xs text-neutral-600">
                    <Clock className="w-3 h-3" />
                    <span>{walkTime(item.distance)}</span>
                  </div>
                </div>
                <div className="text-center border-l border-neutral-200 pl-3">
                  <div className="flex items-center gap-1 text-xs font-medium text-green-700">
                    <Bike className="w-3 h-3" />
                    <span>{bodaTime(item.distance)}</span>
                  </div>
                  <p className="text-[10px] text-green-600 leading-none mt-0.5">
                    UGX {bodaCost(item.distance).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 pt-3 border-t border-neutral-100">
        <p className="text-[10px] text-neutral-500 text-center">
          Boda prices are estimates • Negotiate before ride
        </p>
      </div>
    </div>
  );
}
