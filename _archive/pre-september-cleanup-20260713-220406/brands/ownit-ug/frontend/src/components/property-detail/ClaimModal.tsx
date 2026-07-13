import { useState } from 'react';
import { X, User, Mail, Phone, FileText } from 'lucide-react';

interface ClaimModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyId: string;
  propertyTitle: string;
}

export const ClaimModal = ({ isOpen, onClose, propertyId, propertyTitle }: ClaimModalProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [proof, setProof] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/claims', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId, propertyTitle, name, email, phone, proof })
      });
      setSubmitted(true);
    } catch (err) {
      alert("Network error. Please try again or contact support.");
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="fixed inset-0 z-[51] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">✅</div>
            <h3 className="text-xl font-bold mb-2">Claim submitted</h3>
            <p className="text-neutral-600 text-sm">We’ve received your request. Our team will verify your ownership and contact you within 48 hours.</p>
            <button onClick={onClose} className="mt-4 w-full bg-primary-600 text-white py-2 rounded-lg font-semibold">Close</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[51] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold">Claim this property</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <p className="text-sm text-neutral-600 mb-4">Prove ownership of <strong>{propertyTitle}</strong> to manage the listing.</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input type="text" placeholder="Full name *" required className="w-full pl-10 pr-4 py-2 border rounded-lg" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input type="email" placeholder="Email *" required className="w-full pl-10 pr-4 py-2 border rounded-lg" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <input type="tel" placeholder="WhatsApp number *" required className="w-full pl-10 pr-4 py-2 border rounded-lg" value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <div className="relative">
            <FileText className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
            <textarea placeholder="Proof of ownership (e.g., title deed number, purchase agreement details) *" rows={3} required className="w-full pl-10 pr-4 py-2 border rounded-lg" value={proof} onChange={e => setProof(e.target.value)} />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-primary-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50">
            {loading ? 'Submitting...' : 'Submit claim'}
          </button>
          <p className="text-xs text-neutral-500 text-center">We’ll verify your details before transferring ownership. No fees for legitimate owners.</p>
        </form>
      </div>
    </div>
  );
};
