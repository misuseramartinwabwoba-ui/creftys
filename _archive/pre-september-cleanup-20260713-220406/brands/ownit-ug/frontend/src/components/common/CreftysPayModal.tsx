import { useState } from 'react';
import { X } from 'lucide-react';

interface CreftysPayModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreftysPayModal({ isOpen, onClose }: CreftysPayModalProps) {
  const [name, setName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !whatsapp.trim()) return;
    setLoading(true);
    // Store lead in localStorage (replace with API later)
    const leads = JSON.parse(localStorage.getItem('creftys_pay_leads') || '[]');
    leads.push({ name, whatsapp, date: new Date().toISOString() });
    localStorage.setItem('creftys_pay_leads', JSON.stringify(leads));
    setSubmitted(true);
    setLoading(false);
    setTimeout(() => {
      onClose();
      setSubmitted(false);
      setName('');
      setWhatsapp('');
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-neutral-400 hover:text-neutral-600">
          <X className="w-5 h-5" />
        </button>
        <div className="p-6">
          <div className="text-center mb-4">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full mb-3">
              <span className="text-white font-bold text-2xl">C</span>
            </div>
            <h3 className="text-xl font-bold text-neutral-900">Creftys Pay</h3>
            <p className="text-sm text-neutral-600 mt-1">Coming soon – be among the first 500 users and win amazing prizes!</p>
          </div>
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="text" placeholder="Your full name" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg" required />
              <input type="tel" placeholder="WhatsApp number (e.g., 0702346848)" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} className="w-full px-4 py-2 border border-neutral-300 rounded-lg" required />
              <button type="submit" disabled={loading} className="w-full bg-primary-600 hover:bg-primary-700 text-white py-2.5 rounded-lg font-semibold disabled:opacity-50">Get Early Access</button>
            </form>
          ) : (
            <div className="text-center py-6">
              <div className="text-green-600 text-4xl mb-2">✓</div>
              <p className="font-semibold text-neutral-900">You're on the list!</p>
              <p className="text-sm text-neutral-600">We'll contact you when Creftys Pay launches.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
