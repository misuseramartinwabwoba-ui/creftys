import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MessageCircle, Phone, Share2, Bookmark, Calendar, Calculator,
  CheckCircle, Star, Eye
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { AuthModal } from '../common/AuthModal';

export interface Property {
type?: string;
  id: string;
  title: string;
  price: number;
  location: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  images: string[];
  trustScore?: number;
  isVerified?: boolean;
  listingType: 'sale' | 'rent' | 'lease';
}

interface ListingCardProps {
  property: Property;
  viewMode?: 'grid' | 'list';
}

export const ListingCard = ({ property, viewMode = 'grid' }: ListingCardProps) => {
  const navigate = useNavigate();
  const { user, showAuthModal, setShowAuthModal, saveProperty, unsaveProperty, savedPropertyIds } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const [showInstallmentModal, setShowInstallmentModal] = useState(false);

  const isSaved = savedPropertyIds?.includes(property.id) || false;

  const trackLead = (action: string) => {
    fetch('/api/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        source: 'listing_card',
        propertyId: property.id,
        propertyTitle: property.title,
        action,
        timestamp: new Date().toISOString(),
        userAgent: navigator.userAgent,
        referrer: window.location.href,
      }),
    }).catch(console.error);
  };

  const handleViewDetails = () => {
    navigate(`/property/${property.id}`);
    trackLead('view_details');
  };

  const handleWhatsApp = () => {
    const priceStr = property.price ? property.price.toLocaleString() : "Price on request";
    const msg = `Hi OwnIt UG! I'm interested in ${property.title} in ${property.location} priced at UGX ${priceStr}. Can you share more details?`;
    window.open(`https://wa.me/256702346848?text=${encodeURIComponent(msg)}`, '_blank');
    trackLead('whatsapp_click');
  };

  const handleCall = () => {
    window.location.href = 'tel:+256702346848';
    trackLead('call_click');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: property.title,
        text: `Check out ${property.title} on OwnIt UG`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
    trackLead('share_click');
  };

  const handleSave = async () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    setIsSaving(true);
    try {
      if (isSaved) {
        await unsaveProperty(property.id);
      } else {
        await saveProperty(property.id);
      }
      trackLead(isSaved ? 'unsave_click' : 'save_click');
    } finally {
      setIsSaving(false);
    }
  };

  const handleTour = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    trackLead('tour_request');
    alert(`Tour request sent for ${property.title}. An agent will contact you shortly.`);
  };

  const handleInstallment = () => {
    setShowInstallmentModal(true);
    trackLead('installment_calculator_click');
  };

  const monthlyInstallment = property.price ? Math.round(property.price * 0.012) : 0;

  const getListingBadge = () => {
    switch (property.listingType) {
      case 'sale': return <span className="badge-sale">For Sale</span>;
      case 'rent': return <span className="badge-rent">For Rent</span>;
      case 'lease': return <span className="badge-lease">For Lease</span>;
      default: return null;
    }
  };

  return (
    <>
      <div className={`group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 ${viewMode === 'list' ? 'flex' : ''}`}>
        <div className={`relative overflow-hidden bg-neutral-100 ${viewMode === 'list' ? 'w-48 shrink-0' : 'h-48'}`}>
          <img
            src={property.images[0] || 'https://placehold.co/600x400?text=No+Image'}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-2 left-2 z-10 flex gap-1">
            {getListingBadge()}
          </div>
          <div className="absolute top-2 right-2 z-10 flex gap-1">
            {property.isVerified && (
              <span className="bg-primary-600 text-white px-2 py-0.5 rounded-md text-xs font-semibold flex items-center gap-1">
                <CheckCircle className="w-3 h-3" /> Verified
              </span>
            )}
            {property.trustScore && (
              <span className="bg-amber-500 text-white px-2 py-0.5 rounded-md text-xs font-semibold flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" /> {property.trustScore}%
              </span>
            )}
          </div>
        </div>

        <div className="p-4 flex-1">
          <h3 className="font-semibold text-neutral-900 line-clamp-1">{property.title || (property as any).type ? `${(property as any).type} in ${property.location}` : property.location}</h3>
          <p className="text-neutral-500 text-sm mt-0.5">{property.location}</p>
          <div className="mt-2">
            <p className="text-2xl font-bold text-primary-600">{property.price ? `UGX ${property.price.toLocaleString()}` : "Price on request"}</p>
            <button
              onClick={handleInstallment}
              className="text-secondary-600 text-xs hover:underline flex items-center gap-1 mt-0.5"
            >
              <Calculator className="w-3 h-3" /> or UGX {monthlyInstallment.toLocaleString()}/month
            </button>
          </div>

          <div className="flex gap-3 text-sm text-neutral-600 mt-3">
            {property.bedrooms > 0 && <span>{property.bedrooms} beds</span>}
            {property.bathrooms > 0 && <span>{property.bathrooms} baths</span>}
            <span>{property.area} sqm</span>
          </div>

          <div className="grid grid-cols-5 gap-1 mt-3">
            <button onClick={handleViewDetails} className="p-2 rounded-lg bg-primary-50 hover:bg-primary-100 text-primary-600 transition-colors" title="View Details">
              <Eye className="w-4 h-4 mx-auto" />
            </button>
            <button onClick={handleWhatsApp} className="p-2 rounded-lg bg-green-50 hover:bg-green-100 text-green-600 transition-colors" title="WhatsApp">
              <MessageCircle className="w-4 h-4 mx-auto" />
            </button>
            <button onClick={handleCall} className="p-2 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors" title="Call">
              <Phone className="w-4 h-4 mx-auto" />
            </button>
            <button onClick={handleShare} className="p-2 rounded-lg bg-neutral-50 hover:bg-neutral-100 text-neutral-600 transition-colors" title="Share">
              <Share2 className="w-4 h-4 mx-auto" />
            </button>
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`p-2 rounded-lg transition-colors ${isSaved ? 'bg-primary-100 text-primary-600' : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600'}`}
              title={isSaved ? 'Saved' : 'Save'}
            >
              <Bookmark className="w-4 h-4 mx-auto" fill={isSaved ? 'currentColor' : 'none'} />
            </button>
          </div>

          <div className="flex gap-2 mt-3">
            <button onClick={handleTour} className="flex-1 bg-primary-600 hover:bg-primary-700 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1">
              <Calendar className="w-3 h-3" /> Tour
            </button>
            <button onClick={handleInstallment} className="flex-1 bg-secondary-600 hover:bg-secondary-700 text-white py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-1">
              <Calculator className="w-3 h-3" /> Installment
            </button>
          </div>
        </div>
      </div>

      {showInstallmentModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowInstallmentModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
            <h3 className="text-xl font-bold mb-4">Installment Plan</h3>
            <p className="text-neutral-600">Property: {property.title || (property as any).type ? `${(property as any).type} in ${property.location}` : property.location}</p>
            <p className="text-neutral-600">Price: UGX {property.price ? property.price.toLocaleString() : "Price on request"}</p>
            <p className="text-2xl font-bold text-primary-600 mt-2">UGX {monthlyInstallment.toLocaleString()}<span className="text-sm font-normal">/month</span></p>
            <p className="text-xs text-neutral-500 mt-1">*Estimated for 10‑year term. Contact us for custom plans.</p>
            <button onClick={handleWhatsApp} className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg font-semibold">Chat on WhatsApp</button>
            <button onClick={() => setShowInstallmentModal(false)} className="mt-2 w-full text-neutral-600 py-2">Close</button>
          </div>
        </div>
      )}

      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
};
