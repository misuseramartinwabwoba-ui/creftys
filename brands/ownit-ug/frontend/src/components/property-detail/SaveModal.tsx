import { useState } from 'react';
import { X, Mail, Phone } from 'lucide-react';

export const SaveModal = ({ isOpen, onClose, onSave, propertyId }: any) => {
  const [method, setMethod] = useState<'email' | 'whatsapp'>('email');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (method === 'email' && !/^\S+@\S+\.\S+$/.test(contact)) {
      setError('Valid email required');
      return;
    }
    if (method === 'whatsapp' && !/^(\+?256)?[0-9]{9,12}$/.test(contact)) {
      setError('Valid WhatsApp number required');
      return;
    }
    setLoading(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'save', contact: method === 'whatsapp' ? `256${contact.replace(/\D/g,'').slice(-9)}` : contact, propertyId })
      });
      onSave(method, contact);
      onClose();
    } catch { setError('Network error. Try again.'); }
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-[51] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold">Save this home</h3><button onClick={onClose}><X className="w-5 h-5" /></button></div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex gap-2 border-b pb-2">
            <button type="button" onClick={() => setMethod('email')} className={`px-3 py-1 rounded-full text-sm ${method === 'email' ? 'bg-primary-600 text-white' : 'bg-neutral-100'}`}>Email</button>
            <button type="button" onClick={() => setMethod('whatsapp')} className={`px-3 py-1 rounded-full text-sm ${method === 'whatsapp' ? 'bg-primary-600 text-white' : 'bg-neutral-100'}`}>WhatsApp</button>
          </div>
          <div className="relative">
            {method === 'email' ? <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" /> : <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />}
            <input type={method === 'email' ? 'email' : 'tel'} value={contact} onChange={e => setContact(e.target.value)} className="w-full pl-10 pr-4 py-2 border rounded-lg" placeholder={method === 'email' ? 'you@example.com' : '0702XXXXXX'} required />
          </div>
          {error && <p className="text-red-500 text-xs">{error}</p>}
          <button type="submit" disabled={loading} className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50">{loading ? 'Saving...' : 'Save property'}</button>
          <p className="text-xs text-neutral-500 text-center">We’ll send you updates about this property. No spam.</p>
        </form>
      </div>
    </div>
  );
};
