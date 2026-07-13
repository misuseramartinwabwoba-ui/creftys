import { useNavigate } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { MapPin, Star, Wifi, UtensilsCrossed, Shield } from 'lucide-react';

// Temporary mock data – replace with API call later
const shortStays = [
  {
    id: 'short-1',
    title: 'Cozy Apartment in Kololo',
    district: 'Kololo',
    pricePerNight: 150000,
    rating: 4.8,
    reviews: 24,
    image: 'https://picsum.photos/seed/kololo-apt/400/300',
    amenities: ['Wi‑Fi', 'Kitchen', 'Security'],
  },
  {
    id: 'short-2',
    title: 'Lakeview Villa in Entebbe',
    district: 'Entebbe',
    pricePerNight: 280000,
    rating: 4.9,
    reviews: 42,
    image: 'https://picsum.photos/seed/entebbe-villa/400/300',
    amenities: ['Wi‑Fi', 'Pool', 'Garden'],
  },
  {
    id: 'short-3',
    title: 'Modern Flat in Muyenga',
    district: 'Muyenga',
    pricePerNight: 120000,
    rating: 4.6,
    reviews: 12,
    image: 'https://picsum.photos/seed/muyenga-flat/400/300',
    amenities: ['Wi‑Fi', 'Parking'],
  },
  {
    id: 'short-4',
    title: 'Garden Cottage in Munyonyo',
    district: 'Munyonyo',
    pricePerNight: 320000,
    rating: 4.95,
    reviews: 67,
    image: 'https://picsum.photos/seed/munyonyo-cottage/400/300',
    amenities: ['Wi‑Fi', 'Kitchen', 'Garden', 'Security'],
  },
];

const amenityIcons: Record<string, React.ReactNode> = {
  'Wi‑Fi': <Wifi className="w-3 h-3" />,
  Kitchen: <UtensilsCrossed className="w-3 h-3" />,
  Security: <Shield className="w-3 h-3" />,
  Pool: <UtensilsCrossed className="w-3 h-3" />,
  Garden: <UtensilsCrossed className="w-3 h-3" />,
  Parking: <UtensilsCrossed className="w-3 h-3" />,
};

export default function Shorts() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">OwnIt UG Shorts</h1>
        <p className="text-slate-500 mt-1">Short‑term stays across Uganda – book instantly via WhatsApp.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {shortStays.map((stay) => (
          <div
            key={stay.id}
            onClick={() => navigate(`/shorts/${stay.id}`)}
            className="group bg-white rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 cursor-pointer overflow-hidden"
          >
            <div className="relative h-48 bg-slate-100 overflow-hidden">
              <img
                src={stay.image}
                alt={stay.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur rounded-full px-2 py-0.5 text-xs font-medium text-slate-700">
                Short Stay
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-start justify-between">
                <h3 className="font-semibold text-slate-900">{stay.title}</h3>
                <div className="flex items-center gap-1 text-sm">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-medium">{stay.rating}</span>
                  <span className="text-slate-400">({stay.reviews})</span>
                </div>
              </div>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5" /> {stay.district}
              </p>
              <div className="flex items-center gap-2 mt-2">
                {stay.amenities.slice(0, 3).map((a) => (
                  <span key={a} className="text-xs text-slate-500 flex items-center gap-1">
                    {amenityIcons[a] || null} {a}
                  </span>
                ))}
              </div>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-lg font-bold text-slate-900">
                  UGX {stay.pricePerNight.toLocaleString()}
                </span>
                <span className="text-sm text-slate-500">/ night</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}