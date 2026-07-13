import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthProvider';
import { CurrencyProvider } from './contexts/CurrencyContext';
import TopNav from './components/layout/TopNav';
import Sidebar from './components/layout/Sidebar';
import MobileBottomBar from './components/layout/MobileBottomBar';
import { BottomNav } from "./components/layout/BottomNav";
import Footer from './components/layout/Footer';
import { Home } from './pages/Home';
import SearchPage from './pages/Search';
import PropertyDetail from './pages/PropertyDetail';
import Login from './pages/Login';
import Signup from './pages/Signup';
import OwnerDashboard from './pages/OwnerDashboard';
import AgentDashboard from './pages/AgentDashboard';
import AgentDashboardLight from './pages/AgentDashboardLight';
import AgentHub from './pages/AgentHub';
import CreateListingWizard from './features/listings/CreateListingWizard';
import VerificationPage from './features/verification/pages/VerificationPage';
import CategoryPage from './pages/CategoryPage';
import Placeholder from './components/layout/Placeholder';
import PostListing from './pages/PostListing';
import ServicesPage from './pages/services/ServicesPage';
import AdminLogin from './pages/admin/AdminLogin';
import BrokerSubmit from './pages/broker/SubmitProperty';
import AuthCallback from './pages/AuthCallback';
import SavedSearches from './pages/SavedSearches';
import SavedProperties from './pages/SavedProperties';
import Inbox from './pages/Inbox';
import Updates from './pages/Updates';
import Reels from './pages/Reels';
import InstallmentsPage from './pages/InstallmentsPage';
import Shorts from './pages/Shorts';
import ShortStayDetail from './pages/ShortStayDetail';
import Neighborhoods from './pages/Neighborhoods';
import InvestmentsPage from './pages/InvestmentsPage';
import About from './pages/About';
import AgenciesDirectory from './pages/AgenciesDirectory';
import FindAgent from './pages/FindAgent';
import Advertise from './pages/Advertise';
import OfficeLease from './pages/lease/OfficeLease';
import ShopLease from './pages/lease/ShopLease';
import WarehouseLease from './pages/lease/WarehouseLease';
import LandLease from './pages/lease/LandLease';
import SellHome from './pages/sell/SellHome';
import SellLand from './pages/sell/SellLand';
import FreeValuation from './pages/sell/FreeValuation';
import ApartmentSell from "./pages/sell/commercial/ApartmentSell";
import BuildingSell from "./pages/sell/commercial/BuildingSell";
import SchoolSell from "./pages/sell/commercial/SchoolSell";
import HospitalSell from "./pages/sell/commercial/HospitalSell";
import HotelSell from "./pages/sell/commercial/HotelSell";
import WarehouseSell from "./pages/sell/commercial/WarehouseSell";
import MarketReports from './pages/insights/MarketReports';
import InvestmentGuide from './pages/insights/InvestmentGuide';
import TaxGuide from './pages/insights/TaxGuide';
import BecomeAgent from './pages/BecomeAgent';
import BecomeAgency from './pages/BecomeAgency';
import BrokerProfile from './pages/BrokerProfile';
import BrokerDashboard from './pages/BrokerDashboard';
import WhatsAppGroups from './pages/WhatsAppGroups';
import AgencyRequests from './pages/AgencyRequests';
import AgentTraining from './pages/AgentTraining';

const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CurrencyProvider>
          <div className="min-h-screen bg-white flex flex-col">
            <TopNav />
            <div className="flex flex-1">
              <Sidebar />
              <main className="flex-1 pb-16 lg:pb-0">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/search" element={<SearchPage />} />
                  <Route path="/property/:id" element={<PropertyDetail />} />
                  <Route path="/buy" element={<SearchPage />} />
                  <Route path="/rent" element={<SearchPage />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/signup" element={<Signup />} />
                  <Route path="/owner-dashboard" element={<OwnerDashboard />} />
                  <Route path="/agent-dashboard" element={<AgentDashboard />} />
                  <Route path="/agent-dashboard-light" element={<AgentDashboardLight />} />
                  <Route path="/agent-hub" element={<AgentHub />} />
                  <Route path="/create-listing" element={<CreateListingWizard />} />
                  <Route path="/verify" element={<VerificationPage />} />
                  <Route path="/category/:category" element={<CategoryPage />} />
                  <Route path="/saved-searches" element={<SavedSearches />} />
                  <Route path="/saved-properties" element={<SavedProperties />} />
                  <Route path="/inbox" element={<Inbox />} />
                  <Route path="/updates" element={<Updates />} />
                  <Route path="/reels" element={<Reels />} />
                  <Route path="/installments" element={<InstallmentsPage />} />
                  <Route path="/investments" element={<InvestmentsPage />} />
                  <Route path="/shorts" element={<Shorts />} />
                  <Route path="/short-stay/:id" element={<ShortStayDetail />} />
                  <Route path="/neighborhoods" element={<Neighborhoods />} />
                  <Route path="/feed" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/agencies" element={<AgenciesDirectory />} />
                  <Route path="/find-agent" element={<FindAgent />} />
                  <Route path="/advertise" element={<Advertise />} />
                  <Route path="/lease/office" element={<OfficeLease />} />
                  <Route path="/lease/shop" element={<ShopLease />} />
                  <Route path="/lease/warehouse" element={<WarehouseLease />} />
                  <Route path="/lease/land" element={<LandLease />} />
                  <Route path="/sell/home" element={<SellHome />} />
                  <Route path="/sell/land" element={<SellLand />} />
                  <Route path="/sell/valuation" element={<FreeValuation />} />
                  <Route path="/sell/commercial/apartment" element={<ApartmentSell />} />
                  <Route path="/sell/commercial/building" element={<BuildingSell />} />
                  <Route path="/sell/commercial/school" element={<SchoolSell />} />
                  <Route path="/sell/commercial/hospital" element={<HospitalSell />} />
                  <Route path="/sell/commercial/hotel" element={<HotelSell />} />
                  <Route path="/sell/commercial/warehouse" element={<WarehouseSell />} />
                  <Route path="/insights/reports" element={<MarketReports />} />
                  <Route path="/insights/invest" element={<InvestmentGuide />} />
                  <Route path="/insights/tax" element={<TaxGuide />} />
                  <Route path="/become-agent" element={<BecomeAgent />} />
                  <Route path="/become-agency" element={<BecomeAgency />} />
                  <Route path="/post-listing" element={<PostListing />} />
                  <Route path="/services/:service" element={<ServicesPage />} />
                  <Route path="/services" element={<ServicesPage />} />
                  <Route path="/admin/login" element={<AdminLogin />} />
                  <Route path="/broker/submit" element={<BrokerSubmit />} />
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  <Route path="/broker/profile" element={<BrokerProfile />} />
                  <Route path="/broker/dashboard" element={<BrokerDashboard />} />
                  <Route path="/whatsapp-groups" element={<WhatsAppGroups />} />
                  <Route path="/agency/requests" element={<AgencyRequests />} />
                  <Route path="/agent/training" element={<AgentTraining />} />
                  <Route path="*" element={<Placeholder />} />
                </Routes>
              </main>
            </div>
            <MobileBottomBar />
            <BottomNav />
            <Footer />
          </div>
        </CurrencyProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;