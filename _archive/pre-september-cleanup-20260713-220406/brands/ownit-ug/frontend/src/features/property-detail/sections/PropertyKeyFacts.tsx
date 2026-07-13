import { BedDouble, Bath, Home, MapPin, BadgeCheck, Star, Ruler } from 'lucide-react';

const KeyFact = ({ icon: Icon, label, value }: any) => {
  if (value == null || value === '') return null;
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="w-4 h-4 text-primary-600" />
      <span className="text-neutral-600">{label}:</span>
      <span className="font-semibold text-neutral-900">{value}</span>
    </div>
  );
};

const TrustScoreBadge = ({ score }: { score: number }) => {
  if (score == null) return null;
  let color = "bg-gray-500", label = "Fair";
  if (score >= 90) { color = "bg-green-600"; label = "Excellent"; }
  else if (score >= 80) { color = "bg-green-500"; label = "Very Good"; }
  else if (score >= 70) { color = "bg-yellow-500"; label = "Good"; }
  else if (score >= 60) { color = "bg-orange-500"; label = "Fair"; }
  else { color = "bg-red-500"; label = "Needs Review"; }
  return (
    <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-white text-xs font-semibold ${color}`}>
      <Star className="w-3 h-3 fill-white" />
      <span>{score}%</span>
      <span className="ml-1 opacity-90">{label}</span>
    </div>
  );
};

export const PropertyKeyFacts = ({ property, tenureType, isVerified, trustScore }: any) => {
  const landArea = property.landArea ?? property.parcels?.[0]?.landArea;
  const builtArea = property.builtUpArea ?? property.area;
  const showTenure = tenureType && tenureType !== 'Unknown';
  return (
    <div className="flex flex-wrap gap-4 border-b pb-4">
      <KeyFact icon={BedDouble} label="Beds" value={property.bedrooms} />
      <KeyFact icon={Bath} label="Baths" value={property.bathrooms} />
      {landArea && <KeyFact icon={Ruler} label="Parcel size" value={`${landArea} sqm`} />}
      {builtArea && <KeyFact icon={Home} label="Built area" value={`${builtArea} sqm`} />}
      {showTenure && <KeyFact icon={MapPin} label="Tenure" value={tenureType} />}
      {isVerified && <div className="flex items-center gap-1 text-green-600 text-sm"><BadgeCheck className="w-4 h-4" /> Verified Title</div>}
      {trustScore != null && <TrustScoreBadge score={trustScore} />}
    </div>
  );
};
