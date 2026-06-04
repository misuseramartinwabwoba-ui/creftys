import React, { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

let scriptLoaded = false;

export const GooglePropertyMap: React.FC<{ lat: number; lng: number; propertyName: string; apiKey: string }> = ({ lat, lng, propertyName, apiKey }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(!!window.google);

  useEffect(() => {
    if (isReady || scriptLoaded) return;
    scriptLoaded = true;
    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.onload = () => setIsReady(true);
    document.head.appendChild(script);
  }, [apiKey, isReady]);

  useEffect(() => {
    if (!isReady || !mapRef.current || !window.google) return;
    try {
      new google.maps.Map(mapRef.current, {
        center: { lat, lng },
        zoom: 17,
        mapTypeId: 'satellite',
      });
    } catch (err) {
      console.error("Map init error:", err);
    }
  }, [isReady, lat, lng]);

  return (
    <div className="relative h-80 w-full rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
      {!isReady && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Loader2 className="animate-spin text-primary-600" />
        </div>
      )}
      <div ref={mapRef} className="h-full w-full" />
    </div>
  );
};