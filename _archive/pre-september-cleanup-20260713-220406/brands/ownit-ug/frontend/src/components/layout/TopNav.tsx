import { NavLink, useNavigate } from 'react-router-dom';
import { WifiOff } from 'lucide-react';
import { useState, useMemo, useCallback } from 'react';
import logoIcon from '../../assets/ownit-logo.svg';
import { useAuth } from '../../hooks/useAuth';
import { AuthModal } from '../common/AuthModal';
import { navigationConfig } from '../../config/navigation';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { MegaDropdown } from '../navigation/MegaDropdown';
import { UserMenu } from '../navigation/UserMenu';
import { MobileDrawer } from '../navigation/MobileDrawer';
import type { User } from '../../types/navigation';

export default function TopNav() {
  const { user, logout } = useAuth() as { user: User | null; logout: () => void };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register'>('login');
  const navigate = useNavigate();
  const isOnline = useOnlineStatus();

  const desktopNav = useMemo(() => [
    { key: 'buy', label: 'Buy', basePaths: ['/buy', '/property'] },
    { key: 'rent', label: 'Rent', basePaths: ['/rent'] },
    { key: 'sell', label: 'Sell', basePaths: ['/sell'] },
    { key: 'professionals', label: 'Professionals', basePaths: ['/find-agent', '/agencies', '/professionals'] },
    { key: 'insights', label: 'Insights', basePaths: ['/insights'] },
  ], []);

  const handleOpenAuth = useCallback((mode: 'login' | 'register') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  }, []);

  const handleListProperty = useCallback(() => {
    if (user) navigate('/create-listing');
    else handleOpenAuth('register');
  }, [user, navigate, handleOpenAuth]);

  const handleCloseMobile = useCallback(() => setMobileMenuOpen(false), []);

  const desktopNavItems = desktopNav.map(({ key, basePaths }) => (
    <MegaDropdown
      key={key}
      label={navigationConfig[key].label}
      sections={navigationConfig[key].sections}
      basePaths={basePaths}
    />
  ));

  return (
    <>
      {!isOnline && (
        <div className="fixed top-0 inset-x-0 z-[100] h-6 bg-amber-500 text-white text-xs flex items-center justify-center gap-1.5" aria-live="polite">
          <WifiOff size={12} /> You're offline — browsing cached listings
        </div>
      )}
      <header
        style={{ top: isOnline ? 0 : '1.5rem' }}
        className="sticky w-full bg-white/95 backdrop-blur-md border-b border-neutral-100 z-40 transition-all duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0" aria-label="OwnIt UG home">
            <img src={logoIcon} alt="OwnIt Uganda" className="h-8 w-auto" />
            <span className="text-xl font-black tracking-tight text-neutral-900">
              OwnIt<span className="text-secondary-600"> UG</span>
            </span>
          </NavLink>

          {/* Desktop navigation */}
          <nav className="hidden lg:flex items-center gap-1">{desktopNavItems}</nav>

          {/* Desktop actions */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={handleListProperty}
              className="px-4 py-2 text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg shadow-sm transition"
            >
              List Property
            </button>
            {user ? (
              <UserMenu userName={user.name} onLogout={logout} />
            ) : (
              <div className="flex items-center gap-3">
                <button onClick={() => handleOpenAuth('login')} className="text-sm font-medium text-neutral-700 hover:text-secondary-600 transition-colors px-3 py-2">
                  Sign In
                </button>
                <button onClick={() => handleOpenAuth('register')} className="text-sm font-medium text-white bg-secondary-600 hover:bg-secondary-700 transition-colors px-4 py-2 rounded-lg shadow-sm">
                  Join
                </button>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-md transition-colors"
            aria-label="Open navigation menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
          </button>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileMenuOpen}
        onClose={handleCloseMobile}
        desktopNav={desktopNav.map(({ key, label }) => ({ key, label, to: navigationConfig[key].sections[0]?.items[0]?.to || '/' }))}
        user={user}
        onAuth={handleOpenAuth}
        onLogout={logout}
      />

      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} initialMode={authModalMode} />
    </>
  );
}