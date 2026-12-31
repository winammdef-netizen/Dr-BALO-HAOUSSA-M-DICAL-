import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';

export function mapAuthErrorToFrench(error: unknown): string {
  const code =
    typeof error === 'object' && error !== null && 'code' in error
      ? String((error as { code: unknown }).code)
      : '';

  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'Adresse e-mail ou mot de passe incorrect.';
    case 'auth/email-already-in-use':
      return 'Un compte existe déjà avec cette adresse e-mail.';
    case 'auth/weak-password':
      return 'Le mot de passe doit contenir au moins 6 caractères.';
    case 'auth/invalid-email':
      return 'Veuillez saisir une adresse e-mail valide.';
    case 'auth/too-many-requests':
      return 'Trop de tentatives. Veuillez patienter quelques minutes avant de réessayer.';
    case 'auth/popup-closed-by-user':
      return 'La fenêtre de connexion Google a été fermée avant la fin.';
    case 'auth/popup-blocked':
      return 'Votre navigateur a bloqué la fenêtre de connexion Google. Autorisez les pop-ups puis réessayez.';
    case 'auth/operation-not-allowed':
      return 'La connexion par e-mail/mot de passe doit être activée dans la console Firebase (Authentication > Sign-in method). Vous pouvez vous connecter avec Google dès maintenant.';
    case 'auth/requires-recent-login':
      return 'Par sécurité, veuillez vous reconnecter récemment avant de supprimer votre compte.';
    case 'auth/network-request-failed':
      return 'Connexion Internet instable ou indisponible. Vérifiez votre réseau et réessayez.';
    default:
      return 'Une erreur est survenue lors de l’authentification. Veuillez réessayer.';
  }
}

export async function signInWithGoogle(): Promise<User> {
  const credential = await signInWithPopup(auth, googleProvider);
  return credential.user;
}

export async function signInWithEmail(email: string, password: string): Promise<User> {
  const credential = await signInWithEmailAndPassword(auth, email.trim(), password);
  return credential.user;
}

export async function registerWithEmail(params: {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}): Promise<User> {
  const cleanFirst = params.firstName.trim();
  const cleanLast = params.lastName.trim();
  const cleanEmail = params.email.trim();
  const credential = await createUserWithEmailAndPassword(auth, cleanEmail, params.password);

  const displayName = `${cleanFirst} ${cleanLast}`.trim();
  if (displayName) {
    await updateProfile(credential.user, { displayName });
  }

  try {
    await sendEmailVerification(credential.user);
  } catch {
    // Non bloquant si l'envoi d'e-mail échoue temporairement
  }

  return credential.user;
}

export async function requestPasswordReset(email: string): Promise<void> {
  await sendPasswordResetEmail(auth, email.trim());
}

export async function signOutCurrentUser(): Promise<void> {
  await signOut(auth);
}

export async function deleteCurrentAuthUser(user: User): Promise<void> {
  await deleteUser(user);
}
