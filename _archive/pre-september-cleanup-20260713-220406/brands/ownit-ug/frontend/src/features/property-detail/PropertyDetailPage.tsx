import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ChevronRight, Loader2 } from "lucide-react";
import { Helmet } from "react-helmet-async";
import Toast from "../../components/ui/Toast";
import { useAuth } from "../../hooks/useAuth";
import { AuthModal } from "../../components/common/AuthModal";
import { SaveModal } from "../../components/property-detail/SaveModal";
import { InfoRequestModal } from "../../components/property-detail/InfoRequestModal";
import { ClaimModal } from "../../components/property-detail/ClaimModal";
import { ReportModal } from "../../components/property-detail/ReportModal";
import { UnifiedLightboxModal } from "../../components/property-detail/UnifiedLightboxModal";
import { ImageCarouselModal } from "../../components/property-detail/ImageCarouselModal";
import { LandTenureInfo } from "../../components/property-detail/LandTenureInfo";
import { CropSuitabilityCard } from "../../components/property-detail/CropSuitabilityCard";
import { FarmlandIntelligence } from "../../components/property-detail/FarmlandIntelligence";
import { SoilTruthSnapshot } from "../../components/property-detail/SoilTruthSnapshot";
import { ParcelIntelligence } from "../../components/property-detail/ParcelIntelligence";
import { OwnershipTimeline } from "../../components/property-detail/OwnershipTimeline";
import { PriceBenchmark } from "../../components/property-detail/PriceBenchmark";
import { ProximityPanel } from "../../components/property-detail/ProximityPanel";
import { CommuteToCBD } from "../../components/property-detail/CommuteToCBD";
import { FeedbackWidget } from "../../components/property-detail/FeedbackWidget";

import { useProperty } from "./hooks/useProperty";
import { usePropertyStats } from "./hooks/usePropertyStats";
import { useLeadRouting } from "./hooks/useLeadRouting";
import { usePropertyActions } from "./hooks/usePropertyActions";
import { PropertyHero } from "./sections/PropertyHero";
import { PropertyKeyFacts } from "./sections/PropertyKeyFacts";
import { PropertyLocation } from "./sections/PropertyLocation";
import { PropertyDescription } from "./sections/PropertyDescription";
import { PropertyAmenities } from "./sections/PropertyAmenities";
import { PropertyFinance } from "./sections/PropertyFinance";
import { PropertyFeedback } from "./sections/PropertyFeedback";
import { PropertyNearby } from "./sections/PropertyNearby";
import { PropertySidebar } from "./sections/PropertySidebar";
import { StickyMobileCTA } from "./sections/StickyMobileCTA";
import { ErrorBoundary } from "../../components/common/ErrorBoundary";
import { formatUGX, normalizeUG } from "./utils/formatters";
import { formatPropertyTitle } from "./utils/titleFormatter";

const COMPANY_PHONE_PRIMARY = '0702346848';

