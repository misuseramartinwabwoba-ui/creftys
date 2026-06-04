import { useState } from 'react';
import { X } from 'lucide-react';

interface InfoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyTitle: string;
  propertyId: string;
}

export const InfoRequestModal = ({ isOpen, onClose, propertyTitle, propertyId }: InfoRequestModalProps) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [wantFinancing, setWantFinancing] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'info_request',
          propertyId,
          propertyTitle,
          name,
          phone,
          email,
          message: message || `I am interested in ${propertyTitle}`,
          wantFinancing,
          source: 'info_modal'
        })
      });
      setSubmitted(true);
    } catch (err) {
      alert("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-[51] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl max-w-md w-full p-6 text-center" onClick={e => e.stopPropagation()}>
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">✅</div>
          <h3 className="text-xl font-bold mb-2">Request sent!</h3>
          <p className="text-neutral-600 text-sm">An agent will contact you within 24 hours.</p>
          <button onClick={onClose} className="mt-4 w-full bg-primary-600 text-white py-2 rounded-lg font-semibold">Close</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[51] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full p-6 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Learn more about this property</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder="Name *" required className="w-full border rounded-lg p-2" value={name} onChange={e => setName(e.target.value)} />
          <input type="tel" placeholder="Phone *" required className="w-full border rounded-lg p-2" value={phone} onChange={e => setPhone(e.target.value)} />
          <input type="email" placeholder="Email" className="w-full border rounded-lg p-2" value={email} onChange={e => setEmail(e.target.value)} />
          <textarea placeholder="I am interested in ..." rows={2} className="w-full border rounded-lg p-2" value={message} onChange={e => setMessage(e.target.value)} />
          <label className="flex items-center gap-2"><input type="checkbox" checked={wantFinancing} onChange={e => setWantFinancing(e.target.checked)} /> I want to talk about financing</label>
          <button type="submit" disabled={loading} className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50">Request Info</button>
          <p className="text-xs text-neutral-500">By pressing Request Info, you agree to be contacted via phone/text. Message/data rates may apply.</p>
        </form>
      </div>
    </div>
  );
};
