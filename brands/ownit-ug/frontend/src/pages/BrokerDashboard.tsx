import { useState, useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

export default function BrokerDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [limits, setLimits] = useState({ remaining: 0, resetDate: null });
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/user/limits')
      .then(res => res.json())
      .then(data => setLimits(data));
    fetch('/api/properties?agent_id=' + user?.id)
      .then(res => res.json())
      .then(data => { setListings(data); setLoading(false); });
  }, [user]);

  if (loading) return <div className="p-8 text-center">Loading dashboard...</div>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-2">Broker Dashboard</h1>
      <div className="bg-blue-50 p-4 rounded-lg mb-6">
        <p><strong>Listing limit:</strong> {limits.remaining} / {user?.role === 'agency' ? 100 : 20} active listings</p>
        <p><strong>Reset date:</strong> {limits.resetDate ? new Date(limits.resetDate).toLocaleDateString() : 'N/A'}</p>
        <p className="text-sm text-blue-700 mt-1">Free trial ends in {user?.freeTrialEnd ? Math.ceil((new Date(user.freeTrialEnd) - new Date()) / (1000*60*60*24)) : 90} days.</p>
        <button onClick={() => navigate('/create-listing')} className="mt-3 bg-secondary-600 text-white px-4 py-2 rounded-lg">+ Add New Listing</button>
      </div>

      <h2 className="text-xl font-semibold mb-3">Your Listings</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {listings.map((listing: any) => (
          <div key={listing.id} className="border rounded-lg p-4">
            <h3 className="font-semibold">{listing.title}</h3>
            <p className="text-sm text-gray-500">{listing.location}</p>
            <p className="text-sm mt-1">Status: {listing.status}</p>
            <div className="flex gap-2 mt-2">
              <button className="text-secondary-600 text-sm">Edit</button>
              <button className="text-red-600 text-sm">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