export default function PropertyDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { user, showAuthModal, setShowAuthModal } = useAuth();
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showInfoModal, setShowInfoModal] = useState(false);
  const [showClaimModal, setShowClaimModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showLightbox, setShowLightbox] = useState(false);
  const [lightboxTab, setLightboxTab] = useState<"photos" | "map" | "streetview" | "schools" | "shops" | "boda" | "hospitals" | "banks">("photos");
  const [showCarousel, setShowCarousel] = useState(false);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [tourSubmitted, setTourSubmitted] = useState(false);
  const [infoSubmitted, setInfoSubmitted] = useState(false);
  const [showUndoToast, setShowUndoToast] = useState(false);

  const { data: property, isLoading, error } = useProperty(id);
  const { data: stats } = usePropertyStats(id);
  const leadRoute = useLeadRouting();
  const {
    isSaving, isSaved, copied, isHidden,
    copyLink, handleSaveToggle, handleHideToggle, undoHide, setShowUndoToast: setLocalUndoToast
  } = usePropertyActions(id, false);

  const [viewCount, setViewCount] = useState(0);
  const [saveCount, setSaveCount] = useState(0);
  useEffect(() => {
    if (stats) {
      setViewCount(stats.views);
      setSaveCount(stats.saves);
    }
  }, [stats]);

  // Send view event when property loads
  useEffect(() => {
    if (id) {
      fetch(`/api/properties/${id}/view`, { method: 'POST' }).catch(() => {});
    }
  }, [id]);

  // Listen for openLightbox custom event (from gallery or location panel)
  useEffect(() => {
    const handler = (e: CustomEvent) => {
      setLightboxTab(e.detail?.tab || "photos");
      setShowLightbox(true);
    };
    window.addEventListener("openLightbox", handler as EventListener);
    return () => window.removeEventListener("openLightbox", handler as EventListener);
  }, []);

  // Listen for openCarousel custom event (from lightbox image clicks)
  useEffect(() => {
    const carouselHandler = (e: CustomEvent) => {
      setCarouselIndex(e.detail?.imageIndex || 0);
      setShowCarousel(true);
    };
    window.addEventListener("openCarousel", carouselHandler as EventListener);
    return () => window.removeEventListener("openCarousel", carouselHandler as EventListener);
  }, []);

  const handleContactAgent = () => leadRoute.mutate(id!);
  const handleTourSubmit = async (data: any) => {
    try {
      await fetch('/api/tours', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: id, ...data, source: 'property_detail' })
      });
      setTourSubmitted(true);
    } catch { alert("Network error. Please use WhatsApp."); }
  };
  const handleInfoSubmit = async (data: any) => {
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId: id, ...data, source: 'info_request' })
      });
      setInfoSubmitted(true);
    } catch { alert("Network error. Please try again."); }
  };

  if (isLoading) return <div className="flex justify-center py-20"><Loader2 className="animate-spin text-primary-600" /></div>;
  if (error || !property) return <div className="p-8 text-center text-red-500">Property not found.</div>;

  const price = property.priceUgx ?? property.price ?? 0;
  const priceFormatted = formatUGX(price);
  const whatsappRaw = leadRoute.data?.agent?.whatsapp || COMPANY_PHONE_PRIMARY;
  const waFullUrl = `https://wa.me/${normalizeUG(whatsappRaw)}?text=${encodeURIComponent(`Hello, I'm interested in the ${property.type} in ${property.district} (${property.id}). Is it still available?`)}`;
  const tenureType = property.tenureType ?? property.parcels?.[0]?.tenureType ?? 'Unknown';
  const isVerified = property.isVerified ?? false;
  const trustScore = property.trustScore ?? 85;
  const lat = typeof property.latitude === 'number' ? property.latitude : null;
  const lng = typeof property.longitude === 'number' ? property.longitude : null;
  const images = property.images?.length ? property.images : ['/assets/placeholder-property.webp'];
  const daysAgo = property.createdAt ? Math.floor((Date.now() - new Date(property.createdAt).getTime()) / 86400000) : null;

  const hideHandler = () => {
    if (!user) {
      setShowAuthModal(true);
      return;
    }
    handleHideToggle();
  };
  const saveHandler = () => {
    if (!user) {
      setShowSaveModal(true);
      return;
    }
    handleSaveToggle();
  };
  const propertyTitle = formatPropertyTitle(property);

  return (
    <ErrorBoundary>
      <div className="max-w-7xl mx-auto px-4 py-6 pb-24 lg:pb-6">
        <Helmet>
          <title>{propertyTitle} | OwnIt UG</title>
          <meta name="description" content={property.description?.slice(0, 160)} />
          <meta property="og:title" content={propertyTitle} />
          <meta property="og:description" content={property.description?.slice(0, 160)} />
          <meta property="og:image" content={images[0]} />
          <meta property="og:url" content={window.location.href} />
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Residence",
              "name": property.title,
              "address": { "@type": "PostalAddress", "addressLocality": property.district },
              "price": price,
              "priceCurrency": "UGX"
            })}
          </script>
        </Helmet>

        <StickyMobileCTA priceFormatted={priceFormatted} waFullUrl={waFullUrl} />
        {showUndoToast && <Toast message="Property hidden from your search results." onUndo={undoHide} onDismiss={() => setShowUndoToast(false)} />}
        <nav className="text-sm text-neutral-500 mb-4 flex items-center gap-2 flex-wrap">
          <Link to="/" className="hover:text-primary-600">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link to="/search" className="hover:text-primary-600">{property.district}</Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-800">{propertyTitle}</span>
        </nav>

        <PropertyHero property={property} images={images} lat={lat} lng={lng} onSave={saveHandler} isSaved={isSaved} onHide={hideHandler} />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          <div className="lg:col-span-2 space-y-6">
            <PropertyKeyFacts property={property} tenureType={tenureType} isVerified={isVerified} trustScore={trustScore} />

            {lat && lng && <SoilTruthSnapshot lat={lat} lng={lng} district={property.district} />}

            <PropertyLocation property={property} lat={lat} lng={lng} />

            <PropertyDescription description={property.description} />
            <PropertyAmenities property={property} />

            {lat && lng && (
              <>
                <ProximityPanel lat={lat} lng={lng} locationInsights={property.locationInsights} />
                <CommuteToCBD lat={lat} lng={lng} />
              </>
            )}

            <LandTenureInfo data={property} />
            <ParcelIntelligence parcels={property.parcels} />

            {property.type === "FARMLAND" && <CropSuitabilityCard data={property} />}
            {property.type === "FARMLAND" && <FarmlandIntelligence data={property} />}

            <OwnershipTimeline parcels={property.parcels} />
            <PriceBenchmark price={price} district={property.district} />
            <PropertyFinance price={price} tenureType={tenureType} />

            {lat && lng && <FeedbackWidget propertyId={property.id} lat={lat} lng={lng} />}
            <PropertyFeedback propertyId={property.id} lat={lat} lng={lng} area={property.district} />
          </div>

          <div className="lg:col-span-1">
            <PropertySidebar
              priceFormatted={priceFormatted}
              isNegotiable={property.isNegotiable !== false}
              viewCount={viewCount}
              saveCount={saveCount}
              daysAgo={daysAgo}
              tourSubmitted={tourSubmitted}
              onTourSubmit={handleTourSubmit}
              infoSubmitted={infoSubmitted}
              onInfoSubmit={handleInfoSubmit}
              contactState={leadRoute.status === 'pending' ? 'routing' : (leadRoute.data ? 'assigned' : 'idle')}
              agentInfo={leadRoute.data?.agent}
              onContactAgent={handleContactAgent}
              isSaving={isSaving}
              isSaved={isSaved}
              onSave={saveHandler}
              onCopyLink={copyLink}
              copied={copied}
              waFullUrl={waFullUrl}
              leadRoutePending={leadRoute.isPending}
              onClaim={() => setShowClaimModal(true)}
              onReport={() => setShowReportModal(true)}
            />
          </div>
        </div>

        <PropertyNearby district={property.district} currentId={property.id} town={property.town} />

        <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
        <SaveModal isOpen={showSaveModal} onClose={() => setShowSaveModal(false)} onSave={(method, contact) => { console.log("Save via", method, contact); setShowAuthModal(true); }} propertyId={id} />
        <InfoRequestModal isOpen={showInfoModal} onClose={() => setShowInfoModal(false)} propertyTitle={propertyTitle} propertyId={property.id} />
        <ClaimModal isOpen={showClaimModal} onClose={() => setShowClaimModal(false)} propertyId={id} propertyTitle={propertyTitle} />
        <ReportModal isOpen={showReportModal} onClose={() => setShowReportModal(false)} propertyId={id} propertyTitle={propertyTitle} />
        <UnifiedLightboxModal
          isOpen={showLightbox}
          onClose={() => setShowLightbox(false)}
          property={property}
          images={images}
          lat={lat}
          lng={lng}
          onSave={saveHandler}
          isSaved={isSaved}
          onHide={hideHandler}
          onShare={copyLink}
          initialTab={lightboxTab}
        />
        <ImageCarouselModal
          isOpen={showCarousel}
          onClose={() => setShowCarousel(false)}
          images={images}
          initialIndex={carouselIndex}
          onSave={saveHandler}
          isSaved={isSaved}
          onShare={copyLink}
          onRequestTour={() => document.getElementById("book-tour-section")?.scrollIntoView({ behavior: "smooth" })}
          onContactAgent={handleContactAgent}
          propertyTitle={propertyTitle}
        />
      </div>
    </ErrorBoundary>
  );
}
