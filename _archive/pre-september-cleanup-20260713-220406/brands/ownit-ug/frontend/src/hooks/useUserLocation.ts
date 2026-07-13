import { useState, useEffect } from 'react';
const FALLBACK_LOCATION = 'Kampala';
export function useUserLocation() {
  const [location, setLocation] = useState<string | null>(null);
  useEffect(() => {
    if (!navigator.geolocation) { setLocation(FALLBACK_LOCATION); return; }
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=14`);
          const data = await res.json();
          const name = data.address?.suburb || data.address?.neighbourhood || data.address?.city_district || data.address?.city || data.address?.town || FALLBACK_LOCATION;
          setLocation(name);
        } catch { setLocation(FALLBACK_LOCATION); }
      },
      () => setLocation(FALLBACK_LOCATION),
      { timeout: 5000, enableHighAccuracy: false }
    );
  }, []);
  return location;
}
