import { HeroSection } from '../components/home/HeroSection';
import { NearbyDiscoveryFeed } from '../components/home/NearbyDiscoveryFeed';
import { QuickPathsSection } from '../components/home/QuickPathsSection';
import { WhyOwnItUG } from '../components/home/WhyOwnItUG';
import { VerifiedOpportunities } from '../components/home/VerifiedOpportunities';
import { TrendingLocations } from '../components/home/TrendingLocations';
import { LandBankingSection } from '../components/home/LandBankingSection';
import { PropertyIntelligencePreview } from '../components/home/PropertyIntelligencePreview';
import { VerifiedProfessionalsPreview } from '../components/home/VerifiedProfessionalsPreview';
import { SuccessStories } from '../components/home/SuccessStories';
import { BuyersLearningCenter } from '../components/home/BuyersLearningCenter';
import { ExpertContactSection } from '../components/home/ExpertContactSection';
import { PartnersSection } from '../components/home/PartnersSection';
import { TrustSection } from '../components/home/TrustSection';

export function Home() {
  return (
    <>
      <HeroSection />
      <QuickPathsSection />
      <NearbyDiscoveryFeed />
      <WhyOwnItUG />
      <VerifiedOpportunities />
      <TrendingLocations />
      <LandBankingSection />
      <PropertyIntelligencePreview />
      <VerifiedProfessionalsPreview />
      <SuccessStories />
      <BuyersLearningCenter />
      <ExpertContactSection />
      <PartnersSection />
      <TrustSection />
    </>
  );
}

export default Home;
