import { Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './context/AuthProvider';
import { CurrencyProvider } from './contexts/CurrencyContext';
import TopNav from './components/layout/TopNav';
import Sidebar from './components/layout/Sidebar';
import MobileBottomBar from './components/layout/MobileBottomBar';
import Footer from './components/layout/Footer';
import FloatingContactButtons from './components/common/FloatingContactButtons';
import FloatingWhatsApp from './components/common/FloatingWhatsApp';
import FloatingPhone from './components/common/FloatingPhone';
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
                  <Route path="*" element={<Placeholder />} />
                </Routes>
              </main>
            </div>
            <MobileBottomBar />
            <Footer />
            <FloatingContactButtons />
            <FloatingWhatsApp />
            <FloatingPhone />
          </div>
        </CurrencyProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
