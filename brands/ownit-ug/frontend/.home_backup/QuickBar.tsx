import { useNavigate } from 'react-router-dom';

const QUICK_SEARCHES = [
  { label: 'Kololo', to: '/search?location=Kololo' },
  { label: 'Kira', to: '/search?location=Kira' },
  { label: 'Ntinda', to: '/search?location=Ntinda' },
  { label: 'Najjera', to: '/search?location=Najjera' },
  { label: 'Namugongo', to: '/search?location=Namugongo' },
  { label: 'Entebbe', to: '/search?location=Entebbe' },
];

const TRENDING_SEARCHES = [
  { label: 'Apartments for rent', to: '/search?type=APARTMENT&intent=RENT' },
  { label: 'Land for sale', to: '/search?type=LAND&intent=SALE' },
  { label: 'Cheap houses', to: '/search?maxPrice=100000000' },
  { label: 'Gated community', to: '/search?amenity=gated' },
];

export const QuickBar = () => {
  const navigate = useNavigate();
  return (
    <div className="bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-wrap justify-center gap-2 mb-3">
          {QUICK_SEARCHES.map((q) => (
            <button key={q.label} onClick={() => navigate(q.to)} className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full text-sm font-medium text-gray-700 transition">
              {q.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {TRENDING_SEARCHES.map((t) => (
            <button key={t.label} onClick={() => navigate(t.to)} className="px-4 py-2 bg-amber-50 hover:bg-amber-100 rounded-full text-sm font-medium text-amber-700 transition">
              {t.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
