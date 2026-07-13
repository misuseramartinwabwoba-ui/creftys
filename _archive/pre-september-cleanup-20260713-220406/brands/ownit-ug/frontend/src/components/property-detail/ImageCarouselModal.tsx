import { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Heart, Share2, Phone, Calendar } from 'lucide-react';

interface ImageCarouselModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  initialIndex: number;
  onSave?: () => void;
  isSaved?: boolean;
  onShare?: () => void;
  onRequestTour?: () => void;
  onContactAgent?: () => void;
  propertyTitle: string;
}

export const ImageCarouselModal = ({
  isOpen,
  onClose,
  images,
  initialIndex,
  onSave,
  isSaved,
  onShare,
  onRequestTour,
  onContactAgent,
  propertyTitle,
}: ImageCarouselModalProps) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);

  if (!isOpen || !images.length) return null;

  const prevImage = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  const nextImage = () => setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));

  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex flex-col">
      <div className="flex justify-between items-center p-4 border-b border-neutral-800">
        <button onClick={onClose} className="text-white hover:underline text-sm">← Back to listing</button>
        <div className="flex gap-4">
          <button onClick={onRequestTour} className="text-white text-sm flex items-center gap-1 hover:text-primary-400"><Calendar className="w-4 h-4" /> Request a tour</button>
          <button onClick={onContactAgent} className="text-white text-sm flex items-center gap-1 hover:text-primary-400"><Phone className="w-4 h-4" /> Contact agent</button>
          <button onClick={onSave} className="text-white text-sm flex items-center gap-1 hover:text-primary-400"><Heart className={`w-4 h-4 ${isSaved ? 'fill-current text-red-500' : ''}`} /> Save</button>
          <button onClick={onShare} className="text-white text-sm flex items-center gap-1 hover:text-primary-400"><Share2 className="w-4 h-4" /> Share</button>
        </div>
        <button onClick={onClose} className="text-white p-1 hover:bg-neutral-800 rounded-full"><X className="w-5 h-5" /></button>
      </div>
      <div className="flex-1 flex items-center justify-center relative">
        <button onClick={prevImage} className="absolute left-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition">
          <ChevronLeft className="w-8 h-8" />
        </button>
        <img src={images[currentIndex]} alt={`${propertyTitle} - ${currentIndex + 1}`} className="max-h-[80vh] max-w-full object-contain" />
        <button onClick={nextImage} className="absolute right-4 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition">
          <ChevronRight className="w-8 h-8" />
        </button>
      </div>
      <div className="text-center text-white text-sm pb-4">
        {currentIndex + 1} of {images.length}
      </div>
    </div>
  );
};
