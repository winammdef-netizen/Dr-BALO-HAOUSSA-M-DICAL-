import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { auth } from '../lib/firebase';
import { ensureAdminInitialGrant } from '../services/economyService';
import {
  deleteAllUserData,
  deleteUserAvatar,
  ensureUserProfile,
  ensureUserSettings,
  getUserAvatar,
  saveUserAvatar,
  saveUserSettings,
  updateUserProfile,
} from '../services/profileService';
import {
  deleteCurrentAuthUser,
  registerWithEmail,
  signInWithEmail,
  signInWithGoogle,
  signOutCurrentUser,
} from '../services/authService';
import type { HausaSelfLevel, UserProfile, UserSettings } from '../types/models';

type ThemePreference = UserSettings['theme'];

const THEME_STORAGE_KEY = 'dr_balo_theme';

interface AuthContextValue {
  authReady: boolean;
  user: User | null;
  profile: UserProfile | null;
  settings: UserSettings | null;
  avatarUrl: string | null;
  isAdmin: boolean;
  theme: ThemePreference;
  setTheme: (next: ThemePreference) => void;
  toggleTheme: () => void;
  profileLoading: boolean;
  profileError: string | null;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  registerAccount: (params: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => Promise<void>;
  saveProfile: (updates: {
    firstName: string;
    lastName: string;
    bio: string;
    profession: string;
    city: string;
    whatsapp: string;
    hausaLevel: HausaSelfLevel;
  }) => Promise<void>;
  updateSettings: (next: Omit<UserSettings, 'uid' | 'updatedAt'>) => Promise<void>;
  uploadAvatar: (photoDataUrl: string) => Promise<void>;
  removeAvatar: () => Promise<void>;
  deleteAccount: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredTheme(): ThemePreference {
  try {
    return localStorage.getItem(THEME_STORAGE_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function applyThemeToDom(theme: ThemePreference) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'dark' ? '#050D1E' : '#FBF8F3');
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Stockage local indisponible
  }
}

function applyDisplayPreferences(settings: UserSettings | null) {
  const root = document.documentElement;
  const theme = settings?.theme ?? readStoredTheme();
  const textSize = settings?.textSize ?? 'normal';
  applyThemeToDom(theme);
  root.setAttribute('data-text-size', textSize);
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [theme, setThemeState] = useState<ThemePreference>(() => readStoredTheme());
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [profileError, setProfileError] = useState<string | null>(null);

  const pendingNameRef = useRef<{ firstName: string; lastName: string } | null>(null);

  const hydrateUser = useCallback(async (firebaseUser: User) => {
    setProfileLoading(true);
    setProfileError(null);
    try {
      const overrides = pendingNameRef.current ?? undefined;
      pendingNameRef.current = null;
      let [loadedProfile, loadedSettings] = await Promise.all([
        ensureUserProfile(firebaseUser, overrides),
        ensureUserSettings(firebaseUser.uid),
      ]);

      // Crédit initial UNIQUE de 1 000 000 pièces + badge bleu pour l'administrateur officiel
      if (loadedProfile.role === 'ADMINISTRATEUR') {
        const grant = await ensureAdminInitialGrant(firebaseUser.uid);
        if (grant.credited) {
          loadedProfile = {
            ...loadedProfile,
            coins: grant.newBalance ?? loadedProfile.coins + 1_000_000,
            verified: true,
          };
        }
      }

      setProfile(loadedProfile);
      setSettings(loadedSettings);
      setThemeState(loadedSettings.theme);
      applyDisplayPreferences(loadedSettings);

      if (loadedProfile.hasAvatar) {
        const photo = await getUserAvatar(firebaseUser.uid);
        setAvatarUrl(photo);
      } else {
        setAvatarUrl(null);
      }
    } catch (error) {
      console.error('Erreur chargement profil:', error);
      setProfileError('Impossible de charger votre profil pour le moment. Vérifiez votre connexion.');
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      if (firebaseUser) {
        await hydrateUser(firebaseUser);
      } else {
        setProfile(null);
        setSettings(null);
        setAvatarUrl(null);
        setProfileError(null);
        applyDisplayPreferences(null);
      }
      setAuthReady(true);
    });

    return unsubscribe;
  }, [hydrateUser]);

  const loginWithGoogle = useCallback(async () => {
    await signInWithGoogle();
  }, []);

  const loginWithEmail = useCallback(async (email: string, password: string) => {
    await signInWithEmail(email, password);
  }, []);

  const registerAccount = useCallback(
    async (params: { firstName: string; lastName: string; email: string; password: string }) => {
      pendingNameRef.current = {
        firstName: params.firstName.trim(),
        lastName: params.lastName.trim(),
      };
      try {
        await registerWithEmail(params);
      } catch (error) {
        pendingNameRef.current = null;
        throw error;
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    await signOutCurrentUser();
  }, []);

  const saveProfile = useCallback(
    async (updates: {
      firstName: string;
      lastName: string;
      bio: string;
      profession: string;
      city: string;
      whatsapp: string;
      hausaLevel: HausaSelfLevel;
    }) => {
      if (!user || !profile) throw new Error('Utilisateur non connecté.');
      await updateUserProfile(user.uid, updates);
      setProfile({
        ...profile,
        firstName: updates.firstName.trim(),
        lastName: updates.lastName.trim(),
        bio: updates.bio.trim(),
        profession: updates.profession.trim(),
        city: updates.city.trim(),
        whatsapp: updates.whatsapp.trim(),
        hausaLevel: updates.hausaLevel,
      });
    },
    [user, profile],
  );

  const updateSettings = useCallback(
    async (next: Omit<UserSettings, 'uid' | 'updatedAt'>) => {
      if (!user) throw new Error('Utilisateur non connecté.');
      const nextFull: UserSettings = { ...next, uid: user.uid };
      // Application immédiate en local pour une réactivité fluide
      setSettings(nextFull);
      setThemeState(nextFull.theme);
      applyDisplayPreferences(nextFull);
      await saveUserSettings(user.uid, next);
    },
    [user],
  );

  const setTheme = useCallback(
    (next: ThemePreference) => {
      setThemeState(next);
      applyThemeToDom(next);
      if (user && settings) {
        const merged: Omit<UserSettings, 'uid' | 'updatedAt'> = {
          notifLessonReminders: settings.notifLessonReminders,
          notifNewContent: settings.notifNewContent,
          notifExamResults: settings.notifExamResults,
          autoPlayAudio: settings.autoPlayAudio,
          audioSpeed: settings.audioSpeed,
          dailyReminderTime: settings.dailyReminderTime,
          theme: next,
          textSize: settings.textSize,
          interfaceLanguage: 'fr',
        };
        setSettings({ ...merged, uid: user.uid });
        void saveUserSettings(user.uid, merged).catch(() => {
          // Préférence déjà appliquée localement
        });
      }
    },
    [user, settings],
  );

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  }, [theme, setTheme]);

