import React, { useEffect, useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

interface GoogleMapsWithFallbackProps {
  lat: number;
  lng: number;
  zoom?: number;
  apiKey?: string; // optional Google Maps API key
}

export const GoogleMapsWithFallback: React.FC<GoogleMapsWithFallbackProps> = ({ 
  lat, 
  lng, 
  zoom = 15, 
  apiKey = '' 
}) => {
  const [useGoogle, setUseGoogle] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const leafletInitialized = useRef(false);

  // Attempt to load Google Maps Embed if API key provided
  useEffect(() => {
    if (!useGoogle || !apiKey) {
      setUseGoogle(false);
      setLoading(false);
      return;
    }

    // Simple embed URL - no script loading, just an iframe
    const embedUrl = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${lat},${lng}&zoom=${zoom}`;
    const iframe = document.createElement('iframe');
    iframe.src = embedUrl;
    iframe.style.width = '100%';
    iframe.style.height = '100%';
    iframe.style.border = '0';
    iframe.title = 'Google Maps';
    iframe.onload = () => {
      setLoading(false);
      setError(false);
    };
    iframe.onerror = () => {
      console.warn('Google Maps embed failed, falling back to OSM');
      setUseGoogle(false);
      setLoading(false);
    };
    if (containerRef.current) {
      containerRef.current.innerHTML = '';
      containerRef.current.appendChild(iframe);
    }
  }, [lat, lng, zoom, apiKey, useGoogle]);

  // Fallback to Leaflet/OSM
  useEffect(() => {
    if (useGoogle || !containerRef.current || leafletInitialized.current) return;
    
    const loadLeaflet = async () => {
      try {
        const L = await import('leaflet');
        await import('leaflet/dist/leaflet.css');
        
        // Fix default icon
        delete (L.Icon.Default.prototype as any)._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });
        
        if (containerRef.current) {
          containerRef.current.innerHTML = '';
          const map = L.map(containerRef.current).setView([lat, lng], zoom);
          L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
          }).addTo(map);
          L.marker([lat, lng]).addTo(map).bindPopup('Property location').openPopup();
          leafletInitialized.current = true;
          setLoading(false);
        }
      } catch (err) {
        console.error('Failed to load Leaflet:', err);
        setError(true);
        setLoading(false);
      }
    };
    
    loadLeaflet();
  }, [useGoogle, lat, lng, zoom]);

  if (error) {
    return (
      <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-500">
        Map unavailable
      </div>
    );
  }

  if (loading) {
    return (
      <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-500">
        <Loader2 className="w-5 h-5 animate-spin mr-2" /> Loading map...
      </div>
    );
  }

  return <div ref={containerRef} className="w-full h-full" />;
};
