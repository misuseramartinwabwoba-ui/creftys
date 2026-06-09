import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link } from 'react-router-dom';
import {
  Home, Eye, MessageCircle, PlusCircle, BadgeCheck,
  TrendingUp, Share2, Users, ChevronRight, Zap,
  Send, Copy, Check, Gift, Megaphone, Star, QrCode,
  Download, Link2, Video, ExternalLink,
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

export default function AgentDashboardLight() {
  const [tab, setTab] = useState<'home' | 'leads' | 'grow' | 'invite'>('home');
  const [properties, setProperties] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [invitePhone, setInvitePhone] = useState('');
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [referralLink, setReferralLink] = useState('');
  const agentPhone = normalizeUgPhone(localStorage.getItem('ownit-agent-phone') || '');
  const agentName = localStorage.getItem('ownit-agent-name') || 'Agent';

  useEffect(() => {
    if (!agentPhone) return;
    setReferralLink('https://ownitug.com/join/' + agentPhone.replace(/\+/g, ''));
    fetch(API + '/properties?agent=' + agentPhone).then(r => r.json()).then(setProperties).catch(() => {});
    fetch(API + '/leads?agent=' + agentPhone).then(r => r.json()).then(setLeads).catch(() => {});
  }, [agentPhone]);

  const stats = {
    listings: properties.length,
    leads: leads.length,
    verified: properties.filter((p: any) => p.verification === 'VERIFIED').length,
    views: properties.reduce((s: number, p: any) => s + (p.views || 0), 0),
  };

  const copyLink = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const shareWhatsApp = (msg: string) => {
    window.open('https://wa.me/?text=' + encodeURIComponent(msg), '_blank');
  };

  const sendInvite = () => {
    if (!invitePhone) return;
    const normalized = normalizeUgPhone(invitePhone);
    const msg = 'Join OwnIt UG — Uganda\'s #1 verified property marketplace. List properties, earn commissions, build trust. Join me: ' + referralLink;
    window.open('https://wa.me/' + normalized.replace(/\+/g, '') + '?text=' + encodeURIComponent(msg), '_blank');
    setSent(true);
    setTimeout(() => { setSent(false); setInvitePhone(''); }, 3000);
  };

  if (!agentPhone) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-[#1A56DB] to-blue-800">
        <div className="text-center text-white max-w-sm">
          <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-6 backdrop-blur">
            <Home className="w-10 h-10" />
          </div>
          <h1 className="text-2xl font-bold mb-2">OwnIt UG Agent</h1>
          <p className="text-blue-200 text-sm mb-8">Uganda's most trusted property marketplace. List. Earn. Grow.</p>
          <Link to="/login" className="inline-block w-full py-4 bg-white text-[#1A56DB] rounded-2xl font-bold text-lg">Get Started</Link>
          <p className="text-blue-300 text-xs mt-4">Join 500+ agents already earning</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-gradient-to-r from-[#1A56DB] to-blue-700 text-white px-4 py-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-xl font-bold">{agentName}</h1>
            <p className="text-blue-200 text-sm">{agentPhone}</p>
          </div>
          <Link to="/agent-hub" className="text-xs bg-white/20 px-3 py-1.5 rounded-full font-medium">
            Full Hub →
          </Link>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { v: stats.listings, l: 'Listings' },
            { v: stats.leads, l: 'Leads' },
            { v: stats.views, l: 'Views' },
          ].map(s => (
            <div key={s.l} className="bg-white/15 rounded-xl p-3 text-center backdrop-blur">
              <div className="text-2xl font-bold">{s.v}</div>
              <div className="text-xs text-blue-200">{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="px-4 -mt-4">
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'List Property', icon: PlusCircle, to: '/agent/create', color: 'bg-white text-[#1A56DB]' },
            { label: 'Share Profile', icon: Share2, action: () => shareWhatsApp('🏠 Check out my verified property listings on OwnIt UG! ' + referralLink), color: 'bg-white text-green-600' },
            { label: 'Invite Agent', icon: Gift, action: () => setTab('invite'), color: 'bg-white text-purple-600' },
          ].map(a => (
            a.to ? (
              <Link key={a.label} to={a.to}
                className={`${a.color} rounded-xl p-3 text-center text-xs font-medium shadow-sm flex flex-col items-center gap-1`}>
                <a.icon className="w-5 h-5" /> {a.label}
              </Link>
            ) : (
              <button key={a.label} onClick={a.action}
                className={`${a.color} rounded-xl p-3 text-center text-xs font-medium shadow-sm flex flex-col items-center gap-1`}>
                <a.icon className="w-5 h-5" /> {a.label}
              </button>
            )
          ))}
        </div>
      </div>

      <div className="px-4 mt-4 space-y-3">
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <Gift className="w-8 h-8" />
            <div>
              <h3 className="font-bold">Earn UGX 50,000 per Referral</h3>
              <p className="text-purple-200 text-xs">Invite agents. Earn when they list.</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white/15 rounded-xl p-2">
            <input type="text" value={referralLink} readOnly className="flex-1 bg-transparent text-sm text-white placeholder-purple-300 outline-none" />
            <button onClick={() => copyLink(referralLink)} className="px-3 py-1.5 bg-white text-purple-600 rounded-lg text-xs font-bold">
              {copied ? '✓ Copied' : 'Copy'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {[
            { label: 'WhatsApp', icon: MessageCircle, color: 'bg-green-600', action: () => shareWhatsApp('🏠 Join OwnIt UG — Uganda\'s #1 verified property marketplace. List, earn, grow: ' + referralLink) },
            { label: 'Share Link', icon: Send, color: 'bg-blue-600', action: () => shareWhatsApp('🏠 Uganda\'s #1 verified property marketplace. Join me: ' + referralLink) },
            { label: 'Copy Link', icon: Link2, color: 'bg-slate-600', action: () => copyLink(referralLink) },
            { label: 'Open Site', icon: ExternalLink, color: 'bg-slate-800', action: () => window.open(referralLink, '_blank') },
          ].map(s => (
            <button key={s.label} onClick={s.action}
              className={`${s.color} text-white rounded-xl p-3 flex items-center gap-2 text-sm font-medium`}>
              <s.icon className="w-4 h-4" /> {s.label}
            </button>
          ))}
        </div>

        <div className="bg-white border rounded-2xl p-4">
          <div className="flex items-center gap-3 mb-3">
            <Megaphone className="w-6 h-6 text-[#1A56DB]" />
            <h3 className="font-semibold text-slate-900">Marketing Kit</h3>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Poster', icon: Download, desc: 'Print-ready A4' },
              { label: 'Video', icon: Video, desc: 'WhatsApp status' },
              { label: 'QR Code', icon: QrCode, desc: 'Share instantly' },
            ].map(kit => (
              <button key={kit.label} className="bg-slate-50 rounded-xl p-3 text-center hover:bg-slate-100 transition">
                <kit.icon className="w-5 h-5 text-[#1A56DB] mx-auto mb-1" />
                <div className="text-xs font-medium text-slate-700">{kit.label}</div>
                <div className="text-[10px] text-slate-400">{kit.desc}</div>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t flex z-50">
        {[
          { id: 'home' as const, label: 'Home', icon: Home },
          { id: 'leads' as const, label: 'Leads', icon: MessageCircle },
          { id: 'grow' as const, label: 'Grow', icon: TrendingUp },
          { id: 'invite' as const, label: 'Invite', icon: Gift },
        ].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex-1 py-3 flex flex-col items-center gap-0.5 text-[10px] font-medium ${tab === t.id ? 'text-[#1A56DB]' : 'text-slate-400'}`}>
            <t.icon className="w-5 h-5" /> {t.label}
          </button>
        ))}
      </div>

      {tab !== 'home' && (
        <div className="px-4 py-4 mt-2">
          {tab === 'leads' && (
            <div>
              <h2 className="font-semibold text-slate-900 mb-3">Your Leads</h2>
              {leads.length === 0 ? (
                <div className="text-center py-10 text-slate-400">
                  <MessageCircle className="w-10 h-10 mx-auto mb-2" />
                  <p className="text-sm">No leads yet</p>
                  <p className="text-xs mt-1">Share your listings to get leads</p>
                </div>
              ) : (
                leads.map((lead: any, i: number) => (
                  <div key={i} className="bg-white border rounded-xl p-3 mb-2 flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">{lead.buyerName || 'Buyer'}</p>
                      <p className="text-xs text-slate-500">{lead.propertyId}</p>
                    </div>
                    <a href={'https://wa.me/' + (lead.agentPhone || agentPhone).replace(/\+/g, '')} target="_blank" rel="noreferrer"
                      className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1">
                      <MessageCircle className="w-3 h-3" /> Chat
                    </a>
                  </div>
                ))
              )}
            </div>
          )}

          {tab === 'grow' && (
            <div className="space-y-4">
              <h2 className="font-semibold text-slate-900">Grow Your Business</h2>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
                <h3 className="font-semibold text-amber-800 mb-2 flex items-center gap-2"><Zap className="w-5 h-5" /> Daily Actions</h3>
                {[
                  'Share 1 listing on WhatsApp Status',
                  'Invite 1 agent to join OwnIt UG',
                  'Post on your community WhatsApp group',
                  'Ask a past client for a referral',
                ].map((action, i) => (
                  <div key={i} className="flex items-center gap-2 py-1.5 text-sm text-amber-700">
                    <div className="w-5 h-5 rounded-full bg-amber-200 flex items-center justify-center text-xs font-bold text-amber-800">{i + 1}</div>
                    {action}
                  </div>
                ))}
              </div>
              <div className="bg-white border rounded-2xl p-4">
                <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Star className="w-5 h-5 text-amber-500" /> Top Agents This Week</h3>
                {['Misu M.', 'Grace A.', 'Sarah N.'].map((name, i) => (
                  <div key={i} className="flex items-center gap-2 py-1.5 text-sm">
                    <span className="font-bold text-slate-400 w-5">#{i + 1}</span>
                    <span className="text-slate-700">{name}</span>
                    <span className="ml-auto text-xs text-slate-400">12 deals</span>
                  </div>
                ))}
                <p className="text-xs text-slate-400 mt-2">Complete daily actions to climb the leaderboard</p>
              </div>
            </div>
          )}

          {tab === 'invite' && (
            <div className="text-center">
              <Gift className="w-16 h-16 text-purple-600 mx-auto mb-4" />
              <h2 className="font-semibold text-lg text-slate-900 mb-2">Invite an Agent</h2>
              <p className="text-sm text-slate-500 mb-4">Earn UGX 50,000 when they publish their first listing</p>
              <input type="text" value={invitePhone} onChange={e => setInvitePhone(e.target.value)}
                placeholder="Agent's WhatsApp (+2567...)" className="w-full border rounded-xl px-4 py-3 text-sm text-center mb-3" />
              <button onClick={sendInvite} disabled={!invitePhone || sent}
                className="w-full py-3.5 bg-green-600 text-white rounded-xl font-bold text-sm disabled:opacity-50 flex items-center justify-center gap-2">
                <MessageCircle className="w-5 h-5" /> {sent ? '✓ Sent!' : 'Send WhatsApp Invite'}
              </button>
              <div className="mt-4 p-3 bg-slate-50 rounded-xl">
                <p className="text-xs text-slate-500 mb-2">Or share your invite link:</p>
                <div className="flex items-center gap-2">
                  <input type="text" value={referralLink} readOnly className="flex-1 bg-white border rounded-lg px-3 py-2 text-xs" />
                  <button onClick={() => copyLink(referralLink)} className="px-3 py-2 bg-[#1A56DB] text-white rounded-lg text-xs font-medium">
                    {copied ? '✓' : 'Copy'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}