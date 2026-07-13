import { useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useNavigate } from 'react-router-dom';

export default function BecomeAgent() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to signup with role pre‑selected as 'broker'
    navigate('/signup?role=broker');
  }, [navigate]);

  return null;
}
