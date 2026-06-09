// src/hooks/useAuth.ts
import { useState, useEffect } from 'react';

interface User {
  id: number;
  phone: string;
  name: string;
  role: string;
  agency_id?: number | null;
}

let globalUser: User | null = null;
const listeners: ((user: User | null) => void)[] = [];

function notifyListeners(user: User | null) {
  listeners.forEach(listener => listener(user));
}

export function useAuth() {
  const [user, setUser] = useState<User | null>(globalUser);

  useEffect(() => {
    const listener = (newUser: User | null) => setUser(newUser);
    listeners.push(listener);
    return () => {
      const index = listeners.indexOf(listener);
      if (index !== -1) listeners.splice(index, 1);
    };
  }, []);

  const storeToken = (token: string, remember: boolean) => {
    if (remember) localStorage.setItem('token', token);
    else sessionStorage.setItem('token', token);
  };

  const getToken = () => localStorage.getItem('token') || sessionStorage.getItem('token');

  const clearToken = () => {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
  };

  const setGlobalUser = (user: User | null) => {
    globalUser = user;
    if (user) localStorage.setItem('user', JSON.stringify(user));
    else localStorage.removeItem('user');
    notifyListeners(user);
  };

  const login = async (phone: string, password: string, remember: boolean = true) => {
    const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone, password }) });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    storeToken(data.token, remember);
    setGlobalUser(data.user);
    return data;
  };

  const register = async (phone: string, password: string, name: string, remember: boolean = true, role: string = 'seeker', agencyId?: number | null) => {
    const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone, password, name, role, agency_id: agencyId }) });
    if (!res.ok) throw new Error(await res.text());
    const data = await res.json();
    storeToken(data.token, remember);
    setGlobalUser(data.user);
    return data;
  };

  const logout = () => {
    clearToken();
    setGlobalUser(null);
    window.location.href = '/';
  };

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setGlobalUser(null);
      return;
    }
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        setGlobalUser(JSON.parse(storedUser));
      } catch(e) {}
    }
    fetch('/api/auth/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(res => res.ok ? res.json() : Promise.reject())
      .then(user => setGlobalUser(user))
      .catch(() => setGlobalUser(null));
  }, []);

  return { user, login, register, logout };
}