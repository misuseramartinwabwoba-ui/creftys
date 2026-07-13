import { useState } from 'react';
import { Breadcrumbs } from '../../components/common/Breadcrumbs';
import { useNavigate } from 'react-router-dom';

export default function AdminLogin() {
  const [secret, setSecret] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Change this to your own secret code
    if (secret === 'OwnItAdmin2026') {
      // Create admin user
      const adminUser = {
        id: 'admin_001',
        name: 'Platform Admin',
        phone: '+256700000000',
        role: 'admin',
        token: 'admin_demo_token',
      };
      localStorage.setItem('ownit_user', JSON.stringify(adminUser));
      navigate('/');
      window.location.reload();
    } else {
      setError('Invalid secret code');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow-md">
      <h1 className="text-2xl font-bold text-center mb-6">Admin / Agent Login</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Secret Code</label>
          <input
            type="password"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter secret code"
          />
        </div>
        <button type="submit" className="w-full bg-secondary-600 text-white py-2 rounded hover:bg-secondary-700">
          Login as Admin
        </button>
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      </form>
      <p className="text-xs text-gray-500 text-center mt-4">
        Only authorised agents can access this area.
      </p>
    </div>
  );
}
