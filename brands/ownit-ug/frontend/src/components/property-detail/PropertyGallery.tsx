import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Share2, Heart, EyeOff, Camera } from 'lucide-react';

export const PropertyGallery = ({ images, propertyName, lat, lng, onSave, isSaved, onHide, onPhotoClick }: any) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('photos');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [shareCopied, setShareCopied] = useState(false);
  const handleShare = () => { navigator.clipboard.writeText(window.location.href); setShareCopied(true); setTimeout(() => setShareCopied(false), 2000); };
  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % images.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  const openModal = (idx: number) => {
    // Dispatch custom event to open the unified lightbox
    window.dispatchEvent(new CustomEvent('openLightbox', { detail: { tab: 'photos', imageIndex: idx } }));
  };
  const renderDesktop = () => {
    if (images.length === 0) return <div className="bg-neutral-100 rounded-xl h-96 flex items-center justify-center">No photos</div>;
    if (images.length === 1) return <div className="rounded-xl overflow-hidden h-96"><img src={images[0]} className="w-full h-full object-cover cursor-pointer" onClick={() => openModal(0)} /></div>;
    return (
      <div className="flex gap-2 h-96">
        <div className="w-2/3 rounded-l-xl overflow-hidden"><img src={images[0]} className="w-full h-full object-cover cursor-pointer" onClick={() => openModal(0)} /></div>
        <div className="w-1/3 flex flex-col gap-2">
          <div className="flex-1 rounded-tr-xl overflow-hidden"><img src={images[1]} className="w-full h-full object-cover cursor-pointer" onClick={() => openModal(1)} /></div>
          {images[2] && <div className="flex-1 rounded-br-xl overflow-hidden relative"><img src={images[2]} className="w-full h-full object-cover cursor-pointer" onClick={() => openModal(2)} />{images.length > 3 && <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-sm backdrop-blur-sm cursor-pointer" onClick={() => openModal(2)}>+{images.length-3}</div>}</div>}
        </div>
      </div>
    );
  };
  const renderMobile = () => (
    <div className="relative rounded-xl overflow-hidden h-80">
      <img src={images[0]} className="w-full h-full object-cover cursor-pointer" onClick={() => openModal(0)} />
      <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1" onClick={() => openModal(0)}>
        <Camera className="w-3 h-3" /> {images.length} photos
      </div>
    </div>
  );
  return (
    <>
      <div className="hidden md:block">{renderDesktop()}</div>
      <div className="block md:hidden">{renderMobile()}</div>
    </>
  );
};
