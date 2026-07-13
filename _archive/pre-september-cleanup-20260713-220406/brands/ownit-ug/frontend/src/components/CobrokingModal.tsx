import { useState } from 'react';

export const CobrokingModal = ({ propertyId, onClose }: { propertyId: string; onClose: () => void }) => {
  const [targetBrokerId, setTargetBrokerId] = useState('');
  const [commissionSplit, setCommissionSplit] = useState(50);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async () => {
    setSubmitting(true);
    await fetch('/api/cobroking/request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ propertyId, targetBrokerId, commissionSplit, message }),
    });
    setSubmitting(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg max-w-md w-full p-6">
        <h2 className="text-xl font-bold mb-4">Offer Cobroking</h2>
        <div className="space-y-3">
          <input type="text" placeholder="Broker ID or Phone" value={targetBrokerId} onChange={e => setTargetBrokerId(e.target.value)} className="w-full border rounded px-3 py-2" />
          <input type="number" placeholder="Commission Split (%)" value={commissionSplit} onChange={e => setCommissionSplit(Number(e.target.value))} className="w-full border rounded px-3 py-2" />
          <textarea placeholder="Message" rows={2} value={message} onChange={e => setMessage(e.target.value)} className="w-full border rounded px-3 py-2" />
          <div className="flex gap-2 mt-4">
            <button onClick={handleSubmit} disabled={submitting} className="flex-1 bg-secondary-600 text-white py-2 rounded-lg">Send Request</button>
            <button onClick={onClose} className="flex-1 border py-2 rounded-lg">Cancel</button>
          </div>
        </div>
      </div>
    </div>
  );
};
