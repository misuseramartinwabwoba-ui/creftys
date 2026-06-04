import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Search, BedDouble, Bath, Ruler, Landmark,
  ShieldCheck, Sparkles, Home, Info, Wallet,
  TrendingUp, Star
} from 'lucide-react';
import heroBg from '../../assets/hero.webp';
import { INTENTS, PROPERTY_TYPES } from '../../features/search/config/propertyTypes';
import { LAND_TENURES, CURRENCIES } from '../../features/search/config/landTenures';
import { QUICK_SEARCHES } from '../../features/search/config/quickSearches';
import { TRENDING_SEARCHES } from '../../features/search/config/trendingSearches';

export function HeroSection() {
  const navigate = useNavigate();
  const [intent, setIntent] = useState('');
  const [propType, setPropType] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [beds, setBeds] = useState('');
  const [baths, setBaths] = useState('');
  const [landSize, setLandSize] = useState('');
  const [landTenure, setLandTenure] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currency, setCurrency] = useState('UGX');
  const [activeTip, setActiveTip] = useState('');

  const isLand = propType === 'LAND' || propType === 'FARM_LAND';
  const showHomeFilters = !propType || propType === 'HOUSE' || propType === 'APARTMENT';
  const selectedTenure = LAND_TENURES.find(t => t.value === landTenure);
  const selectedCurrency = CURRENCIES.find(c => c.value === currency);

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (intent) params.set('intent', intent);
    if (propType) params.set('type', propType);
    if (beds) params.set('beds', beds);
    if (baths) params.set('baths', baths);
    if (landSize) params.set('landSize', landSize);
    if (landTenure) params.set('tenure', landTenure);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (currency !== 'UGX') params.set('currency', currency);
    navigate(`/search?${params.toString()}`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSearch();
  };

  return (
    <section className="relative min-h-[620px] md:min-h-[720px] flex items-center overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <img src={heroBg} alt="Uganda property" className="w-full h-full object-cover scale-105 motion-safe:animate-[pulse_30s_ease-in-out_infinite_alternate]" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/88 via-slate-950/72 to-slate-950/92" />
        <div className="absolute top-0 right-0 w-[700px] h-[700px] bg-blue-600/15 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4" />
      </div>

      <div className="relative w-full max-w-5xl mx-auto px-4 py-20 md:py-28">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-xs font-medium text-white/90 mb-6">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            Uganda&apos;s Most Trusted Property Platform
          </div>
          <h1 className="text-[2.75rem] md:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-white leading-[1.05] mb-5">
            Find Your
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
              Perfect Property
            </span>
            in Uganda
          </h1>
          <p className="text-slate-300 text-base md:text-lg max-w-2xl mx-auto font-light">
            Verified listings. Land title guidance. Soil-truth location data. No ghosts.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5 text-xs text-slate-400 mt-4">
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full" />Verified titles</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-blue-400 rounded-full" />No ghost listings</span>
            <span className="flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-amber-400 rounded-full" />Soil-truth data</span>
            <span className="text-slate-500">12,400+ active listings</span>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative bg-white/90 backdrop-blur-2xl rounded-[36px] shadow-[0_35px_100px_-25px_rgba(0,0,0,0.5)] border border-white/25 p-2">
            <div className="bg-white rounded-[32px] p-6 md:p-8">

              {/* Popular neighborhoods */}
              <div className="mb-5">
                <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider mb-2.5">Popular neighborhoods</p>
                <div className="flex flex-wrap gap-2">
                  {QUICK_SEARCHES.map(q => (
                    <button key={q.label} onClick={() => navigate(q.to)}
                      className="px-4 py-2 bg-slate-50 border border-slate-200 rounded-full text-xs font-medium text-slate-600 hover:bg-slate-100 hover:border-slate-300 transition">
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Intent toggle */}
              <div className="flex items-center justify-between mb-5">
                <div className="inline-flex bg-slate-100 rounded-2xl p-1">
                  {INTENTS.map(i => (
                    <button key={i.value} onClick={() => setIntent(i.value)}
                      className={`px-6 py-2.5 text-sm font-semibold rounded-xl transition-all duration-200 ${
                        intent === i.value ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'text-slate-600 hover:text-slate-900'
                      }`}>
                      {i.label}
                    </button>
                  ))}
                </div>
                <div className="hidden md:flex items-center gap-2 text-xs text-slate-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  All listings verified
                </div>
              </div>

              {/* Search + Type + Currency + CTA */}
              <div className="flex flex-col md:flex-row gap-3 mb-5">
                <div className="relative flex-[2]">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <input type="text" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} onKeyDown={handleKeyDown}
                    placeholder="Search by neighborhood, town, or landmark... e.g. Najjera, Kololo"
                    className="w-full h-[52px] bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 text-sm font-medium text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition" />
                </div>
                <div className="relative">
                  <select value={propType} onChange={e => setPropType(e.target.value)}
                    className="w-full md:w-[150px] h-[52px] appearance-none bg-slate-50 border border-slate-200 rounded-2xl pl-4 pr-10 text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition cursor-pointer">
                    {PROPERTY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                  <Home className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
                {/* Currency selector */}
                <div className="relative">
                  <select value={currency} onChange={e => setCurrency(e.target.value)}
                    className="w-full md:w-[90px] h-[52px] appearance-none bg-slate-50 border border-slate-200 rounded-2xl pl-4 pr-8 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition cursor-pointer">
                    {CURRENCIES.map(c => <option key={c.value} value={c.value}>{c.symbol} {c.value}</option>)}
                  </select>
                </div>
                <button onClick={handleSearch}
                  className="h-[52px] px-8 bg-slate-900 hover:bg-black text-white rounded-2xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2.5 shadow-lg shadow-slate-900/25 hover:shadow-xl hover:shadow-slate-900/30 hover:-translate-y-0.5 active:translate-y-0">
                  <Search className="w-4 h-4" /> Search
                </button>
              </div>

              {/* Contextual filters */}
              <div className="flex flex-wrap items-center gap-4 pb-3">
                {showHomeFilters && (
                  <>
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5 text-slate-600"><BedDouble className="w-4 h-4" /><span className="text-xs font-medium">Beds</span></div>
                      <div className="flex gap-1">
                        {['1','2','3','4','5+'].map(b => (
                          <button key={b} onClick={() => setBeds(beds === b ? '' : b)}
                            className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all ${beds === b ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{b}</button>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5 text-slate-600"><Bath className="w-4 h-4" /><span className="text-xs font-medium">Baths</span></div>
                      <div className="flex gap-1">
                        {['1','2','3','4+'].map(b => (
                          <button key={b} onClick={() => setBaths(baths === b ? '' : b)}
                            className={`w-9 h-9 rounded-xl text-xs font-semibold transition-all ${baths === b ? 'bg-slate-900 text-white shadow-md' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}`}>{b}</button>
                        ))}
                      </div>
                    </div>
                  </>
                )}
                {isLand && (
                  <>
                    <div className="flex items-center gap-2">
                      <Ruler className="w-4 h-4 text-slate-400" />
                      <select value={landSize} onChange={e => setLandSize(e.target.value)}
                        className="h-9 bg-slate-50 border border-slate-200 rounded-xl px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer">
                        <option value="">Any Size</option>
                        <option value="50x50">50×50 ft</option>
                        <option value="50x100">50×100 ft</option>
                        <option value="100x100">100×100 ft</option>
                        <option value="half-acre">&frac12; Acre</option>
                        <option value="one-acre">1 Acre</option>
                        <option value="two-acres">2+ Acres</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-2 relative">
                      <Landmark className="w-4 h-4 text-slate-400" />
                      <select value={landTenure} onChange={e => setLandTenure(e.target.value)}
                        className="h-9 bg-slate-50 border border-slate-200 rounded-xl px-3 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-slate-900 cursor-pointer">
                        {LAND_TENURES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                      </select>
                      {selectedTenure?.tip && (
                        <button onClick={() => setActiveTip(activeTip === landTenure ? '' : landTenure)}
                          className="text-slate-400 hover:text-slate-600 transition" aria-label="Tenure info"><Info className="w-4 h-4" /></button>
                      )}
                      {activeTip === landTenure && selectedTenure?.tip && (
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-80 bg-slate-900 text-white text-xs rounded-2xl p-5 shadow-2xl z-50">
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 rotate-45" />
                          <div className="flex items-center gap-2 mb-2"><Landmark className="w-4 h-4 text-emerald-400" /><span className="font-semibold text-sm">{selectedTenure.label}</span></div>
                          <p className="text-slate-300 leading-relaxed">{selectedTenure.tip}</p>
                          <div className="mt-2 pt-2 border-t border-slate-700 text-[10px] text-slate-500">
                            {landTenure === 'MAILO' || landTenure === 'FREEHOLD' ? '✓ Comes with land title' : landTenure === 'LEASEHOLD' ? '✓ Has lease title' : '⚠ Agreement only — no land title'}
                          </div>
                          <button onClick={() => setActiveTip('')} className="absolute top-3 right-3 text-slate-500 hover:text-white text-lg leading-none">&times;</button>
                        </div>
                      )}
                    </div>
                  </>
                )}
                <div className="flex items-center gap-2 ml-auto">
                  <Wallet className="w-4 h-4 text-slate-400 hidden lg:block" />
                  <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 h-9">
                    <span className="text-[10px] text-slate-400 mr-1.5 font-medium">{selectedCurrency?.symbol || 'USh'}</span>
                    <input type="text" value={minPrice} onChange={e => setMinPrice(e.target.value)}
                      placeholder="Min" className="w-20 bg-transparent text-xs font-medium outline-none placeholder-slate-400" />
                  </div>
                  <span className="text-slate-300 text-xs">&mdash;</span>
                  <div className="flex items-center bg-slate-50 border border-slate-200 rounded-xl px-3 h-9">
                    <span className="text-[10px] text-slate-400 mr-1.5 font-medium">{selectedCurrency?.symbol || 'USh'}</span>
                    <input type="text" value={maxPrice} onChange={e => setMaxPrice(e.target.value)}
                      placeholder="Max" className="w-20 bg-transparent text-xs font-medium outline-none placeholder-slate-400" />
                  </div>
                </div>
              </div>

              {/* Trending */}
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="w-3.5 h-3.5 text-amber-500" />
                  <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">Trending now</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {TRENDING_SEARCHES.map(t => (
                    <button key={t.label} onClick={() => navigate(t.to)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-full text-xs font-medium text-amber-700 hover:bg-amber-100 transition">
                      <Star className="w-3 h-3" /> {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes pulse { 0%,100% { transform:scale(1.05) } 50% { transform:scale(1.08) } }`}</style>
    </section>
  );
}
