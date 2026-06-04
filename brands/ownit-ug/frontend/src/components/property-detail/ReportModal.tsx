import { useState } from 'react';
import { X, Flag } from 'lucide-react';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  propertyId: string;
  propertyTitle: string;
}

export const ReportModal = ({ isOpen, onClose, propertyId, propertyTitle }: ReportModalProps) => {
  const [reason, setReason] = useState('');
  const [details, setDetails] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ propertyId, propertyTitle, reason, details })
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
        <div className="bg-white rounded-2xl max-w-md w-full p-6" onClick={e => e.stopPropagation()}>
          <div className="text-center">
            <Flag className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold mb-2">Report submitted</h3>
            <p className="text-neutral-600 text-sm">Thank you for helping keep OwnIt UG safe. Our team will review the report.</p>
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
          <h3 className="text-xl font-bold">Report this listing</h3>
          <button onClick={onClose}><X className="w-5 h-5" /></button>
        </div>
        <p className="text-sm text-neutral-600 mb-4">Why are you reporting <strong>{propertyTitle}</strong>?</p>
        <form onSubmit={handleSubmit} className="space-y-3">
          <select required className="w-full border rounded-lg p-2" value={reason} onChange={e => setReason(e.target.value)}>
            <option value="">Select a reason</option>
            <option value="fraud">Fraudulent / scam listing</option>
            <option value="sold">Property no longer available</option>
            <option value="price">Wrong price information</option>
            <option value="photos">Incorrect photos</option>
            <option value="other">Other</option>
          </select>
          <textarea placeholder="Additional details (optional)" rows={3} className="w-full border rounded-lg p-2" value={details} onChange={e => setDetails(e.target.value)} />
          <button type="submit" disabled={loading} className="w-full bg-red-600 text-white py-2 rounded-lg font-semibold disabled:opacity-50">
            {loading ? 'Submitting...' : 'Submit report'}
          </button>
        </form>
      </div>
    </div>
  );
};
