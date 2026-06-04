import { HeroSection } from '../components/home/HeroSection';
import { EnhancedFeaturedListings } from '../components/home/EnhancedFeaturedListings';
import { QuickPathsSection } from '../components/home/QuickPathsSection';
import { ExploreFeatures } from '../components/home/ExploreFeatures';
import { TrendingLocations } from '../components/home/TrendingLocations';
import { LandBankingSection } from '../components/home/LandBankingSection';
import { ExpertContactSection } from '../components/home/ExpertContactSection';
import { PartnersSection } from '../components/home/PartnersSection';
import { TrustSection } from '../components/home/TrustSection';

export const Home = () => {
  return (
    <>
      <HeroSection />
      <EnhancedFeaturedListings />
      <QuickPathsSection />
      <ExploreFeatures />
      <TrendingLocations />
      <LandBankingSection />
      <ExpertContactSection />
      <PartnersSection />
      <TrustSection />
    </>
  );
};

export default Home;
