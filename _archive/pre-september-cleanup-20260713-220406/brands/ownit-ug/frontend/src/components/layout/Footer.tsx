import { Link } from 'react-router-dom';
import { 
  FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaGithub 
} from 'react-icons/fa';
import { Shield, Cpu, Award, Globe, MapPin, Phone, Mail, Clock, CheckCircle, Heart, Building2, Key, Home, Sprout, TrendingUp, Users, Wallet, Plane, Landmark, ExternalLink } from 'lucide-react';

const FOOTER_SECTIONS = [
  {
    title: 'For Buyers',
    links: [
      { label: 'Search Properties', to: '/search' },
      { label: 'Buy with Installments', to: '/installments' },
      { label: 'Mortgage Guide', to: '/mortgage-guide' },
      { label: 'Title Verification', to: '/title-verification' },
      { label: 'Buyer FAQ', to: '/buyer-faq' },
    ],
  },
  {
    title: 'For Sellers',
    links: [
      { label: 'List Your Property', to: '/agent/create' },
      { label: 'Pricing Guide', to: '/pricing-guide' },
      { label: 'Seller FAQ', to: '/seller-faq' },
      { label: 'Owner Dashboard', to: '/owner/dashboard' },
    ],
  },
  {
    title: 'For Investors',
    links: [
      { label: 'Land Banking', to: '/land-banking' },
      { label: 'Fractional Ownership', to: '/fractional' },
      { label: 'Rental Portfolio', to: '/rental-portfolio' },
      { label: 'Diaspora Investment', to: '/diaspora-investment' },
      { label: 'ROI Calculator', to: '/roi-calculator' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Land Tenure Guide', to: '/tenure-guide' },
      { label: 'Property Valuation', to: '/valuation' },
      { label: 'Blog', to: '/blog' },
      { label: 'News', to: '/news' },
      { label: 'FAQs', to: '/faqs' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Creftys AL', to: '/about' },
      { label: 'Careers', to: '/careers' },
      { label: 'Press', to: '/press' },
      { label: 'Contact', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
];

const SOCIALS = [
  { icon: FaFacebook, href: 'https://facebook.com/ownitug', label: 'Facebook' },
  { icon: FaTwitter, href: 'https://twitter.com/ownitug', label: 'Twitter' },
  { icon: FaInstagram, href: 'https://instagram.com/ownitug', label: 'Instagram' },
  { icon: FaLinkedin, href: 'https://linkedin.com/company/ownitug', label: 'LinkedIn' },
  { icon: FaYoutube, href: 'https://youtube.com/ownitug', label: 'YouTube' },
  { icon: FaGithub, href: 'https://github.com/creftys/ownit-ug', label: 'GitHub' },
];

const QUICK_LINKS = [
  { label: 'Property for Sale', href: '/search?intent=FOR_SALE' },
  { label: 'Property for Rent', href: '/search?intent=FOR_RENT' },
  { label: 'Land for Sale', href: '/search?type=LAND' },
  { label: 'Commercial Property', href: '/search?type=COMMERCIAL' },
  { label: 'Farmlands', href: '/search?type=FARM_LAND' },
  { label: 'Installment Properties', href: '/search?installments=true' },
  { label: 'Diaspora Ready', href: '/search?diaspora=true' },
  { label: 'Verified Listings', href: '/search?verified=true' },
];

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-400">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Top Section - Brand + Social */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 pb-8 border-b border-slate-800">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="text-2xl font-bold text-white mb-2">OwnIt UG</h3>
            <p className="text-sm text-slate-400 max-w-md">
              Uganda's most trusted property platform. Powered by <span className="text-emerald-400 font-semibold">Creftys AL</span>.
            </p>
          </div>
          <div className="flex gap-4">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                aria-label={social.label}
              >
                <social.icon className="w-4 h-4 text-slate-400" />
              </a>
            ))}
          </div>
        </div>

        {/* Links Grid - 5 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2 text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.to} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quick Links Bar */}
        <div className="mb-8 pt-4 border-t border-slate-800">
          <p className="text-xs text-slate-500 uppercase tracking-wider mb-3 text-center">Popular Searches</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            {QUICK_LINKS.map((link) => (
              <Link key={link.label} to={link.href} className="text-xs hover:text-white transition-colors">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Trust & Compliance */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 pt-4 border-t border-slate-800">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-white text-sm font-medium">Bank-Grade Security</p>
              <p className="text-xs">AES-256 encryption • ISO 27001</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Cpu className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-white text-sm font-medium">AI-Powered Platform</p>
              <p className="text-xs">Fraud detection • Title verification</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-emerald-400" />
            <div>
              <p className="text-white text-sm font-medium">Trusted by Thousands</p>
              <p className="text-xs">12,400+ successful transactions</p>
            </div>
          </div>
        </div>

        {/* Contact & Legal */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-slate-800 text-xs">
          <div className="flex flex-wrap justify-center gap-4 mb-4 md:mb-0">
            <a href="mailto:support@ownit.ug" className="flex items-center gap-1 hover:text-white">
              <Mail className="w-3 h-3" /> support@ownit.ug
            </a>
            <a href="tel:+256312123456" className="flex items-center gap-1 hover:text-white">
              <Phone className="w-3 h-3" /> +256 312 123456
            </a>
            <a href="https://mlhud.go.ug/title-search" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-white">
              <CheckCircle className="w-3 h-3" /> Verify Land Title (UGX 10,000)
            </a>
          </div>
          <p className="text-center">
            © {new Date().getFullYear()} OwnIt UG. Built by <span className="text-emerald-400 font-semibold">Creftys AL</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
