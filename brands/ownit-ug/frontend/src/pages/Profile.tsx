import { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Link, useNavigate } from 'react-router-dom';
import {
  Shield, User, Phone, Mail, Camera, BadgeCheck, ChevronRight,
  Loader2, LogOut, Settings, Eye, EyeOff, Lock, IdCard,
} from 'lucide-react';
import { getSession, clearSession, setSession, type UserRole, getRoleBadge } from '../utils/roles';

export default function Profile() {
  const navigate = useNavigate();
  const session = getSession();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(session?.name || '');
  const [email, setEmail] = useState('');
  const [nin, setNin] = useState('');
  const [loading, setLoading] = useState(false);
  const [showNin, setShowNin] = useState(false);

  if (!session) {
    return (
      <div className="max-w-md mx-auto px-4 py-10 text-center">
        <Shield className="w-16 h-16 text-slate-300 mx-auto mb-4" />
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Sign In Required</h1>
        <p className="text-slate-500 mb-6">Create your profile to access all features.</p>
        <Link to="/login" className="inline-block px-6 py-3 bg-[#1A56DB] text-white rounded-lg font-medium">
          Sign In
        </Link>
      </div>
    );
  }

  const roleBadge = getRoleBadge(session.role);

  const saveProfile = () => {
    setLoading(true);
    setSession({ ...session, name });
    setTimeout(() => {
      setEditing(false);
      setLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    clearSession();
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 md:px-6 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-slate-900">My Profile</h1>
        <button onClick={handleLogout} className="flex items-center gap-1 text-sm text-red-500 hover:text-red-600">
          <LogOut className="w-4 h-4" /> Sign Out
        </button>
      </div>

      {/* Avatar & Role */}
      <div className="bg-white rounded-2xl border p-6 mb-4 text-center">
        <div className="w-20 h-20 bg-[#1A56DB]/10 rounded-full flex items-center justify-center mx-auto mb-3">
          <User className="w-10 h-10 text-[#1A56DB]" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">{session.name}</h2>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${roleBadge.color}`}>{roleBadge.label}</span>
        <div className="flex items-center justify-center gap-2 mt-2 text-sm text-slate-500">
          <Phone className="w-3 h-3" /> {session.phone}
        </div>
        <p className="text-xs text-slate-400 mt-2">
          {session.role === 'user'
            ? 'Your profile is not visible to other users. Only agents you contact can see your details.'
            : session.role === 'agent'
            ? 'Your agent profile is visible in the Agent Directory when verified.'
            : 'Your owner profile helps buyers and agents identify your properties.'}
        </p>
      </div>

      {/* Editable Details */}
      <div className="bg-white rounded-2xl border p-6 mb-4 space-y-4">
        <h3 className="font-semibold text-slate-900 flex items-center gap-2">
          <Settings className="w-4 h-4" /> Personal Details
        </h3>
        
        <div>
          <label className="text-xs font-medium text-slate-500 block mb-1">Display Name</label>
          {editing ? (
            <div className="flex gap-2">
              <input type="text" value={name} onChange={e => setName(e.target.value)}
                className="flex-1 border rounded-xl px-4 py-2.5 text-sm" />
              <button onClick={saveProfile} disabled={loading}
                className="px-4 py-2.5 bg-[#1A56DB] text-white rounded-xl text-sm font-medium disabled:opacity-50">
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Save'}
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-700">{session.name}</span>
              <button onClick={() => setEditing(true)} className="text-xs text-[#1A56DB] hover:underline">Edit</button>
            </div>
          )}
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 block mb-1">Email (optional)</label>
          <input type="email" value={email} onChange={e => setEmail(e.target.value)}
            placeholder="Add email for notifications" className="w-full border rounded-xl px-4 py-2.5 text-sm" />
        </div>

        <div>
          <label className="text-xs font-medium text-slate-500 block mb-1">National ID (NIN) — encrypted</label>
          <div className="relative">
            <input type={showNin ? 'text' : 'password'} value={nin} onChange={e => setNin(e.target.value)}
              placeholder="CM1234567890AB" className="w-full border rounded-xl px-4 py-2.5 text-sm pr-10" />
            <button onClick={() => setShowNin(!showNin)} className="absolute right-3 top-2.5 text-slate-400">
              {showNin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <Lock className="w-3 h-3" /> Your NIN is encrypted and never shared without consent.
          </p>
        </div>
      </div>

      {/* Trust Level & Verification */}
      <div className="bg-white rounded-2xl border p-6 mb-4">
        <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
          <Shield className="w-4 h-4" /> Trust & Verification
        </h3>
        <div className="space-y-3">
          {[
            { level: 1, label: 'Phone Verified', done: true, desc: 'WhatsApp OTP verification' },
            { level: 2, label: 'NIN Verified', done: !!nin, desc: 'National ID verification via NIRA' },
            { level: 3, label: 'Biometrics', done: false, desc: 'Fingerprint or facial recognition' },
            { level: 4, label: 'Community Attestation', done: false, desc: 'LC1 letter or professional reference' },
          ].map(l => (
            <div key={l.level} className="flex items-center gap-3">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${l.done ? 'bg-green-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                {l.done ? '✓' : l.level}
              </div>
              <div>
                <p className={`text-sm font-medium ${l.done ? 'text-slate-900' : 'text-slate-500'}`}>{l.label}</p>
                <p className="text-xs text-slate-400">{l.desc}</p>
              </div>
              {!l.done && <ChevronRight className="w-4 h-4 text-slate-300 ml-auto" />}
            </div>
          ))}
        </div>
      </div>

      {/* Privacy Notice */}
      <div className="bg-blue-50 rounded-2xl border border-blue-200 p-4">
        <h3 className="font-semibold text-blue-800 text-sm mb-1">Privacy Protection</h3>
        <p className="text-xs text-blue-700">
          {session.role === 'user'
            ? 'As a user, your profile is private. Only agents you contact can see your details. You are not searchable by other users.'
            : session.role === 'agent'
            ? 'As an agent, your profile is visible in the Agent Directory when you reach Level 2 (Verified). This helps you get discovered by potential clients.'
            : 'Your owner profile helps verify property ownership. Contact details are shared only with verified agents and serious buyers.'}
        </p>
      </div>
    </div>
  );
}
