import { Ruler, FileCheck, MapPin, History, FileText } from 'lucide-react';

export const ParcelIntelligence = ({ parcels }: { parcels?: any[] }) => {
  const p = parcels?.[0];
  if (!p) return null;
  return (
    <div className="bg-white rounded-xl border p-5 space-y-3">
      <h3 className="text-lg font-semibold flex items-center gap-2"><MapPin className="w-5 h-5 text-primary-600" /> Parcel intelligence</h3>
      <div className="grid grid-cols-2 gap-3 text-sm">
        {p.landArea && <div className="flex items-center gap-2"><Ruler className="w-4 h-4 text-neutral-500" /> Size: <span className="font-medium">{p.landArea} sqm</span></div>}
        {p.titleStatus && <div className="flex items-center gap-2"><FileCheck className="w-4 h-4 text-neutral-500" /> Title: <span className="font-medium">{p.titleStatus}</span></div>}
        {p.boundaryConfidence && <div className="flex items-center gap-2"><History className="w-4 h-4 text-neutral-500" /> Boundary: <span className="font-medium">{p.boundaryConfidence}</span></div>}
        {p.surveyAvailable !== undefined && <div className="flex items-center gap-2"><FileText className="w-4 h-4 text-neutral-500" /> Survey: <span className="font-medium">{p.surveyAvailable ? 'Available' : 'On request'}</span></div>}
      </div>
    </div>
  );
};