  const uploadAvatar = useCallback(
    async (photoDataUrl: string) => {
      if (!user || !profile) throw new Error('Utilisateur non connecté.');
      await saveUserAvatar(user.uid, photoDataUrl);
      setAvatarUrl(photoDataUrl);
      setProfile({ ...profile, hasAvatar: true });
    },
    [user, profile],
  );

  const removeAvatar = useCallback(async () => {
    if (!user || !profile) throw new Error('Utilisateur non connecté.');
    await deleteUserAvatar(user.uid);
    setAvatarUrl(null);
    setProfile({ ...profile, hasAvatar: false });
  }, [user, profile]);

  const deleteAccount = useCallback(async () => {
    if (!user) throw new Error('Utilisateur non connecté.');
    const uid = user.uid;
    await deleteAllUserData(uid);
    await deleteCurrentAuthUser(user);
    setProfile(null);
    setSettings(null);
    setAvatarUrl(null);
    applyDisplayPreferences(null);
  }, [user]);

  const refreshProfile = useCallback(async () => {
    if (!user) return;
    await hydrateUser(user);
  }, [user, hydrateUser]);

  const isAdmin = useMemo(() => profile?.role === 'ADMINISTRATEUR', [profile]);

  const value = useMemo<AuthContextValue>(
    () => ({
      authReady,
      user,
      profile,
      settings,
      avatarUrl,
      isAdmin,
      theme,
      setTheme,
      toggleTheme,
      profileLoading,
      profileError,
      loginWithGoogle,
      loginWithEmail,
      registerAccount,
      logout,
      saveProfile,
      updateSettings,
      uploadAvatar,
      removeAvatar,
      deleteAccount,
      refreshProfile,
    }),
    [
      authReady,
      user,
      profile,
      settings,
      avatarUrl,
      isAdmin,
      theme,
      setTheme,
      toggleTheme,
      profileLoading,
      profileError,
      loginWithGoogle,
      loginWithEmail,
      registerAccount,
      logout,
      saveProfile,
      updateSettings,
      uploadAvatar,
      removeAvatar,
      deleteAccount,
      refreshProfile,
    ],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans un AuthProvider.');
  return ctx;
}
