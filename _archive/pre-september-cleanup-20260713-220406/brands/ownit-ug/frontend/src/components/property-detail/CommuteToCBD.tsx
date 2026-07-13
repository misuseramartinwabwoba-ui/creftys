import { useEffect, useState } from 'react';
import { getDrivingDistance } from '../../services/distance.service';

export const CommuteToCBD = ({ lat, lng }: { lat: number; lng: number }) => {
  const [duration, setDuration] = useState<string>('Calculating...');
  useEffect(() => {
    const cbd = { lat: 0.3136, lng: 32.5811 };
    getDrivingDistance({ lat, lng }, cbd).then(result => setDuration(result.duration));
  }, [lat, lng]);
  return (
    <div className="bg-white rounded-xl border p-5">
      <h3 className="text-lg font-semibold mb-2">Commute to CBD</h3>
      <p className="text-sm text-neutral-600">Estimated driving time: {duration}</p>
    </div>
  );
};
