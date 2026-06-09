import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from 'react-router-dom';
import {
  Search, BadgeCheck, Users, TrendingUp, Phone, Share2, Copy, Check,
  Star, Shield, Award, MapPin, Home, MessageCircle,
  GraduationCap, Video, ArrowRight, Filter,
  Activity, BarChart3, Clock, Target, ChevronDown, ChevronUp,
  Zap, DollarSign, Briefcase, UserPlus, Loader2,
} from 'lucide-react';

const API = '/api';

function normalizeUgPhone(input: string): string {
  const cleaned = input.replace(/[^0-9+]/g, '');
  if (cleaned.startsWith('+256')) return cleaned;
  if (cleaned.startsWith('256')) return '+' + cleaned;
  if (cleaned.startsWith('07')) return '+256' + cleaned.slice(1);
  if (cleaned.startsWith('7')) return '+256' + cleaned;
  return cleaned;
}

interface Agent {
  id: string;
  name: string;
  phone: string;
  tier: string;
  trustLevel: number;
  verified: boolean;
  listingCount: number;
  cpolScore: number;
  district: string;
  primaryArea?: string;
  specialties: string[];
  responseTime?: string;
  conversionRate?: number;
  siteVisitsThisMonth?: number;
  dealsClosed?: number;
  commissionEarned?: number;
}

const MOCK_AGENTS: Agent[] = [
  { id: '1', name: 'Misu Martin', phone: '+256702346848', tier: 'TEAM_LEAD', trustLevel: 4, verified: true, listingCount: 45, cpolScore: 98, district: 'Kampala', primaryArea: 'Kitende • Entebbe Road Corridor', specialties: ['Land', 'Commercial'], responseTime: '< 5 min', conversionRate: 68, siteVisitsThisMonth: 23, dealsClosed: 12, commissionEarned: 45000000 },
  { id: '2', name: 'Sarah Nakamya', phone: '+256701234567', tier: 'CLOSER', trustLevel: 3, verified: true, listingCount: 28, cpolScore: 92, district: 'Wakiso', primaryArea: 'Najjera • Kira Corridor', specialties: ['Residential', 'Rentals'], responseTime: '< 10 min', conversionRate: 55, siteVisitsThisMonth: 15, dealsClosed: 8, commissionEarned: 28000000 },
  { id: '3', name: 'John Ssemakula', phone: '+256702345678', tier: 'HUNTER', trustLevel: 2, verified: false, listingCount: 12, cpolScore: 75, district: 'Mukono', specialties: ['Farmland'], responseTime: '< 30 min', conversionRate: 30, siteVisitsThisMonth: 8, dealsClosed: 2, commissionEarned: 6000000 },
  { id: '4', name: 'Grace Auma', phone: '+256703456789', tier: 'CLOSER', trustLevel: 3, verified: true, listingCount: 34, cpolScore: 95, district: 'Kampala', primaryArea: 'Kiwatule • Northern Bypass', specialties: ['Apartments', 'Short Stay'], responseTime: '< 3 min', conversionRate: 72, siteVisitsThisMonth: 19, dealsClosed: 10, commissionEarned: 35000000 },
  { id: '5', name: 'David Opio', phone: '+256704567890', tier: 'HUNTER', trustLevel: 1, verified: false, listingCount: 5, cpolScore: 60, district: 'Luwero', specialties: ['Land'], responseTime: '< 1 hr', conversionRate: 15, siteVisitsThisMonth: 3, dealsClosed: 0, commissionEarned: 0 },
  { id: '6', name: 'Faith Nabatanzi', phone: '+256705678901', tier: 'CLOSER', trustLevel: 3, verified: true, listingCount: 22, cpolScore: 88, district: 'Wakiso', primaryArea: 'Seguku • Lubowa Axis', specialties: ['Houses', 'Commercial'], responseTime: '< 15 min', conversionRate: 45, siteVisitsThisMonth: 12, dealsClosed: 5, commissionEarned: 18000000 },
];

const TRUST_LABELS: Record<number, { label: string; color: string; icon: any }> = {
  1: { label: 'Phone Verified', color: 'bg-slate-100 text-slate-600', icon: Phone },
  2: { label: 'Identity Verified', color: 'bg-blue-100 text-blue-700', icon: Shield },
  3: { label: 'Community Verified', color: 'bg-amber-100 text-amber-700', icon: Users },
  4: { label: 'Field Verified', color: 'bg-green-100 text-green-700', icon: BadgeCheck },
};

