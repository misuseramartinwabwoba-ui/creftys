import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Home, Briefcase, User, ChevronRight, Loader2, ArrowLeft,
  IdCard, Star, BadgeCheck, MapPin, Building2, Globe, Trees,
  Landmark, Key, Wallet, Plane, PiggyBank, Handshake, Users,
  TrendingUp, Quote, Heart,
} from 'lucide-react';
import { setSession, type UserRole } from '../utils/roles';

const API = '/api';

function normalizeUgPhone(input: string): string {
  const cleaned = input.replace(/[^0-9+]/g, '');
  if (cleaned.startsWith('+256')) return cleaned;
  if (cleaned.startsWith('256')) return '+' + cleaned;
  if (cleaned.startsWith('07')) return '+256' + cleaned.slice(1);
  if (cleaned.startsWith('7')) return '+256' + cleaned;
  return cleaned;
}

function validateNIN(nin: string): boolean {
  return /^[A-Z]{2}\d{10}[A-Z]{2}$/.test(nin.toUpperCase());
}

const VERTICALS = [
  { id: 'agent', title: 'Agents & Brokers', desc: 'List properties, earn commissions, build your reputation.', icon: Briefcase, gradient: 'from-blue-500 to-blue-700', role: 'agent' as UserRole, tag: 'Earn Income' },
  { id: 'owner', title: 'Property Owners', desc: 'Claim your property, verify ownership, get serious offers.', icon: Home, gradient: 'from-amber-500 to-amber-700', role: 'owner' as UserRole, tag: 'Sell & Verify' },
  { id: 'investor', title: 'Investors', desc: 'Find high-yield properties, track ROI, build your portfolio.', icon: TrendingUp, gradient: 'from-emerald-500 to-emerald-700', role: 'user' as UserRole, tag: 'Grow Wealth' },
  { id: 'diaspora', title: 'Diaspora Direct', desc: 'Buy land back home safely. Verified listings, no fraud.', icon: Plane, gradient: 'from-purple-500 to-purple-700', role: 'user' as UserRole, tag: 'Invest from Abroad' },
  { id: 'farmland', title: 'Farmland & Agriculture', desc: 'Large acreage, fertile soils. For commercial farming.', icon: Trees, gradient: 'from-green-600 to-green-800', role: 'user' as UserRole, tag: 'Large Acreage' },
  { id: 'tenant', title: 'Tenants & Renters', desc: 'Find verified rentals. No ghost listings. Pay securely.', icon: Key, gradient: 'from-cyan-500 to-cyan-700', role: 'user' as UserRole, tag: 'Find Rentals' },
  { id: 'landlord', title: 'Landlords', desc: 'Manage properties, screen tenants, collect rent digitally.', icon: Landmark, gradient: 'from-orange-500 to-orange-700', role: 'owner' as UserRole, tag: 'Manage & Earn' },
  { id: 'developer', title: 'Developers & Builders', desc: 'Showcase projects, sell off-plan, find investors.', icon: Building2, gradient: 'from-indigo-500 to-indigo-700', role: 'agent' as UserRole, tag: 'Sell Projects' },
];

const COMING_SOON = [
  { title: 'Property Managers', icon: Users, desc: 'Manage multiple properties for owners' },
  { title: 'Lawyers & Legal', icon: Shield, desc: 'Verify titles, handle transactions' },
  { title: 'Valuers & Surveyors', icon: MapPin, desc: 'Professional property assessment' },
  { title: 'Mortgage & Lending', icon: PiggyBank, desc: 'Home loans and financing' },
];

const TESTIMONIALS = [
  { name: 'Nakamya Sarah', role: 'Agent, Wakiso', text: 'OwnIt UG changed how I do business. The verification system means my clients trust me instantly. I have closed 12 deals this year alone.', rating: 5 },
  { name: 'Misu Martin', role: 'Team Lead, Kampala', text: 'The CPOL location proof is a game-changer. Diaspora clients can see I was physically at the property. No more doubt. No more ghost listings.', rating: 5 },
  { name: 'Dr. Okello James', role: 'Diaspora Buyer, UK', text: 'I bought 5 acres in Mukono without stepping foot in Uganda. The A5 soil-truth technology gave me confidence that the land exists and is verified.', rating: 5 },
  { name: 'Grace Auma', role: 'Property Owner, Kiwatule', text: 'I claimed my property and got verified within 48 hours. Now I receive serious offers only. No time-wasters.', rating: 4 },
];

