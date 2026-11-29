import { createContext, useContext, useEffect, useState } from 'react';
import { COLLECTIONS, getDocById } from '../services/firebase/firestoreService';
import { DEFAULT_PROFILE, DEFAULT_SETTINGS } from '../constants/defaults';

const PortfolioContext = createContext(null);

const readCache = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
};

export function PortfolioProvider({ children }) {
  const [profile, setProfile] = useState(() => readCache('devfolio_profile', DEFAULT_PROFILE));
  const [settings, setSettings] = useState(() => readCache('devfolio_settings', DEFAULT_SETTINGS));
  const [loading, setLoading] = useState(() => !localStorage.getItem('devfolio_profile'));

  const refreshSiteData = async () => {
    try {
      const [profDoc, setDoc] = await Promise.all([
        getDocById(COLLECTIONS.PROFILE, 'main'),
        getDocById(COLLECTIONS.SETTINGS, 'main'),
      ]);
      if (profDoc) {
        const nextProfile = { ...DEFAULT_PROFILE, ...profDoc };
        setProfile(nextProfile);
        localStorage.setItem('devfolio_profile', JSON.stringify(nextProfile));
      }
      if (setDoc) {
        const nextSettings = { ...DEFAULT_SETTINGS, ...setDoc };
        setSettings(nextSettings);
        localStorage.setItem('devfolio_settings', JSON.stringify(nextSettings));
      }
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
