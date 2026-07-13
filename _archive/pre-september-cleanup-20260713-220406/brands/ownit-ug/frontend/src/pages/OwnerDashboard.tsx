import { useState, useEffect, useRef } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link, useParams } from 'react-router-dom';
import {
  Home, BadgeCheck, Clock, AlertTriangle, PlusCircle, Shield,
  FileText, Upload, X, Check, Loader2, Camera, IdCard, Landmark,
  ChevronRight, Eye, MessageCircle, Phone, Users, TrendingUp,
  DollarSign, Send, Star, Building2, User, MapPin, Calendar,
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

type VerificationStep = 'phone' | 'national_id' | 'documents' | 'review' | 'complete';

const DOCUMENT_LABELS = [
  'Land Title (Mailo/Freehold/Leasehold)',
  'Sale Agreement / Endagaano',
  'Survey Plan / Site Plan',
  'LC1 Letter of Attestation',
  'Passport Photo',
  'National ID Copy',
  'Kibanja Agreement',
  'Mutation Form',
  'Tax Receipt',
  'Building Approval',
  'Other Supporting Document',
];

export default function OwnerDashboard() {
  const [phone, setPhone] = useState(normalizeUgPhone(localStorage.getItem('ownit-agent-phone') || ''));
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('ownit-user'));
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [properties, setProperties] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [messages, setMessages] = useState<any[]>([]);
  const [showVerification, setShowVerification] = useState(false);
  const [activeTab, setActiveTab] = useState<'properties' | 'leads' | 'messages' | 'verify'>('properties');
  const [selectedProperty, setSelectedProperty] = useState<any>(null);
  const [showPropertyDetail, setShowPropertyDetail] = useState(false);
  const [offerAmount, setOfferAmount] = useState('');

  const [verification, setVerification] = useState<VerificationState>({
    step: 'phone',
    ninNumber: '',
    ninPhotoFront: null,
    ninPhotoBack: null,
    ninPhotoFrontPreview: '',
    ninPhotoBackPreview: '',
    documents: [],
    loading: false,
    error: '',
  });

  useEffect(() => {
    if (isLoggedIn && phone) {
      fetch(`${API}/properties?agent=${phone}`).then(r => r.json()).then(setProperties).catch(() => {});
      fetch(`${API}/leads?agent=${phone}`).then(r => r.json()).then(setLeads).catch(() => {});
    }
  }, [isLoggedIn, phone]);

  const sendOtp = async () => {
    setLoading(true);
    await fetch(`${API}/auth/request-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone) }),
    });
    setOtpSent(true);
    setLoading(false);
  };

  const verifyOtp = async () => {
    setLoading(true);
    const res = await fetch(`${API}/auth/verify-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone), otp }),
    });
    if (res.ok) {
      const data = await res.json();
      localStorage.setItem('ownit-user', JSON.stringify({ phone: normalizeUgPhone(phone), name: data.name || 'Owner', trustLevel: data.trustLevel || 'BASIC' }));
      localStorage.setItem('ownit-agent-phone', normalizeUgPhone(phone));
      setIsLoggedIn(true);
    } else {
      alert('Invalid OTP. Try again.');
    }
    setLoading(false);
  };

  const handleNinPhoto = (side: 'front' | 'back') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const preview = URL.createObjectURL(file);
    if (side === 'front') {
      setVerification(prev => ({ ...prev, ninPhotoFront: file, ninPhotoFrontPreview: preview }));
    } else {
      setVerification(prev => ({ ...prev, ninPhotoBack: file, ninPhotoBackPreview: preview }));
    }
  };

  const handleDocumentAdd = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const label = DOCUMENT_LABELS[0];
    const preview = URL.createObjectURL(file);
    setVerification(prev => ({
      ...prev,
      documents: [...prev.documents, { file, label, preview }],
    }));
    e.target.value = '';
  };

  const removeDocument = (index: number) => {
    setVerification(prev => ({
      ...prev,
      documents: prev.documents.filter((_, i) => i !== index),
    }));
  };

  const submitVerification = async () => {
    setVerification(prev => ({ ...prev, loading: true, error: '' }));
    try {
      const res = await fetch(`${API}/verification/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: normalizeUgPhone(phone),
          nin: verification.ninNumber,
          documents: verification.documents.map(d => d.label),
        }),
      });
      if (res.ok) {
        setVerification(prev => ({ ...prev, step: 'review', loading: false }));
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setVerification(prev => ({ ...prev, error: 'Failed to submit. Please try again.', loading: false }));
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-[#1A56DB]/10 rounded-3xl flex items-center justify-center mx-auto mb-4">
              <Shield className="w-10 h-10 text-[#1A56DB]" />
            </div>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Claim Your Properties</h1>
            <p className="text-slate-500 text-sm">
              Sign in to manage your listings, track leads, verify ownership, and communicate with agents.
            </p>
          </div>
          <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">WhatsApp Number</label>
              <input type="text" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+2567XXXXXXXX" className="w-full border rounded-xl px-4 py-3 text-sm" />
            </div>
            {!otpSent ? (
              <button onClick={sendOtp} disabled={loading || !phone}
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
                  {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Verify & Sign In'}
                </button>
              </div>
            )}
            <p className="text-xs text-slate-400 text-center">
              By continuing, you agree to OwnIt UG's terms. Your number is only used for verification.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const userTrust = JSON.parse(localStorage.getItem('ownit-user') || '{}');
  const trustLevel = userTrust.trustLevel || 'BASIC';
  const totalViews = properties.reduce((s: number, p: any) => s + (p.views || 0), 0);
  const totalLeads = leads.length;
  const verifiedCount = properties.filter((p: any) => p.verification === 'VERIFIED').length;

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{displayName}</h1>
          <p className="text-slate-500 text-sm">{phone} · <Link to="/owner" className="hover:underline">Owner Dashboard</Link></p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowVerification(true)}
            className="flex items-center gap-2 px-4 py-2 border border-[#1A56DB] text-[#1A56DB] rounded-lg text-sm font-medium hover:bg-blue-50 transition">
            <Shield className="w-4 h-4" /> Verify Identity
          </button>
          <Link to="/agent/create" className="flex items-center gap-2 px-4 py-2 bg-[#1A56DB] text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition">
            <PlusCircle className="w-4 h-4" /> List Property
          </Link>
        </div>
      </div>

      {/* Trust Level Banner */}
      <div className={`rounded-xl p-4 mb-6 flex items-center justify-between ${
        trustLevel === 'SOVEREIGN' ? 'bg-green-50 border border-green-200' :
        trustLevel === 'HIGH_TRUST' ? 'bg-blue-50 border border-blue-200' :
        trustLevel === 'VERIFIED' ? 'bg-amber-50 border border-amber-200' :
        'bg-slate-50 border border-slate-200'
      }`}>
        <div className="flex items-center gap-3">
          <Shield className={`w-6 h-6 ${trustLevel === 'SOVEREIGN' ? 'text-green-600' : trustLevel === 'HIGH_TRUST' ? 'text-blue-600' : trustLevel === 'VERIFIED' ? 'text-amber-600' : 'text-slate-400'}`} />
          <div>
            <p className="font-semibold text-slate-900">
              {trustLevel === 'SOVEREIGN' ? 'Sovereign Trust' : trustLevel === 'HIGH_TRUST' ? 'High Trust' : trustLevel === 'VERIFIED' ? 'Verified' : 'Basic Trust'}
            </p>
            <p className="text-xs text-slate-500">
              {trustLevel === 'SOVEREIGN' ? 'Full verification complete.' : 'Verify your identity and documents to build trust.'}
            </p>
          </div>
        </div>
        {trustLevel !== 'SOVEREIGN' && (
          <button onClick={() => { setShowVerification(true); setActiveTab('verify'); }}
            className="text-sm text-[#1A56DB] font-medium hover:underline flex items-center gap-1">
            Upgrade <ChevronRight className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'My Properties', value: properties.length, icon: Home, color: 'text-blue-600 bg-blue-50' },
          { label: 'Verified', value: verifiedCount, icon: BadgeCheck, color: 'text-green-600 bg-green-50' },
          { label: 'Total Views', value: totalViews, icon: Eye, color: 'text-purple-600 bg-purple-50' },
          { label: 'Leads', value: totalLeads, icon: MessageCircle, color: 'text-amber-600 bg-amber-50' },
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

      {/* Tabs */}
      <div className="flex gap-4 mb-6 border-b border-slate-200 overflow-x-auto">
        {[
          { id: 'properties' as const, label: 'My Properties', icon: Home },
          { id: 'leads' as const, label: 'Leads & Offers', icon: TrendingUp },
          { id: 'messages' as const, label: 'Messages', icon: MessageCircle },
          { id: 'verify' as const, label: 'Verification', icon: Shield },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`pb-2 text-sm font-medium flex items-center gap-1.5 whitespace-nowrap ${activeTab === tab.id ? 'text-[#1A56DB] border-b-2 border-[#1A56DB]' : 'text-slate-500 hover:text-slate-700'}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
            {tab.id === 'leads' && totalLeads > 0 && <span className="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{totalLeads}</span>}
          </button>
        ))}
      </div>

      {/* Properties Tab */}
      {activeTab === 'properties' && (
        <div>
          {properties.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border">
              <Home className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-700">No properties yet</h3>
              <p className="text-slate-500 text-sm mt-1 mb-4">List your first property or claim an existing one.</p>
              <Link to="/agent/create" className="inline-flex items-center gap-2 px-4 py-2 bg-[#1A56DB] text-white rounded-lg text-sm">
                <PlusCircle className="w-4 h-4" /> Create Listing
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {properties.map((p: any) => (
                <div key={p.id} className="bg-white border rounded-xl p-4 hover:border-[#1A56DB] transition cursor-pointer"
                  onClick={() => { setSelectedProperty(p); setShowPropertyDetail(true); }}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                      {p.images?.[0] ? <img src={p.images[0]} alt="" className="w-full h-full object-cover" /> : <Home className="w-8 h-8 text-slate-300 m-4" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-medium text-slate-900">{p.title || p.type}</h3>
                          <p className="text-xs text-slate-500">{[p.district, p.town].filter(Boolean).join(', ')}</p>
                        </div>
                        <span className="font-bold text-[#1A56DB]">UGX {(p.priceUgx || 0).toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-3 mt-2 text-xs">
                        <span className={`px-2 py-0.5 rounded-full ${p.verification === 'VERIFIED' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                          {(p.verification || 'PENDING').replace(/_/g, ' ')}
                        </span>
                        <span className="text-slate-400"><Eye className="inline w-3 h-3 mr-1" />{p.views || 0} views</span>
                        <span className="text-slate-400"><MessageCircle className="inline w-3 h-3 mr-1" />{p.leads || 0} leads</span>
                        {p.agentName && <span className="text-slate-400"><User className="inline w-3 h-3 mr-1" />{p.agentName}</span>}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Leads Tab */}
      {activeTab === 'leads' && (
        <div>
          {leads.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border">
              <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-700">No leads yet</h3>
              <p className="text-slate-500 text-sm mt-1">Leads and offers will appear here when buyers show interest.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {leads.map((lead: any, i: number) => (
                <div key={i} className="bg-white border rounded-xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-slate-900">{lead.buyerName || 'Interested Buyer'}</p>
                    <p className="text-xs text-slate-500">Property: {lead.propertyId}</p>
                    <p className="text-xs text-slate-400">{lead.timestamp || 'Recently'}</p>
                    {lead.offerAmount && <p className="text-sm font-semibold text-green-600 mt-1">Offer: UGX {Number(lead.offerAmount).toLocaleString()}</p>}
                  </div>
                  <div className="flex gap-2">
                    <a href={`https://wa.me/${(lead.agentPhone || phone).replace(/\+/g, '')}?text=Hi, regarding property ${lead.propertyId}`}
                      target="_blank" rel="noreferrer"
                      className="flex items-center gap-1 bg-green-600 text-white px-3 py-1.5 rounded-lg text-xs font-medium">
                      <MessageCircle className="w-3 h-3" /> Chat
                    </a>
                    <button className="flex items-center gap-1 border px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-slate-50">
                      <DollarSign className="w-3 h-3" /> Counter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Messages Tab */}
      {activeTab === 'messages' && (
        <div>
          {messages.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-xl border">
              <MessageCircle className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-700">No messages</h3>
              <p className="text-slate-500 text-sm mt-1">Messages from agents and buyers will appear here.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {messages.map((msg: any, i: number) => (
                <div key={i} className="bg-white border rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-medium text-slate-900">{msg.from}</p>
                    <span className="text-xs text-slate-400">{msg.time}</span>
                  </div>
                  <p className="text-sm text-slate-600">{msg.content}</p>
                  {msg.propertyId && (
                    <Link to={`/property/${msg.propertyId}`} className="text-xs text-[#1A56DB] hover:underline mt-2 inline-block">
                      View Property →
                    </Link>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Verification Tab */}
      {activeTab === 'verify' && (
        <div className="bg-white rounded-xl border p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-[#1A56DB]" /> Identity Verification
          </h2>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl">
              <IdCard className="w-8 h-8 text-blue-600" />
              <div>
                <h3 className="font-semibold text-slate-900">National ID (NIN)</h3>
                <p className="text-xs text-slate-500">Required by Ugandan law. Your data is encrypted.</p>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-slate-500 block mb-1">NIN Number</label>
              <input type="text" value={verification.ninNumber} onChange={e => setVerification(prev => ({ ...prev, ninNumber: e.target.value }))}
                placeholder="e.g. CM1234567890AB" className="w-full border rounded-xl px-4 py-3 text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Front of National ID</label>
                {verification.ninPhotoFrontPreview ? (
                  <div className="relative">
                    <img src={verification.ninPhotoFrontPreview} alt="" className="w-full h-32 object-cover rounded-xl border" />
                    <button onClick={() => setVerification(prev => ({ ...prev, ninPhotoFront: null, ninPhotoFrontPreview: '' }))}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow"><X className="w-3 h-3" /></button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-[#1A56DB] transition">
                    <Camera className="w-6 h-6 text-slate-400" />
                    <span className="text-xs text-slate-400 mt-1">Tap to capture</span>
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleNinPhoto('front')} />
                  </label>
                )}
              </div>
              <div>
                <label className="text-xs font-medium text-slate-500 block mb-1">Back of National ID</label>
                {verification.ninPhotoBackPreview ? (
                  <div className="relative">
                    <img src={verification.ninPhotoBackPreview} alt="" className="w-full h-32 object-cover rounded-xl border" />
                    <button onClick={() => setVerification(prev => ({ ...prev, ninPhotoBack: null, ninPhotoBackPreview: '' }))}
                      className="absolute top-1 right-1 bg-white rounded-full p-1 shadow"><X className="w-3 h-3" /></button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-[#1A56DB] transition">
                    <Camera className="w-6 h-6 text-slate-400" />
                    <span className="text-xs text-slate-400 mt-1">Tap to capture</span>
                    <input type="file" accept="image/*" capture="environment" className="hidden" onChange={handleNinPhoto('back')} />
                  </label>
                )}
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl mt-4">
              <Landmark className="w-8 h-8 text-amber-600" />
              <div>
                <h3 className="font-semibold text-slate-900">Land & Property Documents</h3>
                <p className="text-xs text-slate-500">Upload title, agreement, survey plan, or other proof of ownership.</p>
              </div>
            </div>
            <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-slate-300 rounded-xl cursor-pointer hover:border-[#1A56DB] transition">
              <Upload className="w-8 h-8 text-slate-400" />
              <span className="text-sm text-slate-500 mt-2">Tap to upload document</span>
              <span className="text-xs text-slate-400 mt-1">PDF, JPG, PNG up to 10MB</span>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" className="hidden" onChange={handleDocumentAdd} />
            </label>
            {verification.documents.length > 0 && (
              <div className="space-y-2">
                {verification.documents.map((doc, i) => (
                  <div key={i} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-slate-400" />
                      <div>
                        <p className="text-sm font-medium text-slate-700 truncate max-w-[200px]">{doc.file.name}</p>
                        <select value={doc.label} onChange={e => {
                          const updated = [...verification.documents];
                          updated[i] = { ...updated[i], label: e.target.value };
                          setVerification(prev => ({ ...prev, documents: updated }));
                        }} className="text-xs border rounded px-2 py-0.5 mt-1 bg-white">
                          {DOCUMENT_LABELS.map(l => <option key={l} value={l}>{l}</option>)}
                        </select>
                      </div>
                    </div>
                    <button onClick={() => removeDocument(i)} className="text-red-500"><X className="w-4 h-4" /></button>
                  </div>
                ))}
              </div>
            )}
            <button onClick={submitVerification} disabled={verification.loading}
              className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold text-sm disabled:opacity-50 flex items-center justify-center gap-2">
              {verification.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              Submit for Verification
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface VerificationState {
  step: VerificationStep;
  ninNumber: string;
  ninPhotoFront: File | null;
  ninPhotoBack: File | null;
  ninPhotoFrontPreview: string;
  ninPhotoBackPreview: string;
  documents: { file: File; label: string; preview: string }[];
  loading: boolean;
  error: string;
}