export default function Signup() {
  const navigate = useNavigate();
  const [step, setStep] = useState<'landing' | 'auth' | 'otp'>('landing');
  const [selectedVertical, setSelectedVertical] = useState('');
  const [authMethod, setAuthMethod] = useState<'whatsapp' | 'nin'>('whatsapp');
  const [phone, setPhone] = useState('');
  const [nin, setNin] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');

  // Live counters from API
  const [liveStats, setLiveStats] = useState({
    properties: 0,
    districts: 0,
    agents: 0,
    users: 0,
  });

  useEffect(() => {
    // Fetch live counts
    fetch(`${API}/properties/counts`).then(r => r.json()).then(data => {
      const districts = Object.keys(data).length;
      const total = Object.values(data).reduce((s: number, v: any) => s + v, 0);
      setLiveStats(prev => ({
        ...prev,
        properties: total,
        districts,
      }));
    }).catch(() => {});
    // Agents count from properties
    fetch(`${API}/properties`).then(r => r.json()).then(data => {
      const agents = new Set(data.map((p: any) => p.agentPhone)).size;
      setLiveStats(prev => ({ ...prev, agents }));
    }).catch(() => {});
    // Start from stored values or 0
    const stored = JSON.parse(localStorage.getItem('ownit-live-stats') || '{"users":0}');
    setLiveStats(prev => ({ ...prev, users: stored.users || 0 }));
  }, []);

  // Increment user count when someone joins
  const incrementUsers = () => {
    const stored = JSON.parse(localStorage.getItem('ownit-live-stats') || '{}');
    stored.users = (stored.users || 0) + 1;
    localStorage.setItem('ownit-live-stats', JSON.stringify(stored));
  };

  const sendOtp = async () => {
    setError('');
    if (authMethod === 'nin' && !validateNIN(nin)) {
      setError('Please enter a valid NIN (e.g., CM1234567890AB)');
      return;
    }
    if (authMethod === 'whatsapp' && !phone) {
      setError('Please enter your WhatsApp number');
      return;
    }
    setLoading(true);
    const identifier = authMethod === 'nin' ? nin.toUpperCase() : normalizeUgPhone(phone);
    await fetch(`${API}/auth/request-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone) || identifier, nin: authMethod === 'nin' ? identifier : undefined }),
    });
    setOtpSent(true);
    setLoading(false);
  };

  const verifyOtp = async () => {
    if (otp.length < 4) return;
    setLoading(true);
    setError('');
    const identifier = authMethod === 'nin' ? nin.toUpperCase() : normalizeUgPhone(phone);
    const res = await fetch(`${API}/auth/verify-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone) || identifier, otp, nin: authMethod === 'nin' ? identifier : undefined }),
    });
    if (res.ok) {
      incrementUsers();
      const data = await res.json();
      const selected = VERTICALS.find(v => v.id === selectedVertical) || VERTICALS[0];
      const name = displayName || data.name || selected.title.split('&')[0].trim() + ' ' + (phone || nin).slice(-4);
      setSession({
        phone: normalizeUgPhone(phone) || nin,
        name,
        role: selected.role,
        trustLevel: data.trustLevel || (authMethod === 'nin' ? 'VERIFIED' : 'BASIC'),
      });
      if (selected.role === 'broker') navigate('/agent-dashboard');
      else if (selected.role === 'agency') navigate('/owner-dashboard');
      else navigate('/');
    } else {
      setError('Invalid OTP. Please try again.');
    }
    setLoading(false);
  };

  const selectVertical = (id: string) => {
    setSelectedVertical(id);
    setStep('auth');
  };

  if (step === 'landing') {
    return (
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1A56DB]/10 via-transparent to-amber-500/10" />
          <div className="max-w-6xl mx-auto px-4 py-16 md:py-20 relative">
            <div className="text-center max-w-3xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-[#1A56DB]/10 text-[#1A56DB] px-4 py-2 rounded-full text-sm font-medium mb-6">
                <BadgeCheck className="w-4 h-4" /> Uganda's Most Trusted Property Platform
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
                Own Land. <span className="text-[#1A56DB]">Own Truth.</span> Own Uganda.
              </h1>
              <p className="text-lg md:text-xl text-slate-600 mb-6 max-w-2xl mx-auto">
                One account. Every property vertical. Join thousands of Ugandans buying, selling, renting, and investing with verified soil-truth data.
              </p>
              
              {/* Live Counters */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mb-12">
                {[
                  { value: liveStats.properties.toLocaleString() || '0', label: 'Verified Properties', icon: Building2 },
                  { value: liveStats.agents.toLocaleString() || '0', label: 'Trusted Agents', icon: BadgeCheck },
                  { value: liveStats.districts.toLocaleString() || '0', label: 'Districts Covered', icon: MapPin },
                  { value: liveStats.users.toLocaleString() || '0', label: 'Active Users', icon: Users },
                ].map(stat => (
                  <div key={stat.label} className="bg-white rounded-2xl border p-4 text-center shadow-sm">
                    <stat.icon className="w-5 h-5 text-[#1A56DB] mx-auto mb-1" />
                    <div className="text-xl font-bold text-slate-900 animate-pulse">{stat.value}</div>
                    <div className="text-xs text-slate-500">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        
          {/* Quick Paths */}
          <div className="max-w-4xl mx-auto mb-12">
            <p className="text-center text-sm text-slate-500 mb-4">What brings you here today?</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: '🏠 Buy Property', desc: 'Browse verified listings', to: '/search?intent=FOR_SALE' },
                { label: '📋 Sell Property', desc: 'List with soil truth', to: '/agent/create' },
                { label: '🏢 Rent a Home', desc: 'Find rentals near you', to: '/search?intent=FOR_RENT' },
                { label: '🌍 Invest in Uganda', desc: 'Diaspora opportunities', to: '/search?intent=FOR_SALE&verified=true' },
                { label: '🔍 Check Agent', desc: 'Verify before you trust', to: '/agents' },
                { label: '📄 Value Property', desc: 'Get market insights', to: '/search' },
                { label: '🌾 Find Farmland', desc: 'Large acreage available', to: '/search?type=FARM_LAND' },
                { label: '🏗️ Development Land', desc: 'Commercial & residential', to: '/search?type=LAND' },
              ].map(path => (
                <a key={path.label} href={path.to}
                  className="bg-white border rounded-xl p-3 text-center hover:border-[#1A56DB] hover:shadow-sm transition group">
                  <div className="text-lg mb-1 group-hover:scale-110 transition">{path.label.split(' ')[0]}</div>
                  <p className="text-xs font-medium text-slate-700">{path.label.split(' ').slice(1).join(' ')}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{path.desc}</p>
                </a>
              ))}
            </div>
          </div>


        {/* Verticals Grid */}
        <div className="max-w-6xl mx-auto px-4 pb-12">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Choose Your Path</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Select the vertical that matches your needs. Access all verticals from a single account.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {VERTICALS.map(v => (
              <button key={v.id} onClick={() => selectVertical(v.id)}
                className="group bg-white rounded-2xl border p-5 text-left hover:shadow-lg hover:border-[#1A56DB] transition-all">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br ${v.gradient} mb-4 group-hover:scale-110 transition`}>
                  <v.icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="font-semibold text-slate-900">{v.title}</h3>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#1A56DB]/10 text-[#1A56DB] font-medium">{v.tag}</span>
                </div>
                <p className="text-sm text-slate-500">{v.desc}</p>
                <div className="flex items-center gap-1 mt-3 text-[#1A56DB] text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                  Get Started <ChevronRight className="w-4 h-4" />
                </div>
              </button>
            ))}
          </div>
          <div className="mt-10">
            <h3 className="text-lg font-semibold text-slate-900 text-center mb-6">More Verticals Coming Soon</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {COMING_SOON.map(v => (
                <div key={v.title} className="bg-slate-50 rounded-xl p-4 text-center border border-dashed border-slate-200">
                  <v.icon className="w-6 h-6 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-600">{v.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="bg-slate-50 py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Trusted by Ugandans</h2>
              <p className="text-slate-600">See what our users say about OwnIt UG.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="bg-white rounded-2xl border p-6 shadow-sm">
                  <div className="flex items-center gap-1 mb-3">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className={`w-4 h-4 ${s < t.rating ? 'text-amber-400 fill-amber-400' : 'text-slate-200'}`} />
                    ))}
                  </div>
                  <div className="flex items-start gap-2 mb-3">
                    <Quote className="w-5 h-5 text-[#1A56DB]/30 shrink-0 mt-0.5" />
                    <p className="text-slate-700 text-sm leading-relaxed">{t.text}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center font-bold text-[#1A56DB] text-sm">
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{t.name}</p>
                      <p className="text-xs text-slate-500">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="bg-[#1A56DB] text-white py-12 text-center">
          <h2 className="text-2xl font-bold mb-2">One Account. Every Opportunity.</h2>
          <p className="text-blue-200 mb-6">Join now and access all property verticals as they launch.</p>
          <div className="flex gap-3 justify-center flex-wrap">
            {['Investor', 'Agent', 'Owner', 'Tenant'].map(r => (
              <button key={r} onClick={() => selectVertical(VERTICALS.find(v => v.title.includes(r))?.id || 'agent')}
                className="px-6 py-3 bg-white text-[#1A56DB] rounded-xl font-semibold hover:bg-blue-50 transition">
                I'm a {r}
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <button onClick={() => setStep('landing')} className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="text-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">
            {VERTICALS.find(v => v.id === selectedVertical)?.title || 'Join OwnIt UG'}
          </h2>
          <p className="text-slate-500 text-sm mt-1">Verify your identity to continue.</p>
        </div>
        <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
          <div className="flex bg-slate-100 rounded-xl p-1">
            <button onClick={() => setAuthMethod('whatsapp')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition ${authMethod === 'whatsapp' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}>
              💬 WhatsApp
            </button>
            <button onClick={() => setAuthMethod('nin')}
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition ${authMethod === 'nin' ? 'bg-white shadow text-slate-900' : 'text-slate-500'}`}>
              🆔 National ID
            </button>
          </div>
          <div>
            <label className="text-xs font-medium text-slate-500 block mb-1">Your Name (optional)</label>
            <input type="text" value={displayName} onChange={e => setDisplayName(e.target.value)}
              placeholder="e.g. Misu Martin" className="w-full border rounded-xl px-4 py-3 text-sm" />
          </div>
          {authMethod === 'whatsapp' ? (
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">WhatsApp Number *</label>
              <input type="text" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+2567XXXXXXXX" className="w-full border rounded-xl px-4 py-3 text-sm" />
            </div>
          ) : (
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">National ID Number (NIN) *</label>
              <input type="text" value={nin} onChange={e => setNin(e.target.value.toUpperCase())}
                placeholder="CM1234567890AB" maxLength={14} className="w-full border rounded-xl px-4 py-3 text-sm tracking-wider" />
            </div>
          )}
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {!otpSent ? (
            <button onClick={sendOtp} disabled={loading}
              className="w-full py-3.5 bg-[#1A56DB] text-white rounded-xl font-semibold text-sm disabled:opacity-50 hover:bg-blue-700 transition">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Send Verification Code'}
            </button>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Enter 4-digit Code</label>
                <input type="text" value={otp} onChange={e => setOtp(e.target.value)}
                  placeholder="••••" maxLength={4} className="w-full border rounded-xl px-4 py-3 text-sm text-center text-2xl tracking-widest" />
              </div>
              <button onClick={verifyOtp} disabled={loading || otp.length < 4}
                className="w-full py-3.5 bg-green-600 text-white rounded-xl font-semibold text-sm disabled:opacity-50 hover:bg-green-700 transition">
                {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Verify & Join'}
              </button>
            </div>
          )}
        </div>
        <div className="mt-6">
          <p className="text-xs text-slate-400 text-center mb-4">Or continue with</p>
          <div className="flex gap-3 justify-center">
            {[
              { label: 'WhatsApp', icon: '💬', color: 'bg-green-500 hover:bg-green-600', action: () => setAuthMethod('whatsapp') },
              { label: 'Google', icon: '𝐆', color: 'bg-white border hover:bg-slate-50 text-slate-700', action: () => alert('Google login coming soon') },
              { label: 'TikTok', icon: '🎵', color: 'bg-black hover:bg-slate-800', action: () => alert('TikTok login coming soon') },
            ].map(btn => (
              <button key={btn.label} onClick={btn.action}
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold text-white transition shadow-sm ${btn.color}`}>
                {btn.icon}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
