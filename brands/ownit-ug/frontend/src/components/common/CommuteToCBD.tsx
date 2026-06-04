import { Car, Bike, Bus, Clock, TrendingUp } from 'lucide-react';

interface CommuteToCBDProps {
  lat: number;
  lng: number;
}

const CBD_COORDS = { lat: 0.3136, lng: 32.5811 };

const haversineDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI/180) * Math.cos(lat2 * Math.PI/180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

const isPeakTraffic = () => {
  const hour = new Date().getHours();
  return (hour >= 8 && hour <= 10) || (hour >= 17 && hour <= 20);
};

export function CommuteToCBD({ lat, lng }: CommuteToCBDProps) {
  if (!lat || !lng || isNaN(lat) || isNaN(lng)) return null;

  const distance = haversineDistance(lat, lng, CBD_COORDS.lat, CBD_COORDS.lng);
  if (distance > 30) return null;

  const peak = isPeakTraffic();
  const surge = peak ? 1.2 : 1.0;

  const taxiBase = 1000, taxiPerKm = 200;
  const taxiCost = Math.round((taxiBase + distance * taxiPerKm) / 500) * 500;
  const taxiTime = Math.round(distance * 4.5 * surge);

  const bodaBase = 2000, bodaPerKm = 800;
  const bodaCost = Math.round((bodaBase + distance * bodaPerKm) / 500) * 500;
  const bodaTime = Math.round(distance * 2.5 * surge);

  const carBase = 5000, carPerKm = 1500;
  const carCost = Math.round((carBase + distance * carPerKm) / 500) * 500;
  const carTime = Math.round(distance * 3.5 * surge);

  return (
    <div className="bg-white rounded-xl border border-neutral-200 p-5">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-neutral-900 flex items-center gap-2">
          <Clock className="w-5 h-5 text-primary-600" />
          Commute to Kampala CBD
        </h3>
        {peak && <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full flex items-center gap-1"><TrendingUp className="w-3 h-3" /> Peak +20%</span>}
      </div>
      <div className="space-y-3">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2"><Bus className="w-4 h-4 text-blue-600" /><span>Taxi</span></div>
          <div className="flex items-center gap-3"><span className="text-neutral-600 flex items-center gap-1"><Clock className="w-3 h-3" /> {taxiTime} min</span><span className="text-blue-700 font-medium">UGX {taxiCost.toLocaleString()}</span></div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2"><Bike className="w-4 h-4 text-green-700" /><span>Boda</span></div>
          <div className="flex items-center gap-3"><span className="text-neutral-600 flex items-center gap-1"><Clock className="w-3 h-3" /> {bodaTime} min</span><span className="text-green-700 font-medium">UGX {bodaCost.toLocaleString()}</span></div>
        </div>
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-2"><Car className="w-4 h-4 text-neutral-600" /><span>Car (Uber)</span></div>
          <div className="flex items-center gap-3"><span className="text-neutral-600 flex items-center gap-1"><Clock className="w-3 h-3" /> {carTime} min</span><span className="text-neutral-700 font-medium">UGX {carCost.toLocaleString()}</span></div>
        </div>
      </div>
      <p className="text-[10px] text-neutral-500 mt-3 text-center">{distance.toFixed(1)} km • {peak ? 'Peak traffic' : 'Normal traffic'}</p>
    </div>
  );
}
