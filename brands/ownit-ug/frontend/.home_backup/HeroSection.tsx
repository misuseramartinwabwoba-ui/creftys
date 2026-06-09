import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sparkles, MapPin, Navigation, TrendingUp, Home, Building2, Briefcase, ChevronRight, Shield, Users, FileCheck, Headphones } from 'lucide-react';
import heroBg from '../../assets/hero.webp';
import { MoreFiltersSheet } from './MoreFiltersSheet';

const TRUST_BADGES = [
  { icon: Shield, label: 'Verified Listings' },
  { icon: Users, label: 'Verified Professionals' },
  { icon: TrendingUp, label: 'Property Intelligence' },
  { icon: FileCheck, label: 'Buyer Protection' },
];

const INTENTS = [
  { value: 'BUY', label: 'Buy Property', icon: Home },
  { value: 'RENT', label: 'Rent Property', icon: Building2 },
  { value: 'INVEST', label: 'Invest', icon: Briefcase },
];

const POPULAR_NEARBY = ['Kampala', 'Entebbe', 'Jinja', 'Mukono'];

export function HeroSection() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [intent, setIntent] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [userLocation, setUserLocation] = useState<string | null>(null);
  const [nearbyActive, setNearbyActive] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation(`${position.coords.latitude},${position.coords.longitude}`);
          setNearbyActive(true);
        },
        () => console.log("Location denied")
      );
    }
  }, []);

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (intent) params.set('intent', intent);
    if (nearbyActive && userLocation) params.set('near', userLocation);
    navigate(`/search?${params.toString()}`);
  };

  const handleNearby = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const coords = `${position.coords.latitude},${position.coords.longitude}`;
          setUserLocation(coords);
          setNearbyActive(true);
          navigate(`/search?near=${coords}`);
        },
        () => alert("Please enable location to see properties near you")
      );
    } else {
      alert("Geolocation not supported");
    }
  };

  const handlePopularNearby = (place: string) => navigate(`/search?q=${encodeURIComponent(place)}`);

  return (
    <section className="relative min-h-[580px] md:min-h-[620px] flex items-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        {!imageLoaded && <div className="absolute inset-0 bg-slate-800 animate-pulse" />}
        <img src={heroBg} alt="Uganda property" className="w-full h-full object-cover" onLoad={() => setImageLoaded(true)} />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/70 via-blue-900/50 to-slate-900/70" />
        <div className="absolute inset-0 [background:radial-gradient(circle_at_top,rgba(59,130,246,0.25),transparent_60%)]" />
      </div>

      <div className="relative w-full max-w-5xl mx-auto px-4 py-10 md:py-6">
        <div className="text-center mb-6 md:mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium text-white/90 mb-4">
            <Sparkles className="w-3 h-3 text-amber-300" />
            Uganda's Trusted Property Gateway
          </div>
          <h1 className="text-2xl md:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight mb-3">
            Find Property In Uganda With <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">Confidence</span>
          </h1>
          <div className="flex flex-wrap justify-center gap-3 mb-4">
            {TRUST_BADGES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <span key={idx} className="flex items-center gap-1 text-xs text-white/80 bg-white/5 px-3 py-1 rounded-full">
                  <Icon className="w-3 h-3" /> {item.label}
                </span>
              );
            })}
          </div>
        </div>

        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-xl border border-white/20 p-2">
            <div className="flex items-center gap-2 bg-white rounded-xl px-4 h-12">
              <Search className="w-5 h-5 text-slate-400 shrink-0" />
              <input type="text" placeholder="Search homes, land, rentals & investments..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-transparent text-slate-700 font-medium outline-none placeholder-slate-400 text-sm" />
            </div>
            <div className="flex overflow-x-auto gap-2 py-3 px-1 no-scrollbar">
              {INTENTS.map((item) => {
                const Icon = item.icon;
                return (
                  <button key={item.value} type="button" onClick={() => setIntent(item.value === intent ? '' : item.value)} className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition ${intent === item.value ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
                    <Icon className="w-4 h-4" /> {item.label}
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center gap-2 py-2 border-t border-slate-100">
              <button type="button" onClick={handleNearby} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-blue-600 text-white"><Navigation className="w-3 h-3" /> Near me</button>
              {POPULAR_NEARBY.map(place => (
                <button key={place} type="button" onClick={() => handlePopularNearby(place)} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200"><MapPin className="w-3 h-3" /> {place}</button>
              ))}
              <button type="button" onClick={() => setFiltersOpen(true)} className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 ml-auto">More filters <ChevronRight className="w-3 h-3" /></button>
            </div>
            <button type="submit" className="w-full mt-2 bg-slate-900 text-white py-2.5 rounded-xl font-semibold text-sm hover:bg-slate-800 transition">Search</button>
          </div>
        </form>
        <div className="flex flex-wrap justify-center gap-4 text-[11px] text-slate-400 mt-6">
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />Verified listings</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />Clean titles</span>
          <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />Transparent pricing</span>
        </div>
      </div>
      <MoreFiltersSheet open={filtersOpen} onClose={() => setFiltersOpen(false)} />
    </section>
  );
}
