import { createContext, useContext, useEffect, useState } from 'react';
import api from '../services/api';

// Single source of truth for "who is logged in", populated from
// GET /api/auth/me (a server-verified check against the httpOnly cookie) -
// not from decoding a JWT copy stashed in localStorage the way the original
// Next.js frontend did. Every component that needs the user/role reads it
// from here instead of re-decoding a token itself.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refresh() {
    try {
      const { user } = await api.get('/auth/me');
      setUser(user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, []);

  async function login(email, password) {
    const { user } = await api.post('/auth/login', { email, password });
    setUser(user);
    return user;
  }

  async function register(payload) {
    const { user } = await api.post('/auth/register', payload);
    setUser(user);
    return user;
  }

  async function logout() {
    await api.post('/auth/logout');
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
