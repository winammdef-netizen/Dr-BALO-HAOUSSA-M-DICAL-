import {
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import type { User } from 'firebase/auth';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  HausaSelfLevel,
  UserProfile,
  UserRole,
  UserSettings,
} from '../types/models';

const USERS_COLLECTION = 'users';
const SETTINGS_COLLECTION = 'userSettings';
const AVATARS_COLLECTION = 'userAvatars';
const ADMINS_COLLECTION = 'admins';
const SITE_ASSETS_COLLECTION = 'siteAssets';
const FOUNDER_ASSET_KEY = 'founderPhoto';

export function buildDefaultSettings(uid: string): UserSettings {
  return {
    uid,
    notifLessonReminders: true,
    notifNewContent: true,
    notifExamResults: true,
    autoPlayAudio: false,
    audioSpeed: 'normale',
    dailyReminderTime: '19:00',
    theme: 'light',
    textSize: 'normal',
    interfaceLanguage: 'fr',
  };
}

function splitDisplayName(displayName: string | null): { firstName: string; lastName: string } {
  const cleaned = (displayName || '').trim();
  if (!cleaned) return { firstName: '', lastName: '' };
  const parts = cleaned.split(/\s+/);
  return {
    firstName: parts[0] || '',
    lastName: parts.slice(1).join(' '),
  };
}

/**
 * Vérifie si l'utilisateur dispose d'un enregistrement administrateur validé côté serveur.
 * Ne se base jamais uniquement sur une valeur stockée dans le navigateur.
 */
export async function checkServerAdminStatus(uid: string): Promise<boolean> {
  try {
    const snap = await getDoc(doc(db, ADMINS_COLLECTION, uid));
    return snap.exists();
  } catch {
    return false;
  }
}

/**
 * Crée ou met à jour le profil utilisateur à partir de la session authentifiée.
 * Les permissions ADMINISTRATEUR sont contrôlées strictement par les règles Firestore
 * (token vérifié côté serveur).
 */
export async function ensureUserProfile(
  user: User,
  overrides?: { firstName?: string; lastName?: string },
): Promise<UserProfile> {
  const userRef = doc(db, USERS_COLLECTION, user.uid);

  let existingSnap;
  try {
    existingSnap = await getDoc(userRef);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${USERS_COLLECTION}/${user.uid}`);
  }

  if (existingSnap.exists()) {
    const existingData = existingSnap.data() as UserProfile;

    // Tentative légitime de synchronisation du registre admin côté serveur uniquement
    // si le jeton d'authentification est vérifié. Les règles Firestore refusent tout accès non autorisé.
    if (user.emailVerified && existingData.role !== 'ADMINISTRATEUR') {
      const isAlreadyAdminDoc = await checkServerAdminStatus(user.uid);
      if (isAlreadyAdminDoc) {
        try {
          await updateDoc(userRef, { role: 'ADMINISTRATEUR', updatedAt: serverTimestamp() });
          return { ...existingData, role: 'ADMINISTRATEUR' };
        } catch {
          return existingData;
        }
      }
    }

    return existingData;
  }

  // Tentative de reconnaissance initiale du compte administrateur vérifié par le serveur Firestore.
  let grantedRole: UserRole = 'APPRENANT';
  if (user.emailVerified) {
    try {
      await setDoc(doc(db, ADMINS_COLLECTION, user.uid), {
        uid: user.uid,
        grantedAt: serverTimestamp(),
      });
      grantedRole = 'ADMINISTRATEUR';
    } catch {
      // Comportement attendu pour tout compte apprenant : les règles Firestore bloquent /admins
      grantedRole = 'APPRENANT';
    }
  }

  const parsed = splitDisplayName(user.displayName);
  const firstName = (overrides?.firstName ?? parsed.firstName).slice(0, 80);
  const lastName = (overrides?.lastName ?? parsed.lastName).slice(0, 80);

  const newProfileData = {
    uid: user.uid,
    email: (user.email || '').slice(0, 180),
    firstName,
    lastName,
    bio: '',
    profession: '',
    city: '',
    whatsapp: '',
    hausaLevel: 'debutant' as HausaSelfLevel,
    role: grantedRole,
    verified: false,
    hasAvatar: false,
    currentLevel: 1,
    progressPercent: 0,
    coins: 0,
    completedLessonsCount: 0,
    passedLevelExamsCount: 0,
    completedSimulationsCount: 0,
    badgesCount: 0,
    certificatesCount: 0,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(userRef, newProfileData);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${USERS_COLLECTION}/${user.uid}`);
  }

  const createdSnap = await getDoc(userRef);
  return createdSnap.data() as UserProfile;
}

