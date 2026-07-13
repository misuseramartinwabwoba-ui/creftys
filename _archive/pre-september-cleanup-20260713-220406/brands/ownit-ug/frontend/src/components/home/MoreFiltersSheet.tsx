// src/components/home/MoreFiltersSheet.tsx
import { useState } from 'react';
import { X, BedDouble, Bath, Wallet, Ruler, Landmark, Building2 } from 'lucide-react';
import { LAND_TENURES, CURRENCIES } from '../../features/search/config/landTenures';

const COMMERCIAL_TYPES = [
  { value: '', label: 'All Commercial' },
  { value: 'OFFICE', label: 'Office Space' },
  { value: 'RETAIL', label: 'Retail Shop' },
  { value: 'WAREHOUSE', label: 'Warehouse' },
  { value: 'FACTORY', label: 'Factory' },
  { value: 'MIXED_USE', label: 'Mixed‑Use' },
  { value: 'HOTEL', label: 'Hotel' }
];

interface MoreFiltersSheetProps {
  open: boolean;
  onClose: () => void;
}

export function MoreFiltersSheet({ open, onClose }: MoreFiltersSheetProps) {
  const [beds, setBeds] = useState('');
  const [baths, setBaths] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [currency, setCurrency] = useState('UGX');
  const [landSize, setLandSize] = useState('');
  const [landTenure, setLandTenure] = useState('');
  const [commercialType, setCommercialType] = useState('');

  const selectedCurrency = CURRENCIES.find(c => c.value === currency);

  const applyFilters = () => {
    // Build params and redirect to search with these filters
    const params = new URLSearchParams(window.location.search);
    if (beds) params.set('beds', beds);
    if (baths) params.set('baths', baths);
    if (minPrice) params.set('minPrice', minPrice);
    if (maxPrice) params.set('maxPrice', maxPrice);
    if (currency !== 'UGX') params.set('currency', currency);
    if (landSize) params.set('landSize', landSize);
    if (landTenure) params.set('tenure', landTenure);
    if (commercialType) params.set('commercialType', commercialType);
    window.location.href = `/search?${params.toString()}`;
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm transition-all">
      <div className="bg-white w-full max-w-md rounded-t-2xl md:rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto animate-in slide-in-from-bottom">
        <div className="sticky top-0 bg-white border-b border-slate-100 p-4 flex justify-between items-center">
          <h2 className="text-lg font-bold">More filters</h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-slate-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 space-y-5">
          {/* Beds / Baths row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><BedDouble className="w-3 h-3" /> Bedrooms</label>
              <select value={beds} onChange={e => setBeds(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm">
                <option value="">Any</option>
                <option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><Bath className="w-3 h-3" /> Bathrooms</label>
              <select value={baths} onChange={e => setBaths(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm">
                <option value="">Any</option>
                <option value="1">1+</option><option value="2">2+</option><option value="3">3+</option><option value="4">4+</option>
              </select>
            </div>
          </div>

          {/* Price range with currency */}
          <div>
            <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><Wallet className="w-3 h-3" /> Price range</label>
            <div className="flex gap-2 items-center">
              <div className="flex-1 flex items-center border rounded-xl px-2 py-1.5 bg-slate-50">
                <span className="text-xs text-slate-400 mr-1">{selectedCurrency?.symbol || 'USh'}</span>
                <input type="text" placeholder="Min" value={minPrice} onChange={e => setMinPrice(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
              </div>
              <span className="text-slate-300">—</span>
              <div className="flex-1 flex items-center border rounded-xl px-2 py-1.5 bg-slate-50">
                <span className="text-xs text-slate-400 mr-1">{selectedCurrency?.symbol || 'USh'}</span>
                <input type="text" placeholder="Max" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className="w-full bg-transparent text-sm outline-none" />
              </div>
              <select value={currency} onChange={e => setCurrency(e.target.value)} className="border rounded-xl px-2 py-1.5 text-xs">
                {CURRENCIES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
          </div>

          {/* Land specific (shown always, but only relevant when land selected) */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><Ruler className="w-3 h-3" /> Land size</label>
              <select value={landSize} onChange={e => setLandSize(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm">
                <option value="">Any</option>
                <option value="50x50">50×50 ft</option><option value="50x100">50×100 ft</option>
                <option value="100x100">100×100 ft</option><option value="half-acre">½ Acre</option>
                <option value="one-acre">1 Acre</option><option value="two-acres">2+ Acres</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><Landmark className="w-3 h-3" /> Land tenure</label>
              <select value={landTenure} onChange={e => setLandTenure(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm">
                <option value="">Any</option>
                {LAND_TENURES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
          </div>

          {/* Commercial subtype (only relevant when property type = commercial) */}
          <div>
            <label className="text-xs font-medium text-slate-500 flex items-center gap-1 mb-1"><Building2 className="w-3 h-3" /> Commercial type</label>
            <select value={commercialType} onChange={e => setCommercialType(e.target.value)} className="w-full border rounded-xl px-3 py-2 text-sm">
              {COMMERCIAL_TYPES.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
            </select>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-slate-100 p-4 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 border rounded-xl text-sm font-medium">Cancel</button>
          <button onClick={applyFilters} className="flex-1 bg-slate-900 text-white py-2.5 rounded-xl text-sm font-medium">Apply filters</button>
        </div>
      </div>
    </div>
  );
}