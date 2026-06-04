import { useState } from 'react';
import { MapPin, Navigation, Map, Maximize2, Droplets, Shield, Zap, Wifi, Car, Droplet, Clock, Calendar } from 'lucide-react';

const InsightCard = ({ icon: Icon, label, value, tone = 'blue' }: any) => {
  const toneClasses = {
    green: 'bg-green-50 border-green-100 text-green-700',
    blue: 'bg-blue-50 border-blue-100 text-blue-700',
    amber: 'bg-amber-50 border-amber-100 text-amber-700',
    purple: 'bg-purple-50 border-purple-100 text-purple-700',
    red: 'bg-red-50 border-red-100 text-red-700',
  };
  return (
    <div className={`rounded-xl p-3 border ${toneClasses[tone]}`}>
      <div className="flex items-center gap-2"><Icon className="w-4 h-4" /><span className="text-xs font-medium uppercase tracking-wide opacity-70">{label}</span></div>
      <div className="text-sm font-bold mt-1">{value}</div>
    </div>
  );
};

export const PropertyLocation = ({ property, lat, lng }: any) => {
  const [showMapModal, setShowMapModal] = useState(false);
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  const openLightbox = (tab: string = 'map') => {
    window.dispatchEvent(new CustomEvent('openLightbox', { detail: { tab } }));
  };

  const staticMapUrl = `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lng}&zoom=15&size=600x300&markers=color:green%7C${lat},${lng}&key=${apiKey}`;

  const inspection = property.inspection || {};
  const nextSlot = inspection.nextSlot ? new Date(inspection.nextSlot) : null;
  const remainingSlots = inspection.remainingSlots ?? null;
  const travelToBypass = property.travelTimes?.bypassMinutes || '12';
  const travelToCBD = property.travelTimes?.cbdMinutes || '28';
  const insights = property.areaInsights || {};

  const locationParts = [];
  if (property.zone) locationParts.push(property.zone);
  if (property.town) locationParts.push(property.town);
  if (property.district && !property.town) locationParts.push(property.district);
  const locationString = locationParts.join(', ') || (property.district ? property.district : 'Location not specified');

  return (
    <div className="bg-white rounded-xl border p-5 space-y-4">
      <div className="relative rounded-xl overflow-hidden border border-neutral-200">
        <img src={staticMapUrl} alt="Map preview" className="w-full h-48 object-cover" onError={(e) => { e.currentTarget.src = `https://staticmap.openstreetmap.de/staticmap.php?center=${lat},${lng}&zoom=15&size=600x300&markers=${lat},${lng},ol-marker`; }} />
        <button onClick={() => openLightbox('map')} className="absolute top-2 right-2 bg-white/90 hover:bg-white text-neutral-700 p-1.5 rounded-full shadow-md"><Maximize2 className="w-5 h-5" /></button>
      </div>
      <div>
        <h3 className="font-semibold text-lg flex items-center gap-2"><MapPin className="w-5 h-5 text-primary-600" /> Location Intelligence</h3>
        <div className="mt-2 space-y-1 text-sm"><p className="font-medium">{locationString}</p>
          <div className="flex items-center gap-2 text-xs text-neutral-500"><Clock className="w-3 h-3" /><span>{travelToBypass} mins to Northern Bypass</span></div>
          <div className="flex items-center gap-2 text-xs text-neutral-500"><Navigation className="w-3 h-3" /><span>{travelToCBD} mins to Kampala CBD</span></div>
        </div>
      </div>
      {nextSlot && <div className="bg-primary-50 border border-primary-100 rounded-xl p-4">
        <div className="text-xs text-primary-700 font-medium uppercase tracking-wide">Next Inspection</div>
        <div className="text-lg font-bold text-primary-900 mt-1">{nextSlot.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })}</div>
        {remainingSlots !== null && <div className="text-xs text-primary-600 mt-1">{remainingSlots} inspection slot{remainingSlots !== 1 ? 's' : ''} remaining</div>}
        <button onClick={() => document.getElementById('book-tour-section')?.scrollIntoView({ behavior: 'smooth' })} className="mt-3 w-full bg-white border border-primary-200 text-primary-700 py-1.5 rounded-lg text-sm font-semibold">Reserve Spot</button>
      </div>}
      <div><h4 className="text-sm font-semibold text-neutral-700 mb-2">Area Insights</h4>
        <div className="grid grid-cols-2 gap-3">
          {insights.floodRisk && <InsightCard icon={Droplets} label="Flood Risk" value={insights.floodRisk} tone="green" />}
          {insights.roadAccess && <InsightCard icon={Car} label="Road Access" value={insights.roadAccess} tone="blue" />}
          {insights.security && <InsightCard icon={Shield} label="Security" value={insights.security} tone="amber" />}
          {insights.power && <InsightCard icon={Zap} label="Power" value={insights.power} tone="purple" />}
          {insights.internet && <InsightCard icon={Wifi} label="Internet" value={insights.internet} tone="blue" />}
          {insights.water && <InsightCard icon={Droplet} label="Water" value={insights.water} tone="green" />}
        </div>
      </div>
      <div className="flex flex-wrap gap-2 pt-2">
        <button onClick={() => window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium"><Navigation className="w-4 h-4" /> Directions</button>
        <button onClick={() => openLightbox('streetview')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium"><Map className="w-4 h-4" /> Street View</button>
        <button onClick={() => openLightbox('map')} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium"><Maximize2 className="w-4 h-4" /> Full Map</button>
      </div>
    </div>
  );
};
