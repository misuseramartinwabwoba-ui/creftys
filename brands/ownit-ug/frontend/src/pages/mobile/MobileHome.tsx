import { MobileHeader } from '../../mobile/components/MobileHeader';
import { MobileHero } from '../../mobile/components/MobileHero';
import { MobileFeaturedListings } from '../../mobile/components/MobileFeaturedListings';
import { MobileExploreLocations } from '../../mobile/components/MobileExploreLocations';
import { MobileWhyOwnIt } from '../../mobile/components/MobileWhyOwnIt';
import { MobileProfessionalsPreview } from '../../mobile/components/MobileProfessionalsPreview';
import { MobileDiasporaCard } from '../../mobile/components/MobileDiasporaCard';
import { MobileFooterAccordion } from '../../mobile/components/MobileFooterAccordion';
import { MobileBottomNav } from '../../mobile/components/MobileBottomNav';
export function MobileHome() {
  return (
    <div className="bg-white min-h-screen pb-16">
      <MobileHeader />
      <MobileHero />
      <MobileFeaturedListings />
      <MobileExploreLocations />
      <MobileWhyOwnIt />
      <MobileProfessionalsPreview />
      <MobileDiasporaCard />
      <MobileFooterAccordion />
      <MobileBottomNav />
    </div>
  );
}