const TIER_LABELS: Record<string, string> = {
  HUNTER: 'Property Scout',
  CLOSER: 'Deal Closer',
  TEAM_LEAD: 'Team Lead',
};

const COURSES = [
  { title: 'CPOL for A5 Precision', desc: 'Master millimeter-accurate property verification.', icon: MapPin, duration: '8 min' },
  { title: 'Closing with Confidence', desc: 'Verified listings convert 5x faster.', icon: TrendingUp, duration: '12 min' },
  { title: 'WhatsApp Listing Shortcuts', desc: 'Submit via WhatsApp using bridge-core.', icon: MessageCircle, duration: '5 min' },
  { title: 'Mailo vs Freehold', desc: 'Uganda tenure systems explained.', icon: Shield, duration: '15 min' },
  { title: 'Building Buyer Trust', desc: 'Progressive trust model deep dive.', icon: Star, duration: '10 min' },
  { title: 'Dashboard & CRM', desc: 'Track CPOL, leads, and commissions.', icon: BarChart3, duration: '7 min' },
];

const CPOL_WEEKS = [
  { week: 'W1', visits: 8, verified: 6 },
  { week: 'W2', visits: 12, verified: 10 },
  { week: 'W3', visits: 15, verified: 13 },
  { week: 'W4', visits: 20, verified: 18 },
];

