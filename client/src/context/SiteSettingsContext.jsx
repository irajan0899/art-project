import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../services/api.js';
import { DEMO_SITE_CONTENT } from '../utils/demoData.js';

const SiteSettingsContext = createContext(null);

export function SiteSettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEMO_SITE_CONTENT);
  const [isUsingDemo, setIsUsingDemo] = useState(false);

  async function refreshSettings() {
    try {
      const res = await api.get('/content');
      if (res.data?.data) {
        setSettings({ ...DEMO_SITE_CONTENT, ...res.data.data });
        setIsUsingDemo(false);
      }
    } catch {
      setIsUsingDemo(true);
    }
  }

  useEffect(() => {
    refreshSettings();
  }, []);

  return (
    <SiteSettingsContext.Provider value={{ settings, isUsingDemo, refreshSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