export async function updateUserProfile(
  uid: string,
  updates: {
    firstName: string;
    lastName: string;
    bio: string;
    profession: string;
    city: string;
    whatsapp: string;
    hausaLevel: HausaSelfLevel;
  },
): Promise<void> {
  const userRef = doc(db, USERS_COLLECTION, uid);
  const payload = {
    firstName: updates.firstName.trim().slice(0, 80),
    lastName: updates.lastName.trim().slice(0, 80),
    bio: updates.bio.trim().slice(0, 400),
    profession: updates.profession.trim().slice(0, 100),
    city: updates.city.trim().slice(0, 100),
    whatsapp: updates.whatsapp.trim().slice(0, 30),
    hausaLevel: updates.hausaLevel,
    updatedAt: serverTimestamp(),
  };

  try {
    await updateDoc(userRef, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${USERS_COLLECTION}/${uid}`);
  }
}

export async function ensureUserSettings(uid: string): Promise<UserSettings> {
  const ref = doc(db, SETTINGS_COLLECTION, uid);
  let snap;
  try {
    snap = await getDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${SETTINGS_COLLECTION}/${uid}`);
  }

  if (snap.exists()) {
    return snap.data() as UserSettings;
  }

  const defaults = buildDefaultSettings(uid);
  try {
    await setDoc(ref, { ...defaults, updatedAt: serverTimestamp() });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${SETTINGS_COLLECTION}/${uid}`);
  }
  return defaults;
}

export async function saveUserSettings(
  uid: string,
  settings: Omit<UserSettings, 'uid' | 'updatedAt'>,
): Promise<void> {
  const ref = doc(db, SETTINGS_COLLECTION, uid);
  try {
    await updateDoc(ref, {
      notifLessonReminders: settings.notifLessonReminders,
      notifNewContent: settings.notifNewContent,
      notifExamResults: settings.notifExamResults,
      autoPlayAudio: settings.autoPlayAudio,
      audioSpeed: settings.audioSpeed,
      dailyReminderTime: settings.dailyReminderTime,
      theme: settings.theme,
      textSize: settings.textSize,
      interfaceLanguage: 'fr',
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `${SETTINGS_COLLECTION}/${uid}`);
  }
}

export async function getUserAvatar(uid: string): Promise<string | null> {
  const ref = doc(db, AVATARS_COLLECTION, uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as { photoData?: string };
    return typeof data.photoData === 'string' && data.photoData.startsWith('data:image/')
      ? data.photoData
      : null;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `${AVATARS_COLLECTION}/${uid}`);
  }
}

export async function saveUserAvatar(uid: string, photoDataUrl: string): Promise<void> {
  if (!photoDataUrl.startsWith('data:image/')) {
    throw new Error('Format d’image non pris en charge.');
  }
  if (photoDataUrl.length > 350000) {
    throw new Error('Image trop volumineuse après compression.');
  }

  const avatarRef = doc(db, AVATARS_COLLECTION, uid);
  const userRef = doc(db, USERS_COLLECTION, uid);

  try {
    await setDoc(avatarRef, {
      uid,
      photoData: photoDataUrl,
      updatedAt: serverTimestamp(),
    });
    await updateDoc(userRef, {
      hasAvatar: true,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${AVATARS_COLLECTION}/${uid}`);
  }
}