export default function AgentHub() {
  const [agents] = useState<Agent[]>(MOCK_AGENTS);
  const [search, setSearch] = useState('');
  const [filterTier, setFilterTier] = useState('');
  const [filterDistrict, setFilterDistrict] = useState('');
  const [filterVerified, setFilterVerified] = useState(false);
  const [invitePhone, setInvitePhone] = useState('');
  const [inviteSent, setInviteSent] = useState(false);
  const [copiedAgent, setCopiedAgent] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'directory' | 'dashboard' | 'learn' | 'invite'>('directory');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [loading, setLoading] = useState(false);

  const filtered = agents.filter(a => {
    if (search && !a.name.toLowerCase().includes(search.toLowerCase()) && !a.district.toLowerCase().includes(search.toLowerCase())) return false;
    if (filterTier && a.tier !== filterTier) return false;
    if (filterDistrict && a.district !== filterDistrict) return false;
    if (filterVerified && !a.verified) return false;
    return true;
  });

  const copyPhone = (phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedAgent(phone);
    setTimeout(() => setCopiedAgent(null), 2000);
  };

  const sendInvite = () => {
    if (!invitePhone) return;
    const normalized = normalizeUgPhone(invitePhone);
    const message = encodeURIComponent('Join OwnIt UG — Uganda\'s most trusted property marketplace. Verify listings with CPOL and earn more: https://ownitug.com/agent');
    window.open(`https://wa.me/${normalized.replace(/\+/g, '')}?text=${message}`, '_blank');
    setInviteSent(true);
    setTimeout(() => { setInviteSent(false); setInvitePhone(''); }, 3000);
  };

  const districts = [...new Set(agents.map(a => a.district))];
  const maxCPOL = Math.max(...CPOL_WEEKS.map(w => w.visits));
  const totalCommissions = agents.reduce((s, a) => s + (a.commissionEarned || 0), 0);
  const totalDeals = agents.reduce((s, a) => s + (a.dealsClosed || 0), 0);

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-6">
      <div className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Agent Hub</h1>
            <p className="text-slate-500 text-sm mt-0.5">Build trust. Close faster. Verified agents across Uganda.</p>
          </div>
          <Link to="/agents/dashboard" className="text-sm text-[#1A56DB] font-medium flex items-center gap-1 hover:underline">
            Light Dashboard <ChevronRight className="w-3 h-3" />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Verified Agents', value: agents.filter(a => a.verified).length, icon: BadgeCheck, color: 'text-green-600 bg-green-50' },
          { label: 'Total Listings', value: agents.reduce((s, a) => s + a.listingCount, 0), icon: Home, color: 'text-blue-600 bg-blue-50' },
          { label: 'Total Deals', value: totalDeals, icon: Briefcase, color: 'text-purple-600 bg-purple-50' },
          { label: 'Commissions', value: 'UGX ' + (totalCommissions / 1000000).toFixed(0) + 'M', icon: DollarSign, color: 'text-amber-600 bg-amber-50' },
        ].map(s => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white border rounded-xl p-4">
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${s.color} mb-2`}><Icon className="w-4 h-4" /></div>
              <div className="text-2xl font-bold text-slate-900">{s.value}</div>
              <div className="text-xs text-slate-500">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="flex gap-4 mb-6 border-b border-slate-200 overflow-x-auto">
        {[
          { id: 'directory' as const, label: 'Directory', icon: Users },
          { id: 'dashboard' as const, label: 'Performance', icon: BarChart3 },
          { id: 'learn' as const, label: 'Learning', icon: GraduationCap },
          { id: 'invite' as const, label: 'Invite', icon: UserPlus },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`pb-2 text-sm font-medium flex items-center gap-1.5 whitespace-nowrap ${activeTab === tab.id ? 'text-[#1A56DB] border-b-2 border-[#1A56DB]' : 'text-slate-500 hover:text-slate-700'}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'directory' && (
        <>
          <div className="flex flex-wrap gap-2 mb-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Search agents..." className="w-full border rounded-lg pl-9 pr-3 py-2.5 text-sm" />
            </div>
            <select value={filterTier} onChange={e => setFilterTier(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
              <option value="">All Tiers</option><option value="HUNTER">Scout</option><option value="CLOSER">Closer</option><option value="TEAM_LEAD">Lead</option>
            </select>
            <select value={filterDistrict} onChange={e => setFilterDistrict(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
              <option value="">All Districts</option>{districts.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <button onClick={() => setFilterVerified(!filterVerified)} className={`px-3 py-2 border rounded-lg text-sm flex items-center gap-1 ${filterVerified ? 'bg-green-50 text-green-700 border-green-300' : ''}`}>
              <BadgeCheck className="w-4 h-4" /> Verified
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filtered.map(agent => {
              const trust = TRUST_LABELS[agent.trustLevel];
              const TrustIcon = trust.icon;
              return (
                <div key={agent.id} className="bg-white border rounded-xl p-5 hover:border-[#1A56DB] hover:shadow-md transition cursor-pointer" onClick={() => setSelectedAgent(selectedAgent?.id === agent.id ? null : agent)}>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#1A56DB]/10 flex items-center justify-center font-bold text-[#1A56DB] text-sm">
                        {agent.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <h3 className="font-semibold text-slate-900">{agent.name}</h3>
                        <p className="text-xs text-slate-500 flex items-center gap-1"><MapPin className="w-3 h-3" />{agent.primaryArea || agent.district}</p>
                      </div>
                    </div>
                    {agent.verified && <BadgeCheck className="w-5 h-5 text-green-600 shrink-0" />}
                  </div>
                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium flex items-center gap-1 ${trust.color}`}><TrustIcon className="w-3 h-3" /> {trust.label}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 font-medium">{TIER_LABELS[agent.tier] || agent.tier}</span>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-medium">CPOL {agent.cpolScore}%</span>
                  </div>
                  {selectedAgent?.id === agent.id && (
                    <div className="mb-3 p-3 bg-slate-50 rounded-lg space-y-2 text-xs">
                      <div className="grid grid-cols-2 gap-2">
                        <div><span className="text-slate-500">Listings:</span> <span className="font-medium">{agent.listingCount}</span></div>
                        <div><span className="text-slate-500">Deals:</span> <span className="font-medium">{agent.dealsClosed}</span></div>
                        <div><span className="text-slate-500">Response:</span> <span className="font-medium">{agent.responseTime}</span></div>
                        <div><span className="text-slate-500">Conversion:</span> <span className="font-medium">{agent.conversionRate}%</span></div>
                      </div>
                      <div className="flex gap-1 flex-wrap">{agent.specialties.map(s => <span key={s} className="bg-white px-2 py-0.5 rounded border text-[10px]">{s}</span>)}</div>
                    </div>
                  )}
                  <div className="flex gap-2">
                    <a href={`https://wa.me/${agent.phone.replace(/\+/g, '')}`} target="_blank" rel="noreferrer" onClick={e => e.stopPropagation()}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-green-600 text-white rounded-lg text-xs font-medium hover:bg-green-700">
                      <MessageCircle className="w-3 h-3" /> WhatsApp
                    </a>
                    <button onClick={e => { e.stopPropagation(); copyPhone(agent.phone); }}
                      className="px-3 py-2 border rounded-lg text-xs flex items-center gap-1 hover:bg-slate-50">
                      {copiedAgent === agent.phone ? <Check className="w-3 h-3 text-green-500" /> : <Phone className="w-3 h-3" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {activeTab === 'dashboard' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Listings', value: agents.reduce((s, a) => s + a.listingCount, 0), icon: Home, color: 'text-blue-600 bg-blue-50' },
              { label: 'Site Visits (mo)', value: agents.reduce((s, a) => s + (a.siteVisitsThisMonth || 0), 0), icon: Target, color: 'text-green-600 bg-green-50' },
              { label: 'Avg Conversion', value: Math.round(agents.reduce((s, a) => s + (a.conversionRate || 0), 0) / agents.length) + '%', icon: TrendingUp, color: 'text-purple-600 bg-purple-50' },
              { label: 'Total Commission', value: 'UGX ' + (totalCommissions / 1000000).toFixed(0) + 'M', icon: DollarSign, color: 'text-amber-600 bg-amber-50' },
            ].map(kpi => {
              const Icon = kpi.icon;
              return (
                <div key={kpi.label} className="bg-white border rounded-xl p-4">
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${kpi.color} mb-2`}><Icon className="w-4 h-4" /></div>
                  <div className="text-2xl font-bold text-slate-900">{kpi.value}</div>
                  <div className="text-xs text-slate-500">{kpi.label}</div>
                </div>
              );
            })}
          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Activity className="w-5 h-5 text-[#1A56DB]" /> CPOL Activity</h3>
            <div className="space-y-3">
              {CPOL_WEEKS.map(w => (
                <div key={w.week} className="flex items-center gap-3">
                  <span className="text-xs text-slate-500 w-8">{w.week}</span>
                  <div className="flex-1 h-6 bg-slate-100 rounded-full overflow-hidden flex">
                    <div className="bg-[#1A56DB] h-full flex items-center justify-end px-2 text-xs text-white font-medium" style={{ width: `${(w.verified / maxCPOL) * 100}%` }}>{w.verified}</div>
                    {w.visits > w.verified && <div className="bg-slate-300 h-full flex items-center px-2 text-xs text-slate-600" style={{ width: `${((w.visits - w.verified) / maxCPOL) * 100}%` }}>+{w.visits - w.verified}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border rounded-xl p-5">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Award className="w-5 h-5 text-amber-500" /> Top Performers</h3>
            {[...agents].sort((a, b) => b.cpolScore - a.cpolScore).slice(0, 5).map((agent, i) => {
              const trust = TRUST_LABELS[agent.trustLevel];
              return (
                <div key={agent.id} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold text-slate-400 w-6">#{i + 1}</span>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{agent.name}</p>
                      <p className="text-xs text-slate-500">{agent.district}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full ${trust.color}`}>{trust.label}</span>
                    <span className="text-sm font-bold text-[#1A56DB]">{agent.cpolScore}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {activeTab === 'learn' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {COURSES.map(course => (
            <div key={course.title} className="bg-white border rounded-xl p-5 hover:border-[#1A56DB] hover:shadow-md transition cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-[#1A56DB]/10 flex items-center justify-center mb-3"><course.icon className="w-5 h-5 text-[#1A56DB]" /></div>
              <h3 className="font-semibold text-slate-900 mb-1">{course.title}</h3>
              <p className="text-xs text-slate-500 mb-3">{course.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400 flex items-center gap-1"><Video className="w-3 h-3" /> {course.duration}</span>
                <span className="text-xs text-[#1A56DB] font-medium flex items-center gap-1">Start <ArrowRight className="w-3 h-3" /></span>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'invite' && (
        <div className="max-w-md mx-auto bg-white border rounded-xl p-6 text-center">
          <UserPlus className="w-16 h-16 text-[#1A56DB] mx-auto mb-4" />
          <h2 className="text-xl font-bold text-slate-900 mb-2">Invite an Agent</h2>
          <p className="text-sm text-slate-500 mb-6">Know a great broker? Invite them via WhatsApp and earn UGX 50,000 per referral.</p>
          <div className="space-y-4">
            <input type="text" value={invitePhone} onChange={e => setInvitePhone(e.target.value)} placeholder="Agent's WhatsApp (+2567...)" className="w-full border rounded-lg px-4 py-3 text-sm text-center" />
            <button onClick={sendInvite} disabled={!invitePhone || inviteSent}
              className="w-full py-3 bg-green-600 text-white rounded-lg font-medium disabled:opacity-50 flex items-center justify-center gap-2">
              <MessageCircle className="w-4 h-4" /> {inviteSent ? '✓ Sent!' : 'Send WhatsApp Invite'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}