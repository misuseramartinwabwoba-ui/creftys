import { useState, useEffect, useMemo } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useSearchParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import {
  Search, MapPin, X, BedDouble, Bath, BadgeCheck, Camera, Loader2,
  Filter, Bookmark, BookmarkCheck, Navigation, Map, List, RotateCcw
} from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const API = '/api';

const DISTRICTS = ['Kampala','Wakiso','Mukono','Jinja','Mbale','Mbarara','Gulu','Lira','Entebbe','Masaka','Fort Portal','Hoima','Arua','Soroti','Tororo','Luwero'];

const PROPERTY_TYPES = [
  { value: '', label: 'All Types' }, { value: 'HOUSE', label: 'House' },
  { value: 'APARTMENT', label: 'Apartment' }, { value: 'LAND', label: 'Land' },
  { value: 'COMMERCIAL', label: 'Commercial' }, { value: 'OFFICE', label: 'Office' },
  { value: 'WAREHOUSE', label: 'Warehouse' }, { value: 'SHOP', label: 'Shop' },
];

const INTENTS = [
  { value: '', label: 'All' }, { value: 'FOR_SALE', label: 'Sale' },
  { value: 'FOR_RENT', label: 'Rent' }, { value: 'LEASE', label: 'Lease' },
];

const QUICK_CHIPS = [
  { label: 'Kampala', district: 'Kampala' }, { label: 'Wakiso', district: 'Wakiso' },
  { label: 'Mukono', district: 'Mukono' }, { label: 'Land', type: 'LAND' },
  { label: 'Houses', type: 'HOUSE' }, { label: 'Rent', intent: 'FOR_RENT' },
  { label: 'Sale', intent: 'FOR_SALE' }, { label: 'Verified', verified: true },
  { label: 'Instalments', installments: true },
];

