import { useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useNavigate, useSearchParams } from 'react-router-dom';

export default function AuthCallback() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get('token');
    if (token) {
      // Validate token (simulate backend)
      const pending = localStorage.getItem('pending_auth');
      if (pending) {
        const { name, phone } = JSON.parse(pending);
        localStorage.setItem('ownit_user', JSON.stringify({ name, phone, role: 'seeker', token }));
        localStorage.removeItem('pending_auth');
        alert('Login successful!');
      } else {
        alert('Invalid or expired link');
      }
    }
    navigate('/');
  }, [searchParams, navigate]);

  return <div className="p-8 text-center">Logging you in...</div>;
}
