import { createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../services/firebase/config';
import { subscribeAuth, checkAdminRole, logoutAdmin } from '../services/firebase/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = subscribeAuth(async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const adminStatus = await checkAdminRole(firebaseUser.uid);
          setUser(firebaseUser);
          setIsAdmin(adminStatus);
        } catch {
          setUser(null);
          setIsAdmin(false);
        }
      } else {
        setUser(null);
        setIsAdmin(false);
      }
      setLoading(false);
    });
    return () => unsub();
  }, []);

  const refreshAdminStatus = async () => {
    const current = auth.currentUser;
    if (!current) {
      setUser(null);
      setIsAdmin(false);
      return false;
    }
    const adminStatus = await checkAdminRole(current.uid);
    setUser(current);
    setIsAdmin(adminStatus);
    return adminStatus;
  };

  const logout = async () => {
    await logoutAdmin();
    setUser(null);
    setIsAdmin(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAdmin, loading, logout, refreshAdminStatus }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
