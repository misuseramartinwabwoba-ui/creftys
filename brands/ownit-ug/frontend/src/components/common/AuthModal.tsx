import { useState } from 'react';
import { X, MessageCircle, Globe } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
}

export const AuthModal = ({ isOpen, onClose, initialMode = 'login' }: AuthModalProps) => {
  // ✅ All hooks must be called unconditionally (before any if)
  const { login, register } = useAuth();

  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState('seeker');
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // ✅ Now it's safe to return early after all hooks
  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        await login(phone, password, remember);
      } else {
        await register(phone, password, name, remember, role, undefined);
      }
      onClose();
      // Force reload to update TopNav user menu
      window.location.reload();
    } catch (err: any) {
      setError(err.message || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600"><X size={20} /></button>

        <div className="flex border-b border-neutral-200 mb-6">
          <button onClick={() => setMode('login')} className={`flex-1 pb-2 text-sm font-medium transition-colors ${mode === 'login' ? 'text-secondary-600 border-b-2 border-secondary-600' : 'text-neutral-500 hover:text-neutral-700'}`}>Sign In</button>
          <button onClick={() => setMode('register')} className={`flex-1 pb-2 text-sm font-medium transition-colors ${mode === 'register' ? 'text-secondary-600 border-b-2 border-secondary-600' : 'text-neutral-500 hover:text-neutral-700'}`}>Join</button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="John Mukasa" required />
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Phone Number or Email</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="+256 700 000 000 or you@example.com" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500" placeholder="••••••••" required />
          </div>
          {mode === 'register' && (
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1">I am a</label>
              <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-secondary-500">
                <option value="seeker">Property Seeker</option>
                <option value="broker">Licensed Broker / Agent</option>
                <option value="agency">Real Estate Agency</option>
                <option value="private_owner">Private Owner / Landlord</option>
              </select>
            </div>
          )}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-neutral-700">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="rounded border-neutral-300" /> Remember me
            </label>
            {mode === 'login' && <button type="button" className="text-sm text-secondary-600 hover:underline">Forgot password?</button>}
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" disabled={loading} className="w-full py-2.5 bg-secondary-600 hover:bg-secondary-700 text-white font-semibold rounded-lg transition">{loading ? 'Please wait...' : mode === 'login' ? 'Sign In' : 'Create Account'}</button>
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-neutral-200"></div></div>
          <div className="relative flex justify-center text-xs"><span className="bg-white px-2 text-neutral-500">or continue with</span></div>
        </div>

        <div className="flex flex-col gap-3">
          <button className="w-full py-2 border border-green-500 rounded-lg text-sm font-medium text-green-700 hover:bg-green-50 transition flex items-center justify-center gap-2"><MessageCircle size={18} /> WhatsApp</button>
          <div className="flex gap-3">
            <button className="flex-1 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition flex items-center justify-center gap-2"><Globe size={18} /> Google</button>
            <button className="flex-1 py-2 border border-neutral-300 rounded-lg text-sm font-medium text-neutral-700 hover:bg-neutral-50 transition flex items-center justify-center gap-2"><span>Facebook</span></button>
          </div>
        </div>
        <p className="text-center text-xs text-neutral-400 mt-6">By continuing, you agree to our <a href="/terms" className="underline">Terms</a> and <a href="/privacy" className="underline">Privacy Policy</a>.</p>
      </div>
    </div>
  );
};
