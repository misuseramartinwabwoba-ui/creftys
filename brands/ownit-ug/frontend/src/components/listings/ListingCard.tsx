import { Heart, MapPin } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthProvider';

interface ListingCardProps {
  property: any;
  showTrustBadge?: boolean;
  viewMode?: 'grid' | 'list';
}

export function ListingCard({ property, showTrustBadge = false, viewMode = 'grid' }: ListingCardProps) {
  const navigate = useNavigate();
  const { user, saveProperty, unsaveProperty, savedPropertyIds } = useAuth();
  const isSaved = savedPropertyIds.includes(property.id);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSaved) {
      unsaveProperty(property.id);
    } else {
      saveProperty(property.id);
    }
  };

  const trustScore = property.trustScore || 85;
  const trustColor = trustScore >= 90 ? 'bg-green-100 text-green-700' : trustScore >= 70 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700';

  return (
    <div
      onClick={() => navigate(`/property/${property.id}`)}
      className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition group"
    >
      <div className="relative h-56 overflow-hidden">
        <img
          src={property.images?.[0] || 'https://placehold.co/600x400'}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
          loading="lazy"
        />
        {property.isHotDeal && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">Hot Deal</span>
        )}
        <button
          onClick={handleSave}
          className="absolute top-3 right-3 bg-white/80 p-1.5 rounded-full hover:bg-white transition"
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-red-500 text-red-500' : 'text-gray-700'}`} />
        </button>
        {showTrustBadge && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
            Trust Score {trustScore}
          </div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
        <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
          <MapPin size={14} /> {property.location}
        </div>
        <div className="flex justify-between items-center mt-3">
          <span className="text-xl font-bold text-blue-600">
            {property.currency === 'UGX' ? 'UGX ' : '$ '}
            {property.price.toLocaleString()}
          </span>
          <div className="flex gap-2 text-sm text-gray-500">
            <span>{property.bedrooms || 0} bds</span>
            <span>{property.bathrooms || 0} ba</span>
            <span>{property.area || 0} sqm</span>
          </div>
        </div>
        {showTrustBadge && (
          <div className={`mt-2 text-xs font-medium px-2 py-1 rounded-full inline-block ${trustColor}`}>
            Verification: {trustScore >= 90 ? 'High' : trustScore >= 70 ? 'Medium' : 'Low'}
          </div>
        )}
        <button className="mt-4 w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium">
          View Details
        </button>
      </div>
    </div>
  );
}

export default ListingCard;
