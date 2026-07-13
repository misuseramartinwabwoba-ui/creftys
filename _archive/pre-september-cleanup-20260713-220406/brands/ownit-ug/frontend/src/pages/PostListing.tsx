import { useAuth } from '../hooks/useAuth';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Navigate } from 'react-router-dom';

export default function PostListing() {
  const { user, loading } = useAuth();
  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Post a New Listing</h1>
      <p className="text-gray-600">This page is under construction. The listing form will appear here soon.</p>
    </div>
  );
}
