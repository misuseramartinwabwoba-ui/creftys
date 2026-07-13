// src/hooks/useAuth.ts (demo version)
import { useState } from 'react';

export function useAuth() {
  // Mock user for demo – remove when backend is ready
  const [user, setUser] = useState({
    id: 'demo',
    name: 'Demo User',
    email: 'demo@ownitug.com',
    role: 'seeker', // or 'broker', 'agency'
    phone: '+256700000000',
  });
  const [showAuthModal, setShowAuthModal] = useState(false);

  const login = (email: string, password: string) => {
    // Simulate login
    setUser({ ...user, email });
  };

  const logout = () => {
    setUser(null);
  };

  const saveProperty = (id: string) => console.log('Saved', id);
  const unsaveProperty = (id: string) => console.log('Unsaved', id);
  const savedPropertyIds: string[] = [];

  return {
    user,
    login,
    logout,
    saveProperty,
    unsaveProperty,
    savedPropertyIds,
    showAuthModal,
    setShowAuthModal,
  };
}