function parseNaturalQuery(text: string) {
  const lower = text.toLowerCase();
  const result: any = {};

  // Bedrooms
  const bedMatch = lower.match(/(\d+)\s*(bed|br|bedroom)/);
  if (bedMatch) result.minBedrooms = bedMatch[1];

  // Price: "below 45m", "under 50 million", "less than 200m"
  const priceMatch = lower.match(/(below|under|less than|max)\s*([\d,.]+)\s*(m|million|k)/);
  if (priceMatch) {
    const amount = parseFloat(priceMatch[2].replace(/,/g, ''));
    const unit = priceMatch[3];
    if (unit === 'm' || unit === 'million') result.maxPrice = amount * 1000000;
    else if (unit === 'k') result.maxPrice = amount * 1000;
  }

  // Price: "above 50m", "from 100m"
  const minPriceMatch = lower.match(/(above|from|over|min)\s*([\d,.]+)\s*(m|million|k)/);
  if (minPriceMatch) {
    const amount = parseFloat(minPriceMatch[2].replace(/,/g, ''));
    const unit = minPriceMatch[3];
    if (unit === 'm' || unit === 'million') result.minPrice = amount * 1000000;
    else if (unit === 'k') result.minPrice = amount * 1000;
  }

  // Intent
  if (lower.includes('for sale') || lower.includes('buy') || lower.includes('buying')) result.intent = 'FOR_SALE';
  if (lower.includes('for rent') || lower.includes('rental') || lower.includes('renting')) result.intent = 'FOR_RENT';
  if (lower.includes('lease')) result.intent = 'LEASE';
  if (lower.includes('short stay') || lower.includes('airbnb')) result.intent = 'SHORT_STAY';

  // Property type
  if (lower.includes('house') || lower.includes('home') || lower.includes('bungalow')) result.type = 'HOUSE';
  if (lower.includes('apartment') || lower.includes('condo') || lower.includes('flat')) result.type = 'APARTMENT';
  if (lower.includes('land') || lower.includes('plot') || lower.includes('acre')) result.type = 'LAND';
  if (lower.includes('commercial') || lower.includes('shop') || lower.includes('office')) result.type = 'COMMERCIAL';
  if (lower.includes('farm') || lower.includes('agricultural')) result.type = 'FARM_LAND';

  // Location → district mapping
  const locations: Record<string, string> = {
    'kitende':'Wakiso','kiwatule':'Kampala','najjera':'Wakiso','kira':'Wakiso',
    'seeta':'Mukono','namugongo':'Wakiso','kyaliwajjala':'Wakiso','bweyogerere':'Wakiso',
    'seguku':'Wakiso','entebbe':'Wakiso','mukono':'Mukono','nansana':'Wakiso',
    'gayaza':'Wakiso','matugga':'Wakiso','kololo':'Kampala','bugolobi':'Kampala',
    'ntinda':'Kampala','muyenga':'Kampala','kawempe':'Kampala','bwaise':'Kampala',
    'rubaga':'Kampala','makindye':'Kampala','nakawa':'Kampala','kabalagala':'Kampala',
    'kansanga':'Kampala','munyonyo':'Kampala','lubowa':'Wakiso','kyengera':'Wakiso',
    'nsangi':'Wakiso','buloba':'Wakiso','kajjansi':'Wakiso','kireka':'Wakiso',
    'sonde':'Wakiso','bulindo':'Wakiso','kasangati':'Wakiso',
    'lugazi':'Buikwe','jinja':'Jinja','mbale':'Mbale','mbarara':'Mbarara',
    'gulu':'Gulu','lira':'Lira','arua':'Arua','soroti':'Soroti','tororo':'Tororo',
    'luwero':'Luwero','wobulenzi':'Luwero','nakasongola':'Nakasongola',
    'mityana':'Mityana','kayunga':'Kayunga','fort portal':'Kabarole','masaka':'Masaka',
  };
  for (const [place, district] of Object.entries(locations)) {
    if (lower.includes(place)) result.district = district;
  }

  // Road corridor matching
  const roads: Record<string, string> = {
    'bombo road': 'Bombo Road', 'bombo rd': 'Bombo Road',
    'entebbe road': 'Entebbe Road', 'entebbe rd': 'Entebbe Road',
    'jinja road': 'Jinja Road', 'jinja rd': 'Jinja Road',
    'gayaza road': 'Gayaza Road', 'gayaza rd': 'Gayaza Road',
    'hoima road': 'Hoima Road', 'hoima rd': 'Hoima Road',
    'northern bypass': 'Northern Bypass',
    'masaka road': 'Masaka Road', 'masaka rd': 'Masaka Road',
    'mityana road': 'Mityana Road', 'mityana rd': 'Mityana Road',
    'kampala-entebbe expressway': 'Entebbe Expressway',
    'gulu highway': 'Gulu Highway',
  };
  for (const [alias, road] of Object.entries(roads)) {
    if (lower.includes(alias)) result.roadQuery = road;
  }

  // Verified
  if (lower.includes('verified')) result.verifiedOnly = true;

  // Instalments
  if (lower.includes('installment') || lower.includes('instalment')) result.onlyInstallments = true;

  // Tenure
  if (lower.includes('mailo')) result.tenure = 'MAILO';
  if (lower.includes('freehold')) result.tenure = 'FREEHOLD';
  if (lower.includes('leasehold')) result.tenure = 'LEASEHOLD';
  if (lower.includes('kibanja')) result.tenure = 'KIBANJA';

  // Finish
  if (lower.includes('furnished')) result.finishLevel = 'FURNISHED';
  if (lower.includes('unfurnished')) result.finishLevel = 'UNFURNISHED';
  if (lower.includes('unfinished') || lower.includes('shell')) result.finishLevel = 'UNFINISHED';
  if (lower.includes('finished')) result.finishLevel = 'FINISHED';

  return result;
}

function MapFlyTo({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => { map.flyTo(center, 13, { duration: 0.5 }); }, [center, map]);
  return null;
}

