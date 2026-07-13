import { normalizeUG } from '../features/property-detail/utils/formatters';

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

export const getDrivingDistance = async (origin: { lat: number; lng: number }, destination: { lat: number; lng: number }): Promise<{ distance: string; duration: string }> => {
  if (!API_KEY) return { distance: 'N/A', duration: 'N/A' };
  const url = `https://maps.googleapis.com/maps/api/distancematrix/json?origins=${origin.lat},${origin.lng}&destinations=${destination.lat},${destination.lng}&key=${API_KEY}&units=metric`;
  try {
    const res = await fetch(url);
    const data = await res.json();
    const element = data.rows?.[0]?.elements?.[0];
    if (element?.status === 'OK') {
      return { distance: element.distance.text, duration: element.duration.text };
    }
  } catch {}
  return { distance: 'N/A', duration: 'N/A' };
};
