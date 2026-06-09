import { useEffect } from 'react';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { useNavigate } from 'react-router-dom';

export default function BecomeAgency() {
  const navigate = useNavigate();

  useEffect(() => {
    navigate('/signup?role=agency');
  }, [navigate]);

  return null;
}