export default function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const g = (k: string) => searchParams.get(k) || '';

  const { data: properties = [], isLoading } = useQuery({
    queryKey: ['properties-search'],
    queryFn: async () => { const r = await fetch(API+'/properties'); return r.json(); },
  });

  const [query, setQuery] = useState(g('q'));
  const [district, setDistrict] = useState(g('district'));
  const [maxPrice, setMaxPrice] = useState(g('maxPrice'));
  const [minPrice, setMinPrice] = useState(g('minPrice'));
  const [propType, setPropType] = useState(g('type'));
  const [intent, setIntent] = useState(g('intent'));
  const [onlyInstallments, setOnlyInstallments] = useState(g('installments')==='true');
  const [verifiedOnly, setVerifiedOnly] = useState(g('verified')==='true');
  const [minBedrooms, setMinBedrooms] = useState(g('beds'));
  const [finishLevel, setFinishLevel] = useState(g('finish'));
  const [tenure, setTenure] = useState(g('tenure'));
  const [sortBy, setSortBy] = useState(g('sort')||'newest');
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'list'|'map'>('list');
  const [savedSearches, setSavedSearches] = useState<string[]>(() => {
    try { return JSON.parse(localStorage.getItem('ownit-saved')||'[]'); } catch { return []; }
  });
  const [showSaved, setShowSaved] = useState(false);
  const [userLocation, setUserLocation] = useState<{lat:number;lng:number}|null>(null);
  const [locating, setLocating] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  const sync = (updates: Record<string,string>) => {
    const p = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([k,v]) => v ? p.set(k,v) : p.delete(k));
    setSearchParams(p, { replace: true });
  };

  const hiddenIds = useMemo(() =>
    Object.keys(localStorage).filter(k=>k.startsWith('ownit-hide-')).map(k=>k.replace('ownit-hide-','')),
  []);

  const allPlaceNames = useMemo(() => {
    const names = new Set<string>();
    properties.forEach((p:any) => {
      [p.district,p.town,p.zone,p.parish,p.subCounty,p.village,p.landmark]
        .filter(Boolean).forEach((n:string) => names.add(n));
    });
    return Array.from(names).sort();
  }, [properties]);

  const handleQueryChange = (val: string) => {
    setQuery(val);
    sync({ q: val });

    const parsed = parseNaturalQuery(val);
    if (parsed.minBedrooms) setMinBedrooms(parsed.minBedrooms);
    if (parsed.maxPrice) setMaxPrice(String(parsed.maxPrice));
    if (parsed.minPrice) setMinPrice(String(parsed.minPrice));
    if (parsed.intent) setIntent(parsed.intent);
    if (parsed.type) setPropType(parsed.type);
    if (parsed.district) setDistrict(parsed.district);
    if (parsed.roadQuery) setQuery(parsed.roadQuery);
    if (parsed.verifiedOnly) setVerifiedOnly(true);
    if (parsed.onlyInstallments) setOnlyInstallments(true);
    if (parsed.tenure) setTenure(parsed.tenure);
    if (parsed.finishLevel) setFinishLevel(parsed.finishLevel);

    if (val.length >= 2) {
      const matches = allPlaceNames.filter(n => n.toLowerCase().includes(val.toLowerCase())).slice(0, 8);
      setSuggestions(matches);
      setShowSuggestions(matches.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const filteredProperties = useMemo(() => {
    const r = properties.filter((p:any) => {
      if (hiddenIds.includes(p.id)) return false;
      if (query) {
        const s = [p.title,p.district,p.town,p.zone,p.parish,p.landmark,p.description]
          .filter(Boolean).join(' ').toLowerCase();
        if (!s.includes(query.toLowerCase())) return false;
      }
      if (district && !p.district?.toLowerCase().includes(district.toLowerCase())) return false;
      if (maxPrice && p.priceUgx > Number(maxPrice)) return false;
      if (minPrice && p.priceUgx < Number(minPrice)) return false;
      if (propType && p.type !== propType && p.propertyCategory !== propType) return false;
      if (intent && p.listingIntent !== intent) return false;
      if (onlyInstallments && !p.instalmentEnabled) return false;
      if (verifiedOnly && p.verification !== 'PENDING_REVIEW' && p.verification !== 'VERIFIED') return false;
      if (minBedrooms && (!p.bedrooms || p.bedrooms < Number(minBedrooms))) return false;
      if (finishLevel && p.finishLevel !== finishLevel) return false;
      if (tenure && p.tenureType !== tenure) return false;
      return true;
    });
    const sorted = [...r];
    if (sortBy === 'price-low') sorted.sort((a:any,b:any)=>(a.priceUgx||0)-(b.priceUgx||0));
    else if (sortBy === 'price-high') sorted.sort((a:any,b:any)=>(b.priceUgx||0)-(a.priceUgx||0));
    else if (sortBy === 'nearest' && userLocation) {
      const toRad = (d:number) => d * Math.PI / 180;
      sorted.sort((a:any,b:any) => {
        const dA = Math.acos(Math.sin(toRad(userLocation.lat))*Math.sin(toRad(a.latitude||0)) + Math.cos(toRad(userLocation.lat))*Math.cos(toRad(a.latitude||0))*Math.cos(toRad((a.longitude||0)-userLocation.lng)));
        const dB = Math.acos(Math.sin(toRad(userLocation.lat))*Math.sin(toRad(b.latitude||0)) + Math.cos(toRad(userLocation.lat))*Math.cos(toRad(b.latitude||0))*Math.cos(toRad((b.longitude||0)-userLocation.lng)));
        return dA - dB;
      });
    }
    return sorted;
  }, [properties,query,district,maxPrice,minPrice,propType,intent,onlyInstallments,verifiedOnly,minBedrooms,finishLevel,tenure,sortBy,hiddenIds,userLocation]);

  const resetFilters = () => {
    setQuery('');setDistrict('');setMaxPrice('');setMinPrice('');setPropType('');setIntent('');
    setOnlyInstallments(false);setVerifiedOnly(false);setMinBedrooms('');setFinishLevel('');setTenure('');
    setSortBy('newest');setSearchParams({},{replace:true});
  };

  const locateUser = () => {
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      p => { setUserLocation({lat:p.coords.latitude,lng:p.coords.longitude}); setSortBy('nearest'); setLocating(false); },
      () => { alert('Location denied'); setLocating(false); },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const saveSearch = () => {
    const s = JSON.stringify({query,district,propType,intent,maxPrice,verifiedOnly,onlyInstallments});
    if (!savedSearches.includes(s)) {
      const u = [...savedSearches, s];
      setSavedSearches(u);
      localStorage.setItem('ownit-saved', JSON.stringify(u));
    }
  };

  const formatPrice = (p:any) => {
    const v = p.priceUgx || 0;
    if (v >= 1e9) return 'UGX '+(v/1e9).toFixed(1)+'B';
    if (v >= 1e6) return 'UGX '+(v/1e6).toFixed(1)+'M';
    return 'UGX '+v.toLocaleString();
  };

  const mapCenter: [number,number] = userLocation ? [userLocation.lat,userLocation.lng] : [0.3476,32.5825];
  const activeFilterCount = [district,maxPrice,minPrice,propType,intent,minBedrooms,finishLevel,tenure].filter(Boolean).length + (onlyInstallments?1:0) + (verifiedOnly?1:0);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-slate-900">{query ? 'Results for "'+query+'"' : 'Search Real Estate'}</h1>
        <p className="text-slate-500 text-sm mt-0.5">{filteredProperties.length} properties found</p>
      </div>

      <div className="flex gap-2 mb-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400"/>
          <input type="text" value={query} onChange={e=>handleQueryChange(e.target.value)}
            onFocus={()=>query.length>=2&&setShowSuggestions(true)} onBlur={()=>setTimeout(()=>setShowSuggestions(false),200)}
            placeholder='Try "2 bedroom house for sale in Kitende below 45m" or "homes along Bombo Road"...' className="w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm"/>
          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 bg-white border rounded-lg mt-1 shadow-lg z-50">
              {suggestions.map(s=><button key={s} onMouseDown={()=>{handleQueryChange(s);setShowSuggestions(false)}} className="block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 border-b last:border-0"><MapPin className="inline w-3 h-3 mr-2 text-slate-400"/>{s}</button>)}
            </div>
          )}
        </div>
        <button onClick={()=>setShowFilters(!showFilters)} className={'flex items-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium '+(showFilters?'bg-[#1A56DB] text-white':'bg-white text-slate-700')}><Filter className="w-4 h-4"/>Filters{activeFilterCount>0&&<span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center ml-1">{activeFilterCount}</span>}</button>
        <select value={sortBy} onChange={e=>{setSortBy(e.target.value);sync({sort:e.target.value})}} className="border rounded-lg px-3 py-2 text-sm bg-white">
          <option value="newest">Newest</option><option value="price-low">Price Low</option><option value="price-high">Price High</option><option value="nearest">Nearest</option>
        </select>
        <div className="flex border rounded-lg overflow-hidden">
          <button onClick={()=>setViewMode('list')} className={'px-3 py-2 '+(viewMode==='list'?'bg-[#1A56DB] text-white':'bg-white')}><List className="w-4 h-4"/></button>
          <button onClick={()=>setViewMode('map')} className={'px-3 py-2 '+(viewMode==='map'?'bg-[#1A56DB] text-white':'bg-white')}><Map className="w-4 h-4"/></button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-3">
        {QUICK_CHIPS.map(c=><button key={c.label} onClick={()=>{if(c.district){setDistrict(c.district);sync({district:c.district})}if(c.type){setPropType(c.type);sync({type:c.type})}if(c.intent){setIntent(c.intent);sync({intent:c.intent})}if(c.verified){setVerifiedOnly(true);sync({verified:'true'})}if(c.installments){setOnlyInstallments(true);sync({installments:'true'})}}} className="px-3 py-1 text-xs border rounded-full hover:bg-slate-100 transition font-medium text-slate-600">{c.label}</button>)}
        <button onClick={locateUser} disabled={locating} className="px-3 py-1 text-xs border rounded-full hover:bg-slate-100 transition font-medium text-[#1A56DB] flex items-center gap-1">{locating?<Loader2 className="w-3 h-3 animate-spin"/>:<Navigation className="w-3 h-3"/>}Near Me</button>
        <button onClick={saveSearch} className="px-3 py-1 text-xs border rounded-full hover:bg-slate-100 transition font-medium text-slate-600 flex items-center gap-1"><Bookmark className="w-3 h-3"/>Save</button>
        {savedSearches.length>0&&<button onClick={()=>setShowSaved(!showSaved)} className="px-3 py-1 text-xs border rounded-full hover:bg-slate-100 transition font-medium text-amber-600 flex items-center gap-1"><BookmarkCheck className="w-3 h-3"/>{savedSearches.length} saved</button>}
      </div>

      {showSaved&&<div className="bg-white border rounded-xl p-3 mb-3"><h4 className="text-sm font-semibold mb-2">Saved Searches</h4>{savedSearches.map((s,i)=>{const p=JSON.parse(s);return <button key={i} onClick={()=>{const d=JSON.parse(s);setQuery(d.query||'');setDistrict(d.district||'');setPropType(d.propType||'');setIntent(d.intent||'');setMaxPrice(d.maxPrice||'');setShowSaved(false)}} className="block w-full text-left text-sm text-slate-700 hover:bg-slate-50 px-2 py-1 rounded">{[p.query,p.district,p.propType,p.intent].filter(Boolean).join(' · ')||'Search '+(i+1)}</button>})}</div>}

      {showFilters&&<div className="bg-white border rounded-xl p-4 mb-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div><label className="text-xs text-slate-500 block mb-1">District</label><select value={district} onChange={e=>{setDistrict(e.target.value);sync({district:e.target.value})}} className="w-full border rounded-lg px-2 py-2 text-sm"><option value="">All</option>{DISTRICTS.map(d=><option key={d} value={d}>{d}</option>)}</select></div>
        <div><label className="text-xs text-slate-500 block mb-1">Property Type</label><select value={propType} onChange={e=>{setPropType(e.target.value);sync({type:e.target.value})}} className="w-full border rounded-lg px-2 py-2 text-sm">{PROPERTY_TYPES.map(t=><option key={t.value} value={t.value}>{t.label}</option>)}</select></div>
        <div><label className="text-xs text-slate-500 block mb-1">Intent</label><select value={intent} onChange={e=>{setIntent(e.target.value);sync({intent:e.target.value})}} className="w-full border rounded-lg px-2 py-2 text-sm">{INTENTS.map(i=><option key={i.value} value={i.value}>{i.label}</option>)}</select></div>
        <div><label className="text-xs text-slate-500 block mb-1">Tenure</label><select value={tenure} onChange={e=>{setTenure(e.target.value);sync({tenure:e.target.value})}} className="w-full border rounded-lg px-2 py-2 text-sm"><option value="">All</option><option value="MAILO">Mailo</option><option value="FREEHOLD">Freehold</option><option value="LEASEHOLD">Leasehold</option><option value="KIBANJA">Kibanja</option></select></div>
        <div><label className="text-xs text-slate-500 block mb-1">Min Price</label><input type="number" value={minPrice} onChange={e=>{setMinPrice(e.target.value);sync({minPrice:e.target.value})}} className="w-full border rounded-lg px-3 py-2 text-sm"/></div>
        <div><label className="text-xs text-slate-500 block mb-1">Max Price</label><input type="number" value={maxPrice} onChange={e=>{setMaxPrice(e.target.value);sync({maxPrice:e.target.value})}} className="w-full border rounded-lg px-3 py-2 text-sm"/></div>
        <div><label className="text-xs text-slate-500 block mb-1">Beds</label><input type="number" value={minBedrooms} onChange={e=>{setMinBedrooms(e.target.value);sync({beds:e.target.value})}} className="w-full border rounded-lg px-3 py-2 text-sm"/></div>
        <div><label className="text-xs text-slate-500 block mb-1">Finish</label><select value={finishLevel} onChange={e=>{setFinishLevel(e.target.value);sync({finish:e.target.value})}} className="w-full border rounded-lg px-2 py-2 text-sm"><option value="">Any</option><option value="UNFINISHED">Unfinished</option><option value="FINISHED">Finished</option><option value="FURNISHED">Furnished</option></select></div>
        <div className="flex items-end gap-4 pb-2">
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyInstallments} onChange={e=>{setOnlyInstallments(e.target.checked);sync({installments:e.target.checked?'true':''})}} className="rounded"/>Instalments</label>
          <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={verifiedOnly} onChange={e=>{setVerifiedOnly(e.target.checked);sync({verified:e.target.checked?'true':''})}} className="rounded"/><BadgeCheck className="w-4 h-4 text-green-600"/>Verified</label>
        </div>
        <div className="col-span-full flex justify-end"><button onClick={resetFilters} className="text-sm text-[#1A56DB] hover:underline flex items-center gap-1"><RotateCcw className="w-3 h-3"/>Reset all</button></div>
      </div>}

      {userLocation&&<div className="text-xs text-green-600 mb-2 flex items-center gap-1"><Navigation className="w-3 h-3"/>Showing results near your location<button onClick={()=>{setUserLocation(null);setSortBy('newest')}} className="text-slate-400 hover:text-slate-600 ml-2">(clear)</button></div>}

      {isLoading ? <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#1A56DB]"/></div>
      : viewMode === 'map' ? (
        <div className="h-[70vh] rounded-xl overflow-hidden border">
          <MapContainer center={mapCenter} zoom={12} style={{height:'100%',width:'100%'}}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
            <MapFlyTo center={mapCenter}/>
            {filteredProperties.filter((p:any)=>p.latitude&&p.longitude).map((p:any)=>
              <Marker key={p.id} position={[Number(p.latitude),Number(p.longitude)]}>
                <Popup>
                  <Link to={'/property/'+p.id} className="text-sm font-semibold text-[#1A56DB] hover:underline">{p.title||p.type}</Link>
                  <p className="text-xs text-slate-600">{formatPrice(p)}</p>
                </Popup>
              </Marker>
            )}
          </MapContainer>
        </div>
      ) : filteredProperties.length === 0 ? (
        <div className="text-center py-20">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-4"/>
          <h3 className="text-lg font-semibold text-slate-700">No properties found</h3>
          <p className="text-slate-500 text-sm mt-1">Try adjusting your filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredProperties.map((p:any)=>(
            <Link key={p.id} to={'/property/'+p.id} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-[#1A56DB] hover:shadow-md transition group">
              <div className="relative h-48 bg-slate-100">
                {p.images?.[0] ? <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover"/> : <div className="flex items-center justify-center h-full"><Camera className="w-10 h-10 text-slate-300"/></div>}
                <div className="absolute top-2 left-2 flex gap-1">
                  <span className={'text-xs px-2 py-0.5 rounded-full font-medium '+(p.listingIntent==='FOR_RENT'?'bg-purple-100 text-purple-700':'bg-blue-100 text-blue-700')}>{(p.listingIntent||'FOR_SALE').replace(/_/g,' ')}</span>
                  {(p.verification==='PENDING_REVIEW'||p.verification==='VERIFIED')&&<span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1"><BadgeCheck className="w-3 h-3"/>Verified</span>}
                </div>
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <h3 className="font-semibold text-slate-900 group-hover:text-[#1A56DB] transition line-clamp-1">{p.title||p.type}</h3>
                  <span className="text-sm font-bold text-[#1A56DB] whitespace-nowrap">{formatPrice(p)}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-500 mb-2"><MapPin className="w-3 h-3"/>{[p.district,p.town,p.zone].filter(Boolean).join(', ')||'Uganda'}</div>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  {p.bedrooms&&<span className="flex items-center gap-1"><BedDouble className="w-3 h-3"/>{p.bedrooms} beds</span>}
                  {p.bathrooms&&<span className="flex items-center gap-1"><Bath className="w-3 h-3"/>{p.bathrooms} baths</span>}
                </div>
                {p.instalmentEnabled&&<div className="mt-2 text-xs text-green-600 font-medium">✓ Instalments</div>}
                {p.finishLevel&&<div className="mt-1 text-xs text-slate-500">{p.finishLevel.replace(/_/g,' ')}</div>}
                {p.tenureType&&<div className="mt-1 text-xs font-medium text-amber-700">{p.tenureType}</div>}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}