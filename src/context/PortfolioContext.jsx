import { createContext, useContext, useEffect, useState } from 'react';
import { COLLECTIONS, getDocById } from '../services/firebase/firestoreService';
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from '../constants/defaults';

const PortfolioContext = createContext(null);

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(DEFAULT_PROFILE);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSiteData = async () => {
    try {
      const [profDoc, setDoc] = await Promise.all([
        getDocById(COLLECTIONS.PROFILE, 'main'),
        getDocById(COLLECTIONS.SETTINGS, 'main'),
      ]);
      if (profDoc) setProfile({ ...DEFAULT_PROFILE, ...profDoc });
      if (setDoc) setSettings({ ...DEFAULT_SETTINGS, ...setDoc });
    } catch (err) {
      console.warn('Using default portfolio data:', err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshSiteData();
  }, []);

  return (
    <PortfolioContext.Provider value={{ profile, settings, loading, refreshSiteData }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) throw new Error('usePortfolio must be used within PortfolioProvider');
  return ctx;
}
