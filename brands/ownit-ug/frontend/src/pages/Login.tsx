import { useState } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useNavigate, Link } from 'react-router-dom';
import { Shield, Loader2, ArrowLeft } from 'lucide-react';
import { setSession, getSession } from '../utils/roles';

const API = '/api';

function normalizeUgPhone(input: string): string {
  const cleaned = input.replace(/[^0-9+]/g, '');
  if (cleaned.startsWith('+256')) return cleaned;
  if (cleaned.startsWith('256')) return '+' + cleaned;
  if (cleaned.startsWith('07')) return '+256' + cleaned.slice(1);
  if (cleaned.startsWith('7')) return '+256' + cleaned;
  return cleaned;
}

export default function Login() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [error, setError] = useState('');

  const existingSession = getSession();

  const sendOtp = async () => {
    if (!phone) return;
    setError('');
    setLoading(true);
    await fetch(`${API}/auth/request-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone) }),
    });
    setOtpSent(true);
    setLoading(false);
  };

  const verifyOtp = async () => {
    if (otp.length < 4) return;
    setLoading(true);
    setError('');
    const res = await fetch(`${API}/auth/verify-otp`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ phone: normalizeUgPhone(phone), otp }),
    });
    if (res.ok) {
      const data = await res.json();
      const existing = existingSession || { role: 'user', trustLevel: 'BASIC' };
      setSession({
        phone: normalizeUgPhone(phone),
        name: data.name || existing.name || 'User ' + phone.slice(-4),
        role: existing.role,
        trustLevel: data.trustLevel || existing.trustLevel,
      });
      if (existing.role === 'agent') navigate('/agent');
      else if (existing.role === 'owner') navigate('/owner');
      else navigate('/');
    } else {
      setError('Invalid OTP. Please try again.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <Link to="/" className="flex items-center gap-1 text-sm text-slate-500 hover:text-slate-700 mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-[#1A56DB]/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-[#1A56DB]" />
          </div>
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Welcome Back</h1>
          <p className="text-slate-500 text-sm">Sign in with your WhatsApp number to continue.</p>
        </div>
        <div className="bg-white rounded-2xl border p-6 shadow-sm space-y-4">
          <div>
            <label className="text-xs font-medium text-slate-500 block mb-1">WhatsApp Number</label>
            <input type="text" value={phone} onChange={e => setPhone(e.target.value)}
              placeholder="+2567XXXXXXXX" className="w-full border rounded-xl px-4 py-3 text-sm" />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          {!otpSent ? (
            <button onClick={sendOtp} disabled={loading || !phone}
              className="w-full py-3.5 bg-[#1A56DB] text-white rounded-xl font-semibold text-sm disabled:opacity-50 hover:bg-blue-700 transition">
              {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Send OTP'}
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
                {loading ? <Loader2 className="w-4 h-4 animate-spin mx-auto" /> : 'Sign In'}
              </button>
            </div>
          )}
        </div>
        <p className="text-center text-sm text-slate-500 mt-6">
          New to OwnIt UG?{' '}
          <Link to="/signup" className="text-[#1A56DB] font-medium hover:underline">Create an account</Link>
        </p>
      </div>
    </div>
  );
}
