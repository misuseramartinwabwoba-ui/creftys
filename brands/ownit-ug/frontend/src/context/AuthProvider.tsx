import React, { createContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  savedProperties: string[];
  savedSearches: any[];
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  savedPropertyIds: string[];
  saveProperty: (propertyId: string) => Promise<void>;
  unsaveProperty: (propertyId: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  showAuthModal: boolean;
  setShowAuthModal: (show: boolean) => void;
  pendingSaveProperty: string | null;
  setPendingSaveProperty: (id: string | null) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingSaveProperty, setPendingSaveProperty] = useState<string | null>(null);

  useEffect(() => {
    // Check for existing session
    const token = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    if (token && savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const saveProperty = async (propertyId: string) => {
    if (!user) {
      setPendingSaveProperty(propertyId);
      setShowAuthModal(true);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/saved-properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ propertyId })
      });

      if (response.ok) {
        const updatedUser = { ...user, savedProperties: [...user.savedProperties, propertyId] };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
        
        alert('✓ Property saved! We\'ll send you WhatsApp updates for similar properties.');
      }
    } catch (error) {
      console.error('Error saving property:', error);
    }
  };

  const unsaveProperty = async (propertyId: string) => {
    if (!user) return;

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('/api/users/saved-properties', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ propertyId })
      });

      if (response.ok) {
        const updatedUser = { 
          ...user, 
          savedProperties: user.savedProperties.filter(id => id !== propertyId) 
        };
        setUser(updatedUser);
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (error) {
      console.error('Error unsaving property:', error);
    }
  };

  const login = async (email: string, password: string) => {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      setUser(data.user);
      setShowAuthModal(false);
      
      if (pendingSaveProperty) {
        await saveProperty(pendingSaveProperty);
        setPendingSaveProperty(null);
      }
    } else {
      throw new Error('Login failed');
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      loading,
      savedPropertyIds: user?.savedProperties || [],
      saveProperty,
      unsaveProperty,
      login,
      logout,
      showAuthModal,
      setShowAuthModal,
      pendingSaveProperty,
      setPendingSaveProperty
    }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
