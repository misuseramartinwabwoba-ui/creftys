import { useNavigate } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';

export const PropertyCard = ({ property }: { property: any }) => {
  const navigate = useNavigate();
  const formatValue = (val: number | null | undefined) => val ?? 0;

  return (
    <div onClick={() => navigate(`/property/${property.id}`)} className="bg-white rounded-xl shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition group">
      <div className="relative h-48 overflow-hidden">
        <img src={property.images?.[0] || '/placeholder.jpg'} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
        {property.isHotDeal && <span className="absolute top-2 left-2 bg-red-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">Hot Deal</span>}
        <button className="absolute top-2 right-2 bg-white/80 p-1 rounded-full hover:bg-white transition"><Heart className="w-3.5 h-3.5 text-gray-700" /></button>
      </div>
      <div className="p-3">
        <h3 className="font-semibold text-gray-900 text-sm line-clamp-1">{property.title}</h3>
        <div className="flex items-center gap-1 text-gray-500 text-xs mt-0.5"><MapPin size={12} /> {property.location}</div>
        <div className="flex justify-between items-center mt-2">
          <span className="text-lg font-bold text-blue-600">{property.currency === 'UGX' ? 'UGX ' : '$ '}{property.price.toLocaleString()}</span>
          <div className="flex gap-2 text-xs text-gray-500">
            <span>{formatValue(property.bedrooms)} bds</span>
            <span>{formatValue(property.bathrooms)} ba</span>
            <span>{formatValue(property.area)} sqm</span>
          </div>
        </div>
        <button className="mt-3 w-full py-1.5 text-xs border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium">View Details</button>
      </div>
    </div>
  );
};
