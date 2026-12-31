import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_PLATFORM_SETTINGS,
  fetchPlatformSettings,
} from '../services/adminService';
import type { PlatformSettingsDoc } from '../types/models';

interface PlatformContextValue {
  settings: PlatformSettingsDoc;
  refreshPlatformSettings: () => Promise<void>;
}

const PlatformContext = createContext<PlatformContextValue>({
  settings: DEFAULT_PLATFORM_SETTINGS,
  refreshPlatformSettings: async () => {},
});

export const PlatformProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<PlatformSettingsDoc>(DEFAULT_PLATFORM_SETTINGS);

  const refreshPlatformSettings = useCallback(async () => {
    const loaded = await fetchPlatformSettings();
    setSettings(loaded);
  }, []);

  useEffect(() => {
    void refreshPlatformSettings();
  }, [refreshPlatformSettings]);

  return (
    <PlatformContext.Provider value={{ settings, refreshPlatformSettings }}>
      {children}
    </PlatformContext.Provider>
  );
};

export function usePlatform(): PlatformContextValue {
  return useContext(PlatformContext);
}
