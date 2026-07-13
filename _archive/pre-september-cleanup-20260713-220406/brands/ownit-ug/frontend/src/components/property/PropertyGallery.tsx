import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Map, Share2, Camera, Eye, Heart, EyeOff } from 'lucide-react';

interface PropertyGalleryProps {
  images: string[];
  propertyName: string;
  lat?: number | null;
  lng?: number | null;
  onSave?: () => void;
  isSaved?: boolean;
  onHide?: () => void;
}

type ModalTab = 'photos' | 'streetview';

export const PropertyGallery: React.FC<PropertyGalleryProps> = ({ 
  images, 
  propertyName, 
  lat, 
  lng, 
  onSave, 
  isSaved = false,
  onHide 
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<ModalTab>('photos');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);

  const googleApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';

  const openModal = (index: number = 0) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
    setActiveTab('photos');
  };

  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handleSave = () => onSave?.();
  const handleHide = () => { onHide?.(); setIsModalOpen(false); };

  // Desktop gallery layout
  const renderDesktop = () => {
    if (images.length === 0) return <div className="bg-neutral-100 rounded-xl h-96 flex items-center justify-center">No photos</div>;
    if (images.length === 1) {
      return (
        <div className="rounded-xl overflow-hidden h-96 shadow-md cursor-pointer" onClick={() => openModal(0)}>
          <img src={images[0]} alt={propertyName} className="w-full h-full object-cover" />
        </div>
      );
    }
    return (
      <div className="flex gap-2 h-96 cursor-pointer">
        <div className="w-2/3 rounded-l-xl overflow-hidden" onClick={() => openModal(0)}>
          <img src={images[0]} alt={propertyName} className="w-full h-full object-cover" />
        </div>
        <div className="w-1/3 flex flex-col gap-2">
          <div className="flex-1 rounded-tr-xl overflow-hidden" onClick={() => openModal(1)}>
            <img src={images[1]} alt="" className="w-full h-full object-cover" />
          </div>
          {images[2] && (
            <div className="flex-1 rounded-br-xl overflow-hidden relative" onClick={() => openModal(2)}>
              <img src={images[2]} alt="" className="w-full h-full object-cover" />
              {images.length > 3 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm font-medium">
                  +{images.length - 3}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderMobile = () => (
    <div className="relative rounded-xl overflow-hidden h-80 shadow-md cursor-pointer" onClick={() => openModal(0)}>
      <img src={images[0]} alt={propertyName} className="w-full h-full object-cover" />
      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
        <Camera className="w-3 h-3" /> {images.length} photos
      </div>
    </div>
  );

  const renderModalContent = () => {
    if (activeTab === 'photos') {
      return (
        <div className="relative w-full h-full flex items-center justify-center bg-black">
          <img src={images[currentImageIndex]} alt="" className="max-w-full max-h-full object-contain" />
          {images.length > 1 && (
            <>
              <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70">
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/70">
                <ChevronRight className="w-6 h-6" />
              </button>
            </>
          )}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/60 text-white text-sm px-3 py-1 rounded-full">
            {currentImageIndex + 1} / {images.length}
          </div>
        </div>
      );
    }

    // Street View tab
    if (activeTab === 'streetview') {
      if (!lat || !lng || !googleApiKey) {
        return (
          <div className="h-full flex items-center justify-center text-neutral-400">
            <div className="text-center">
              <Map className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>Street View not available.</p>
              {!googleApiKey && <p className="text-xs mt-2">Google Maps API key missing. Add VITE_GOOGLE_MAPS_API_KEY to .env</p>}
            </div>
          </div>
        );
      }
      const streetViewUrl = `https://www.google.com/maps/embed/v1/streetview?key=${googleApiKey}&location=${lat},${lng}&heading=210&pitch=10&fov=35`;
      return (
        <iframe
          title="Street View"
          src={streetViewUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          style={{ border: 0 }}
          allowFullScreen
        />
      );
    }
    return null;
  };

  return (
    <>
      <div className="hidden md:block">{renderDesktop()}</div>
      <div className="block md:hidden">{renderMobile()}</div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 flex flex-col">
          <div className="flex justify-between items-center p-4 border-b border-neutral-800">
            <div className="text-white text-sm font-medium">OwnIt UG</div>
            <div className="flex gap-3">
              <button onClick={handleHide} className="text-white p-2 hover:bg-neutral-800 rounded-full" title="Hide"><EyeOff className="w-5 h-5" /></button>
              <button onClick={handleShare} className="text-white p-2 hover:bg-neutral-800 rounded-full" title="Share"><Share2 className="w-5 h-5" /></button>
              <button onClick={handleSave} className={`p-2 rounded-full ${isSaved ? 'text-red-500 bg-neutral-800' : 'text-white hover:bg-neutral-800'}`} title="Save">
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
              </button>
              <button onClick={() => setIsModalOpen(false)} className="text-white p-2 hover:bg-neutral-800 rounded-full" title="Close"><X className="w-6 h-6" /></button>
            </div>
          </div>
          <div className="flex gap-2 px-4 py-2 border-b border-neutral-800">
            <button onClick={() => setActiveTab('photos')} className={`px-3 py-1.5 rounded-full text-sm ${activeTab === 'photos' ? 'bg-white text-black' : 'text-neutral-400'}`}>📸 Photos</button>
            <button onClick={() => setActiveTab('streetview')} className={`px-3 py-1.5 rounded-full text-sm ${activeTab === 'streetview' ? 'bg-white text-black' : 'text-neutral-400'}`}>🌍 Street View</button>
          </div>
          <div className="flex-1 overflow-auto">
            {renderModalContent()}
          </div>
        </div>
      )}
    </>
  );
};
