import { useParams } from 'react-router-dom';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { MessageCircle, MapPin, Star, Wifi, UtensilsCrossed, Shield, Calendar, User, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

// Mock data matching the listing IDs – replace with API call later
const staysDetail: Record<string, any> = {
  'short-1': {
    title: 'Cozy Apartment in Kololo',
    district: 'Kololo',
    pricePerNight: 150000,
    rating: 4.8,
    reviews: 24,
    images: [
      'https://picsum.photos/seed/kololo-apt/800/600',
      'https://picsum.photos/seed/kololo-apt-2/800/600',
      'https://picsum.photos/seed/kololo-apt-3/800/600',
    ],
    host: { name: 'Alice N.', phone: '+256700000001', avatar: 'A' },
    description:
      'A charming one‑bedroom apartment in the heart of Kololo, perfect for business travellers and couples. Enjoy fast Wi‑Fi, a fully equipped kitchen, and 24/7 security.',
    amenities: ['Wi‑Fi', 'Kitchen', 'Security', 'Parking', 'Hot water'],
    maxGuests: 2,
    bedrooms: 1,
    beds: 1,
    baths: 1,
    checkIn: '2:00 PM',
    checkOut: '11:00 AM',
    rules: ['No smoking', 'No parties', 'Quiet hours after 10 PM'],
  },
  'short-2': {
    title: 'Lakeview Villa in Entebbe',
    district: 'Entebbe',
    pricePerNight: 280000,
    rating: 4.9,
    reviews: 42,
    images: [
      'https://picsum.photos/seed/entebbe-villa/800/600',
      'https://picsum.photos/seed/entebbe-villa-2/800/600',
    ],
    host: { name: 'David L.', phone: '+256700000002', avatar: 'D' },
    description: 'Wake up to stunning lake views in this private villa. Features a swimming pool, garden, and direct access to the lake. Ideal for families.',
    amenities: ['Wi‑Fi', 'Pool', 'Garden', 'Kitchen', 'Parking'],
    maxGuests: 6,
    bedrooms: 3,
    beds: 4,
    baths: 2,
    checkIn: '1:00 PM',
    checkOut: '10:00 AM',
    rules: ['No pets', 'No events'],
  },
  // fallback
  default: {
    title: 'Short Stay',
    district: '',
    pricePerNight: 0,
    rating: 0,
    reviews: 0,
    images: ['https://picsum.photos/800/600'],
    host: { name: 'Host', phone: '', avatar: 'H' },
    description: '',
    amenities: [],
    maxGuests: 1,
    bedrooms: 0,
    beds: 1,
    baths: 1,
    checkIn: '',
    checkOut: '',
    rules: [],
  },
};

const amenityIcons: Record<string, React.ReactNode> = {
  'Wi‑Fi': <Wifi className="w-4 h-4" />,
  Kitchen: <UtensilsCrossed className="w-4 h-4" />,
  Security: <Shield className="w-4 h-4" />,
  Pool: <UtensilsCrossed className="w-4 h-4" />,
  Garden: <UtensilsCrossed className="w-4 h-4" />,
  Parking: <UtensilsCrossed className="w-4 h-4" />,
  'Hot water': <UtensilsCrossed className="w-4 h-4" />,
};

export default function ShortStayDetail() {
  const { id } = useParams<{ id: string }>();
  const data = staysDetail[id ?? ''] || staysDetail.default;
  const [activeImg, setActiveImg] = useState(0);

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Image gallery */}
      <div className="relative mb-6">
        <div className="relative h-64 sm:h-96 bg-slate-100 rounded-xl overflow-hidden">
          <img src={data.images[activeImg]} alt={data.title} className="w-full h-full object-cover" />
          {data.images.length > 1 && (
            <>
              <button
                onClick={() => setActiveImg((p) => (p === 0 ? data.images.length - 1 : p - 1))}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => setActiveImg((p) => (p === data.images.length - 1 ? 0 : p + 1))}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/80 p-2 rounded-full hover:bg-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 bg-black/60 text-white text-xs px-3 py-1 rounded-full">
                {activeImg + 1} / {data.images.length}
              </div>
            </>
          )}
        </div>
        {data.images.length > 1 && (
          <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
            {data.images.map((img: string, i: number) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`w-20 h-16 rounded-lg overflow-hidden border-2 shrink-0 ${i === activeImg ? 'border-[#1A56DB]' : 'border-transparent'}`}
              >
                <img src={img} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">{data.title}</h1>
            <p className="flex items-center gap-1 text-slate-500 mt-1">
              <MapPin className="w-4 h-4" /> {data.district}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
              <span className="font-medium">{data.rating}</span>
              <span className="text-slate-500">· {data.reviews} reviews</span>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold mb-3">About this place</h2>
            <p className="text-slate-700">{data.description}</p>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold mb-3">Where you'll sleep</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="border rounded-lg p-4">
                <p className="font-medium">{data.bedrooms > 0 ? `${data.bedrooms} bedroom${data.bedrooms > 1 ? 's' : ''}` : 'Studio'}</p>
                <p className="text-sm text-slate-500">{data.beds} bed{data.beds > 1 ? 's' : ''}</p>
              </div>
              <div className="border rounded-lg p-4">
                <p className="font-medium">{data.baths} bathroom{data.baths > 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold mb-3">Amenities</h2>
            <div className="grid grid-cols-2 gap-2">
              {data.amenities.map((item: string) => (
                <div key={item} className="flex items-center gap-2 text-sm text-slate-700">
                  <span className="text-[#1A56DB]">{amenityIcons[item] || '✓'}</span>
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-6">
            <h2 className="text-lg font-semibold mb-3">House rules</h2>
            <ul className="list-disc list-inside text-sm text-slate-700 space-y-1">
              {data.rules.map((rule: string) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          {/* Booking card */}
          <div className="border border-slate-200 rounded-xl p-5 sticky top-24">
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-2xl font-bold">UGX {data.pricePerNight.toLocaleString()}</span>
              <span className="text-slate-500">/ night</span>
            </div>

            <div className="border rounded-lg p-3 mb-4 flex items-center gap-3 text-sm text-slate-700">
              <Calendar className="w-4 h-4 text-slate-400" />
              <div>
                <p><span className="font-medium">Check‑in:</span> {data.checkIn}</p>
                <p><span className="font-medium">Check‑out:</span> {data.checkOut}</p>
              </div>
            </div>

            <a
              href={`https://wa.me/${data.host.phone}?text=Hi, I'm interested in booking ${data.title} from OwnIt UG Shorts`}
              target="_blank"
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 transition"
            >
              <MessageCircle className="w-5 h-5" /> Book via WhatsApp
            </a>
          </div>

          {/* Host card */}
          <div className="border border-slate-200 rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Hosted by</h3>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#1A56DB] text-white flex items-center justify-center font-bold">
                {data.host.avatar}
              </div>
              <p className="font-medium">{data.host.name}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}