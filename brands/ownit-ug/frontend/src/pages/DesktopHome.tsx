import { HeroSection } from '../components/home/HeroSection';
import { TrustStats } from '../components/home/TrustStats';
import { WhyOwnItUG } from '../components/home/WhyOwnItUG';
import { TrustSection } from '../components/home/TrustSection';
import { VerifiedOpportunities } from '../components/home/VerifiedOpportunities';
import { NearbyDiscoveryFeed } from '../components/home/NearbyDiscoveryFeed';
import { BuyerRoadmap } from '../components/home/BuyerRoadmap';
import { PropertyIntelligencePreview } from '../components/home/PropertyIntelligencePreview';
import { TrendingLocations } from '../components/home/TrendingLocations';
import { LandBankingSection } from '../components/home/LandBankingSection';
import { VerifiedProfessionalsPreview } from '../components/home/VerifiedProfessionalsPreview';
import { DiasporaServices } from '../components/home/DiasporaServices';
import { BuyersLearningCenter } from '../components/home/BuyersLearningCenter';
import { RealBuyerOutcomes } from '../components/home/RealBuyerOutcomes';
import { WhyVerificationMatters } from '../components/home/WhyVerificationMatters';
import { ExpertContactSection } from '../components/home/ExpertContactSection';
import { PartnersSection } from '../components/home/PartnersSection';
export function DesktopHome() {
  return (
    <>
      <HeroSection />
      <TrustStats />
      <WhyOwnItUG />
      <TrustSection />
      <VerifiedOpportunities />
      <NearbyDiscoveryFeed />
      <BuyerRoadmap />
      <PropertyIntelligencePreview />
      <TrendingLocations />
      <LandBankingSection />
      <VerifiedProfessionalsPreview />
      <DiasporaServices />
      <BuyersLearningCenter />
      <RealBuyerOutcomes />
      <WhyVerificationMatters />
      <ExpertContactSection />
      <PartnersSection />
    </>
  );
}
