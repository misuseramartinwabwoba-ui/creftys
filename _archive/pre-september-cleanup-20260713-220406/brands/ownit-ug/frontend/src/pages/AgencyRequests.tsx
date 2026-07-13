import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useAuth } from '../hooks/useAuth';

export default function AgencyRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (user?.role === 'agency') {
      fetch('/api/agency/requests')
        .then(res => res.json())
        .then(setRequests);
    }
  }, [user]);

  const handleResponse = async (requestId: number, accept: boolean) => {
    await fetch('/api/agency/respond-request', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ requestId, accept }),
    });
    setRequests(prev => prev.filter((r: any) => r.id !== requestId));
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Agency Membership Requests</h1>
      {requests.length === 0 && <p>No pending requests.</p>}
      <div className="space-y-4">
        {requests.map((req: any) => (
          <div key={req.id} className="border rounded-lg p-4">
            <p><strong>Broker:</strong> {req.broker_name} ({req.broker_phone})</p>
            <p><strong>Message:</strong> {req.message}</p>
            <div className="flex gap-2 mt-3">
              <button onClick={() => handleResponse(req.id, true)} className="bg-green-600 text-white px-4 py-1 rounded">Accept</button>
              <button onClick={() => handleResponse(req.id, false)} className="bg-red-600 text-white px-4 py-1 rounded">Decline</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
