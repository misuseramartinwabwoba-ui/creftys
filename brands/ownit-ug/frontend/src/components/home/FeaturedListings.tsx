import { SkeletonCard } from "../ui/SkeletonCard";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { mockProperties } from '../../services/mockData';

export const FeaturedListings = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/properties')
      .then(res => res.json())
      .then(data => {
        if (data && data.data && data.data.length) {
          setProperties(data.data.slice(0, 6));
        } else {
          setProperties(mockProperties.slice(0, 6));
        }
        setLoading(false);
      })
      .catch(() => {
        setProperties(mockProperties.slice(0, 6));
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center py-10">Loading featured properties...</div>;
  if (properties.length === 0) return <div className="text-center py-10">No properties found.</div>;

  return (
    <section className="py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900">Featured Properties</h2>
          <p className="text-gray-600 mt-2">Handpicked for you</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property: any) => (
            <div
              key={property.id}
              onClick={() => navigate(`/property/${property.id}`)}
              className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer hover:shadow-xl transition group"
            >
              <div className="relative h-56 overflow-hidden">
                <img src={property.images?.[0] || 'https://placehold.co/600x400'} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                {property.isHotDeal && <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">Hot Deal</span>}
                <button className="absolute top-3 right-3 bg-white/80 p-1.5 rounded-full hover:bg-white transition"><Heart className="w-4 h-4 text-gray-700" /></button>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 line-clamp-1">{property.title}</h3>
                <div className="flex items-center gap-1 text-gray-500 text-sm mt-1"><MapPin size={14} /> {property.location}</div>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-xl font-bold text-blue-600">{property.currency === 'UGX' ? 'UGX ' : '$ '}{property.price.toLocaleString()}</span>
                  <div className="flex gap-2 text-sm text-gray-500"><span>{property.bedrooms || 0} bds</span><span>{property.bathrooms || 0} ba</span><span>{property.area || 0} sqm</span></div>
                </div>
                <button className="mt-4 w-full py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition font-medium">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
