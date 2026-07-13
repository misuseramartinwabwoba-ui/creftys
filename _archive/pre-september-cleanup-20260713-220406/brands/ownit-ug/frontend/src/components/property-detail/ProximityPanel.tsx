import { useEffect, useState } from 'react';
import { getDrivingDistance } from '../../services/distance.service';

interface ProximityPanelProps {
  lat: number;
  lng: number;
  locationInsights?: { cbdTravelMinutes?: number; bypassTravelMinutes?: number };
}

export const ProximityPanel = ({ lat, lng, locationInsights }: ProximityPanelProps) => {
  const [distance, setDistance] = useState<string | null>(null);
  const [duration, setDuration] = useState<string | null>(null);

  useEffect(() => {
    if (locationInsights?.cbdTravelMinutes) {
      setDuration(`${locationInsights.cbdTravelMinutes} mins`);
      setDistance('by car');
      return;
    }
    const cbd = { lat: 0.3136, lng: 32.5811 };
    getDrivingDistance({ lat, lng }, cbd).then(result => {
      setDistance(result.distance);
      setDuration(result.duration);
    });
  }, [lat, lng, locationInsights]);

  if (!distance && !duration) return null;
  return (
    <div className="bg-white rounded-xl border p-5">
      <h3 className="text-lg font-semibold mb-2">Proximity & commute</h3>
      <p className="text-sm text-neutral-600">Distance to Kampala CBD: {distance ? `${distance} (${duration})` : duration}</p>
    </div>
  );
};
