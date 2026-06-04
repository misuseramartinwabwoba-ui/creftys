import { CheckCircle, Zap, Droplets, Shield, Car } from 'lucide-react';

export const PropertyAmenities = ({ property }: { property: any }) => {
  const features = property.features || [];
  const utilities = property.utilities || {};
  if (features.length === 0 && Object.keys(utilities).length === 0) return null;
  return (
    <>
      {features.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-2">Features & Amenities</h3>
          <div className="grid grid-cols-2 gap-2">
            {features.map((f: string) => (
              <div key={f} className="flex items-center gap-2 text-sm"><CheckCircle className="w-4 h-4 text-green-600" />{f}</div>
            ))}
          </div>
        </div>
      )}
      {Object.keys(utilities).length > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
          <h3 className="font-semibold mb-2 flex items-center gap-2"><Zap className="w-4 h-4 text-amber-600" />Utilities</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {utilities.electricity && <div><Zap className="w-3.5 h-3.5" /> {utilities.electricity}</div>}
            {utilities.water && <div><Droplets className="w-3.5 h-3.5" /> {utilities.water}</div>}
            {utilities.security && <div><Shield className="w-3.5 h-3.5" /> {utilities.security}</div>}
            {utilities.road && <div><Car className="w-3.5 h-3.5" /> {utilities.road}</div>}
          </div>
        </div>
      )}
    </>
  );
};