export async function deleteUserAvatar(uid: string): Promise<void> {
  const avatarRef = doc(db, AVATARS_COLLECTION, uid);
  const userRef = doc(db, USERS_COLLECTION, uid);

  try {
    await deleteDoc(avatarRef);
    await updateDoc(userRef, {
      hasAvatar: false,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${AVATARS_COLLECTION}/${uid}`);
  }
}

export async function getFounderPhoto(): Promise<string | null> {
  const ref = doc(db, SITE_ASSETS_COLLECTION, FOUNDER_ASSET_KEY);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) return null;
    const data = snap.data() as { photoData?: string };
    return typeof data.photoData === 'string' && data.photoData.startsWith('data:image/')
      ? data.photoData
      : null;
  } catch {
    return null;
  }
}

export async function saveFounderPhoto(adminUid: string, photoDataUrl: string): Promise<void> {
  if (!photoDataUrl.startsWith('data:image/') || photoDataUrl.length > 350000) {
    throw new Error('Format ou taille d’image invalide.');
  }
  const ref = doc(db, SITE_ASSETS_COLLECTION, FOUNDER_ASSET_KEY);
  try {
    await setDoc(ref, {
      assetKey: FOUNDER_ASSET_KEY,
      photoData: photoDataUrl,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `${SITE_ASSETS_COLLECTION}/${FOUNDER_ASSET_KEY}`);
  }
}

export async function deleteFounderPhoto(): Promise<void> {
  const ref = doc(db, SITE_ASSETS_COLLECTION, FOUNDER_ASSET_KEY);
  try {
    await deleteDoc(ref);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${SITE_ASSETS_COLLECTION}/${FOUNDER_ASSET_KEY}`);
  }
}

export async function deleteAllUserData(uid: string): Promise<void> {
  const deletions = [
    deleteDoc(doc(db, AVATARS_COLLECTION, uid)),
    deleteDoc(doc(db, SETTINGS_COLLECTION, uid)),
    deleteDoc(doc(db, USERS_COLLECTION, uid)),
  ];

  const results = await Promise.allSettled(deletions);
  const failed = results.find((r) => r.status === 'rejected');
  if (failed && failed.status === 'rejected') {
    handleFirestoreError(failed.reason, OperationType.DELETE, `${USERS_COLLECTION}/${uid}`);
  }
}

export function exportUserDataAsJson(profile: UserProfile, settings: UserSettings): void {
  const payload = {
    plateforme: 'DR BALO HAOUSSA MÉDICAL',
    version: '1.0',
    exportDate: new Date().toISOString(),
    profil: {
      uid: profile.uid,
      email: profile.email,
      prenom: profile.firstName,
      nom: profile.lastName,
      presentation: profile.bio,
      profession: profile.profession,
      ville: profile.city,
      whatsapp: profile.whatsapp,
      niveauHaoussaDeclare: profile.hausaLevel,
      role: profile.role,
      niveauActuel: profile.currentLevel,
      progressionPourcent: profile.progressPercent,
      piecesVirtuelles: profile.coins,
      leconsTerminees: profile.completedLessonsCount,
      examensDeNiveauReussis: profile.passedLevelExamsCount,
      simulationsReussies: profile.completedSimulationsCount,
      badgesObtenus: profile.badgesCount,
      attestationsObtenues: profile.certificatesCount,
    },
    parametres: {
      rappelsLecons: settings.notifLessonReminders,
      nouveauxContenus: settings.notifNewContent,
      resultatsExamen: settings.notifExamResults,
      lectureAudioAuto: settings.autoPlayAudio,
      vitesseAudio: settings.audioSpeed,
      heureRappelQuotidien: settings.dailyReminderTime,
      theme: settings.theme,
      tailleTexte: settings.textSize,
      langueInterface: settings.interfaceLanguage,
    },
  };

  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dr-balo-mes-donnees-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}
