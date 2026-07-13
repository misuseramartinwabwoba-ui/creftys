import { useState } from 'react';
import { X, Share2, Heart, EyeOff, Image, Map, Compass, Calendar, Clock, Video } from 'lucide-react';

export const UnifiedLightboxModal = ({ isOpen, onClose, property, images, lat, lng, onSave, isSaved, onHide, onShare, initialTab = 'photos' }: any) => {
  const [activeTab, setActiveTab] = useState(initialTab);
  const [shareCopied, setShareCopied] = useState(false);
  const [tourForm, setTourForm] = useState({ name: '', phone: '', email: '', tourType: 'inperson', date: '', time: '', wantFinancing: false });
  const [tourSubmitted, setTourSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleShare = () => { onShare(); setShareCopied(true); setTimeout(() => setShareCopied(false), 2000); };
  const handleTourSubmit = (e: React.FormEvent) => { e.preventDefault(); if (!tourForm.date || !tourForm.time) return alert("Select date & time"); setTourSubmitted(true); /* fetch /api/tours */ };

  const generateDates = () => {
    const dates = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date();
      d.setDate(d.getDate() + i);
      dates.push(d);
    }
    return dates;
  };
  const generateTimes = () => ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

  const price = property.priceUgx ?? property.price ?? 0;
  const priceFormatted = (amount: number) => {
    if (amount >= 1e9) return `UGX ${(amount / 1e9).toFixed(1)}B`;
    if (amount >= 1e6) return `UGX ${(amount / 1e6).toFixed(0)}M`;
    return `UGX ${amount.toLocaleString()}`;
  };

  const tabs = [
    { id: 'photos', label: 'Photos', icon: Image },
    { id: 'map', label: 'Map', icon: Map },
    { id: 'streetview', label: 'Street View', icon: Compass },
  ];

  const renderContent = () => {
    if (activeTab === 'photos') {
      return (
        <div className="overflow-y-auto p-4 grid grid-cols-2 gap-2 h-full">
          {images.map((img: string, idx: number) => (
            <img
              key={idx}
              src={img}
              className="rounded-lg w-full h-32 object-cover cursor-pointer hover:opacity-90 transition"
              onClick={() => window.dispatchEvent(new CustomEvent('openCarousel', { detail: { imageIndex: idx } }))}
            />
          ))}
        </div>
      );
    }
    if (activeTab === 'map' && lat && lng) {
      return <iframe title="Map" className="w-full h-full" src={`https://www.google.com/maps/embed/v1/place?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&q=${lat},${lng}&zoom=15`} allowFullScreen />;
    }
    if (activeTab === 'streetview' && lat && lng) {
      return <iframe title="Street View" className="w-full h-full" src={`https://www.google.com/maps/embed/v1/streetview?key=${import.meta.env.VITE_GOOGLE_MAPS_API_KEY}&location=${lat},${lng}&heading=210&pitch=10&fov=35`} allowFullScreen />;
    }
    return null;
  };

  return (
    <div className="fixed inset-0 z-[51] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="relative w-full max-w-6xl h-[80vh] bg-white rounded-2xl shadow-2xl flex flex-col" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-3 border-b">
          <div className="text-lg font-semibold">{property.title || `${property.type} in ${property.district}`}</div>
          <div className="flex gap-2">
            <button onClick={onHide} className="p-1.5 hover:bg-neutral-100 rounded-full"><EyeOff className="w-5 h-5" /></button>
            <button onClick={handleShare} className="p-1.5 hover:bg-neutral-100 rounded-full"><Share2 className="w-5 h-5" /></button>
            <button onClick={onSave} className={`p-1.5 rounded-full ${isSaved ? 'text-red-500' : 'hover:bg-neutral-100'}`}><Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} /></button>
            <button onClick={onClose} className="p-1.5 hover:bg-neutral-100 rounded-full"><X className="w-5 h-5" /></button>
          </div>
        </div>
        <div className="flex flex-1 overflow-hidden">
          <div className="w-48 border-r bg-neutral-50">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`w-full flex items-center gap-2 px-3 py-2 text-sm ${activeTab === tab.id ? 'bg-white border-l-2 border-primary-600 text-primary-700' : 'text-neutral-600 hover:bg-neutral-100'}`}>
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-hidden">{renderContent()}</div>
          <div className="w-80 border-l p-4 overflow-y-auto">
            <p className="text-xl font-bold text-primary-700 mb-2">{priceFormatted(price)}</p>
            <p className="text-xs text-neutral-500 mb-4">{property.bedrooms} beds · {property.bathrooms} baths</p>
            {tourSubmitted ? <div className="text-green-600 text-sm">Request sent! Agent will contact you.</div> : (
              <form onSubmit={handleTourSubmit} className="space-y-3">
                <div className="flex gap-2 text-sm">
                  <label><input type="radio" name="tourType" value="inperson" checked={tourForm.tourType === 'inperson'} onChange={e => setTourForm({...tourForm, tourType: e.target.value})} /> In‑Person</label>
                  <label><input type="radio" name="tourType" value="video" checked={tourForm.tourType === 'video'} onChange={e => setTourForm({...tourForm, tourType: e.target.value})} /> Video</label>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <select required className="border rounded p-1 text-sm" value={tourForm.date} onChange={e => setTourForm({...tourForm, date: e.target.value})}>
                    <option value="">Date</option>
                    {generateDates().map(d => <option key={d.toISOString()} value={d.toISOString().slice(0,10)}>{d.toLocaleDateString('en-US', { month:'short', day:'numeric' })}</option>)}
                  </select>
                  <select required className="border rounded p-1 text-sm" value={tourForm.time} onChange={e => setTourForm({...tourForm, time: e.target.value})}>
                    <option value="">Time</option>
                    {generateTimes().map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <input type="text" placeholder="Name" required className="w-full border rounded p-1.5 text-sm" value={tourForm.name} onChange={e => setTourForm({...tourForm, name: e.target.value})} />
                <input type="tel" placeholder="Phone" required className="w-full border rounded p-1.5 text-sm" value={tourForm.phone} onChange={e => setTourForm({...tourForm, phone: e.target.value})} />
                <input type="email" placeholder="Email" className="w-full border rounded p-1.5 text-sm" value={tourForm.email} onChange={e => setTourForm({...tourForm, email: e.target.value})} />
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={tourForm.wantFinancing} onChange={e => setTourForm({...tourForm, wantFinancing: e.target.checked})} /> I want financing</label>
                <button type="submit" className="w-full bg-primary-600 text-white py-1.5 rounded-lg">Schedule Tour</button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
