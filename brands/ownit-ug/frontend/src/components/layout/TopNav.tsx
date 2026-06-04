import { NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { useState, useEffect, useRef, useCallback } from 'react';
import logoIcon from '../../assets/ownit-logo.svg';
import { useAuth } from '../../hooks/useAuth';
import { AuthModal } from '../common/AuthModal';

/* ─── Types ─── */
interface DropdownItem { label: string; to: string }
interface DropdownSection { header?: string; items: DropdownItem[]; isResource?: boolean }

/* ─── Mega Menu Data ─── */
const buySections: DropdownSection[] = [
  { header: 'Properties for Sale', items: [
    { label: 'Residential', to: '/buy/residential' }, { label: 'Commercial', to: '/buy/commercial' },
    { label: 'Land', to: '/buy/land' }, { label: 'Farmland', to: '/buy/farmland' },
    { label: 'New Developments', to: '/buy/new-developments' }, { label: 'Condos', to: '/buy/condos' },
    { label: 'Townhouses', to: '/buy/townhouses' }, { label: 'Multi‑family', to: '/buy/multi-family' }
  ]},
  { header: 'Resources', items: [
    { label: 'Buying Guide', to: '/buy/guide' }, { label: 'Mortgage Info', to: '/buy/mortgage' },
    { label: 'Property Search', to: '/search' }, { label: 'Agent Finder', to: '/find-agent' }
  ], isResource: true },
];

const rentSections: DropdownSection[] = [
  { header: 'Properties for Rent', items: [
    { label: 'Residential', to: '/rent/residential' }, { label: 'Commercial', to: '/rent/commercial' },
    { label: 'Short Stay', to: '/rent/short-stay' }, { label: 'Apartments', to: '/rent/apartments' },
    { label: 'Houses', to: '/rent/houses' }, { label: 'Condos', to: '/rent/condos' },
    { label: 'Townhouses', to: '/rent/townhouses' }, { label: 'Student Housing', to: '/rent/student' }
  ]},
  { header: 'Resources', items: [
    { label: 'Rental Guide', to: '/rent/guide' }, { label: 'Post a Rental', to: '/rent/post-property' },
    { label: 'Rent Calculator', to: '/rent/calculator' }, { label: 'Tenant Rights', to: '/rent/rights' }
  ], isResource: true },
];

const sellSections: DropdownSection[] = [
  { header: 'Sell Your Property', items: [
    { label: 'Sell Your Home', to: '/sell/home' }, { label: 'Sell Land', to: '/sell/land' },
    { label: 'Sell Commercial', to: '/sell/commercial' }, { label: 'Sell Farmland', to: '/sell/farmland' },
    { label: 'Sell a Building', to: '/sell/building' }, { label: 'Sell a Unit', to: '/sell/unit' },
    { label: 'Free Valuation', to: '/sell/valuation' }, { label: 'Agent Assistance', to: '/find-agent' }
  ]},
  { header: 'Resources', items: [
    { label: 'Seller Guide', to: '/sell/guide' }, { label: 'Pricing Tips', to: '/sell/pricing' },
    { label: 'Marketing Tools', to: '/sell/marketing' }, { label: 'Legal Help', to: '/sell/legal' }
  ], isResource: true },
];

const investSections: DropdownSection[] = [
  { header: 'Investment Opportunities', items: [
    { label: 'Diaspora Direct', to: '/diaspora' }, { label: 'Farmland', to: '/farmland' },
    { label: 'Fractional Ownership', to: '/invest/fractional' }, { label: 'Installments', to: '/installments' },
    { label: 'REITs', to: '/invest/reits' }, { label: 'Crowdfunding', to: '/invest/crowdfunding' },
    { label: 'ROI Calculator', to: '/invest/roi' }, { label: 'Market Reports', to: '/invest/reports' }
  ]},
  { header: 'Resources', items: [
    { label: 'Investment Guide', to: '/invest/guide' }, { label: 'Risk Assessment', to: '/invest/risk' },
    { label: 'Tax Benefits', to: '/invest/tax' }, { label: 'Portfolio Builder', to: '/invest/portfolio' }
  ], isResource: true },
];

const findAgentSections: DropdownSection[] = [
  { header: 'Find an Agent', items: [
    { label: 'Agent Directory', to: '/find-agent' }, { label: 'Agent Verification', to: '/trust' },
    { label: 'Become an Agent', to: '/agent/profile' }, { label: 'Agent Dashboard', to: '/agent' },
    { label: 'Lead Management', to: '/agent/leads' }, { label: 'Commission Tracker', to: '/agent/commissions' },
    { label: 'Training', to: '/agent/training' }, { label: 'Marketing Hub', to: '/agent/marketing' }
  ]},
  { header: 'Resources', items: [
    { label: 'Agent Guide', to: '/agent/guide' }, { label: 'Certification', to: '/agent/certification' },
    { label: 'Legal Compliance', to: '/agent/legal' }, { label: 'Success Stories', to: '/agent/stories' }
  ], isResource: true },
];

const manageRentalsSections: DropdownSection[] = [
  { header: 'Manage Rentals', items: [
    { label: 'My Listings', to: '/agent/listings' }, { label: 'Applications', to: '/rental-applications' },
    { label: 'Lease Management', to: '/lease-management' }, { label: 'Tenant Screening', to: '/tenant-screening' },
    { label: 'Rent Collection', to: '/rent-collection' }, { label: 'Maintenance', to: '/maintenance' },
    { label: 'Reports', to: '/reports' }, { label: 'Settings', to: '/settings' }
  ]},
  { header: 'Resources', items: [
    { label: 'Rental Manager Guide', to: '/rental-manager-guide' }, { label: 'Pricing Tools', to: '/pricing-tools' },
    { label: 'Legal Templates', to: '/legal-templates' }, { label: 'FAQs', to: '/faqs' }
  ], isResource: true },
];

const advertiseSections: DropdownSection[] = [
  { header: 'Advertise with OwnIt', items: [
    { label: 'Listing Ads', to: '/advertise/listing-ads' }, { label: 'Agent Profile', to: '/advertise/agent-profile' },
    { label: 'Featured Listings', to: '/advertise/featured' }, { label: 'Email Campaigns', to: '/advertise/email' },
    { label: 'Social Media', to: '/advertise/social' }, { label: 'Billboards', to: '/advertise/billboards' },
    { label: 'SEO Services', to: '/advertise/seo' }, { label: 'Performance Reports', to: '/advertise/reports' }
  ]},
  { header: 'Resources', items: [
    { label: 'Advertising Guide', to: '/advertise/guide' }, { label: 'Case Studies', to: '/advertise/case-studies' },
    { label: 'Pricing', to: '/advertise/pricing' }, { label: 'Contact Sales', to: '/advertise/contact' }
  ], isResource: true },
];

const helpSections: DropdownSection[] = [
  { header: 'Find Help', items: [
    { label: 'Help Center', to: '/help' }, { label: 'Contact Support', to: '/help/contact' },
    { label: 'FAQs', to: '/faqs' }, { label: 'Community Forum', to: '/forum' },
    { label: 'Guides', to: '/guides' }, { label: 'Video Tutorials', to: '/tutorials' },
    { label: 'Webinars', to: '/webinars' }, { label: 'Glossary', to: '/glossary' }
  ]},
  { header: 'Resources', items: [
    { label: 'Buyer’s Guide', to: '/buy/guide' }, { label: 'Seller’s Guide', to: '/sell/guide' },
    { label: 'Renter’s Guide', to: '/rent/guide' }, { label: 'Investor’s Guide', to: '/invest/guide' }
  ], isResource: true },
];

/* ─── MegaDropdown Component ─── */
const MegaDropdown = ({ sections, label }: { sections: DropdownSection[]; label: string }) => {
  const [open, setOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleOpen = useCallback(() => {
    clearTimeout(timeoutRef.current);
    setOpen(true);
  }, []);

  const handleClose = useCallback(() => {
    timeoutRef.current = setTimeout(() => setOpen(false), 150);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setOpen(false);
      containerRef.current?.focus();
    }
  };

  const handleClick = () => setOpen(prev => !prev);

  useEffect(() => () => clearTimeout(timeoutRef.current), []);

  return (
    <div
      className="relative"
      ref={containerRef}
      onMouseEnter={handleOpen}
      onMouseLeave={handleClose}
      onFocus={handleOpen}
      onBlur={handleClose}
    >
      <button
        className="px-3 py-2 text-sm font-medium text-neutral-700 hover:text-primary-600 transition-colors duration-200 rounded-md whitespace-nowrap"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={handleClick}
      >
        {label}
        <ChevronDown className={`inline w-4 h-4 ml-1 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div
          className="absolute top-full left-0 mt-1 w-[600px] max-w-[90vw] bg-white rounded-lg shadow-2xl border border-neutral-200 p-6 z-50 flex gap-8 animate-in fade-in slide-in-from-top-2 duration-150"
          onKeyDown={handleKeyDown}
        >
          <div className="flex-1">
            {sections.filter(s => !s.isResource).map((section, idx) => (
              <div key={idx}>
                {section.header && <h3 className="text-sm font-bold text-neutral-900 mb-3">{section.header}</h3>}
                <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                  {section.items.map(item => (
                    <NavLink key={item.to} to={item.to} className="text-sm text-primary-600 hover:underline transition-colors" onClick={() => setOpen(false)}>{item.label}</NavLink>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="w-px bg-neutral-200" />
          <div className="w-48">
            {sections.filter(s => s.isResource).map((section, idx) => (
              <div key={idx}>
                {section.header && <h3 className="text-sm font-bold text-neutral-900 mb-3">{section.header}</h3>}
                <ul className="space-y-2">
                  {section.items.map(item => (
                    <li key={item.to}><NavLink to={item.to} className="text-sm text-primary-600 hover:underline transition-colors" onClick={() => setOpen(false)}>{item.label}</NavLink></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ─── Main TopNav Component ─── */
export default function TopNav() {
  const location = useLocation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const { showAuthModal, setShowAuthModal } = useAuth();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(e.target as Node)) setDrawerOpen(false);
    };
    if (drawerOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [drawerOpen]);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen && hamburgerRef.current) {
      hamburgerRef.current.focus();
    }
  }, [drawerOpen]);

  const closeDrawer = () => setDrawerOpen(false);

  return (
    <>
      <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-xl shadow-lg border-b border-transparent' : 'bg-white/85 backdrop-blur-xl border-b border-neutral-200'}`}>
        <div className="flex items-center justify-between px-4 lg:px-6 py-4 max-w-[1440px] mx-auto">
          {/* Left group – hidden on mobile */}
          <div className="hidden lg:flex flex-1 justify-center items-center gap-1">
            <MegaDropdown sections={buySections} label="Buy" />
            <MegaDropdown sections={rentSections} label="Rent" />
            <MegaDropdown sections={sellSections} label="Sell" />
            <MegaDropdown sections={investSections} label="Invest" />
            <MegaDropdown sections={findAgentSections} label="Find an Agent" />
          </div>

          {/* Logo */}
          <NavLink to="/" className="flex items-center gap-2 shrink-0 mx-0 lg:mx-8" aria-label="OwnIt UG Home">
            <img src={logoIcon} alt="OwnIt UG" className="h-8 w-auto" />
            <div className="text-2xl tracking-tight font-bold">
              <span className="text-black hover:text-secondary-600 transition-colors duration-200">OwnIt</span>
              <span className="text-primary-600 font-normal">UG</span>
            </div>
          </NavLink>

          {/* Right group – hidden on mobile */}
          <div className="hidden lg:flex flex-1 justify-center items-center gap-1">
            <MegaDropdown sections={manageRentalsSections} label="Manage Rentals" />
            <MegaDropdown sections={advertiseSections} label="Advertise" />
            <MegaDropdown sections={helpSections} label="Find Help" />
            <button
              onClick={() => setShowAuthModal(true)}
              className="ml-2 px-4 py-2 text-sm font-medium rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
            >
              Sign in
            </button>
            <button
              onClick={() => setShowAuthModal(true)}
              className="px-4 py-2 text-sm font-medium rounded-full border border-primary-600 text-primary-600 hover:bg-secondary-600 hover:text-white hover:border-secondary-600 transition-all"
            >
              Join
            </button>
          </div>

          {/* Mobile hamburger */}
          <button
            ref={hamburgerRef}
            onClick={() => setDrawerOpen(true)}
            className="p-1.5 rounded-md hover:bg-neutral-100 transition-colors lg:hidden"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6 text-neutral-800" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      {drawerOpen && <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md" onClick={closeDrawer} />}
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className={`fixed top-0 right-0 h-full w-80 max-w-[90vw] bg-white z-50 transform transition-transform duration-300 ${drawerOpen ? 'translate-x-0' : 'translate-x-full'}`}
        style={{ boxShadow: '-8px 0 30px rgba(0,0,0,0.1)' }}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-5 py-5 border-b border-neutral-100">
            <div>
              <h2 className="text-lg font-semibold text-neutral-900">OwnIt UG</h2>
              <p className="text-sm text-neutral-500 mt-0.5">Property investing made simple.</p>
            </div>
            <button onClick={closeDrawer} className="p-1 rounded-md hover:bg-neutral-100 transition-colors text-neutral-600">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Auth buttons in drawer */}
          <div className="px-5 py-6 border-b border-neutral-100 space-y-3">
            <button onClick={() => setShowAuthModal(true)} className="w-full py-3 text-center text-sm font-semibold rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors">Sign in</button>
            <button onClick={() => setShowAuthModal(true)} className="w-full py-3 text-center text-sm font-semibold rounded-lg border border-primary-600 text-primary-600 hover:bg-primary-50 transition-colors">Join</button>
          </div>

          {/* Navigation links */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-2">
            <div className="pb-2 border-b border-neutral-100">
              <p className="text-xs uppercase text-neutral-400 font-semibold mb-2">Explore</p>
              <NavLink to="/buy" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Buy</NavLink>
              <NavLink to="/rent" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Rent</NavLink>
              <NavLink to="/sell" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Sell</NavLink>
              <NavLink to="/invest" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Invest</NavLink>
              <NavLink to="/find-agent" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Find an Agent</NavLink>
            </div>
            <div>
              <p className="text-xs uppercase text-neutral-400 font-semibold mb-2">Tools</p>
              <NavLink to="/manage-rentals" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Manage Rentals</NavLink>
              <NavLink to="/advertise" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Advertise</NavLink>
              <NavLink to="/help" onClick={closeDrawer} className="block py-2 text-sm font-medium text-neutral-700 hover:text-primary-600">Find Help</NavLink>
            </div>
          </div>
        </div>
      </div>

      {/* Auth Modal */}
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </>
  );
}