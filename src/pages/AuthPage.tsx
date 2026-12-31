import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { BRAND } from '../constants/brand';
import { useAuth } from '../context/AuthContext';
import { mapAuthErrorToFrench, requestPasswordReset } from '../services/authService';
import type { AppRoute } from '../types/models';
import { BrandLogo } from '../components/common/BrandLogo';

interface AuthPageProps {
  onNavigate: (route: AppRoute) => void;
}

type AuthMode = 'login' | 'register' | 'forgot';

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate }) => {
  const { loginWithGoogle, loginWithEmail, registerAccount, user } = useAuth();
  const [mode, setMode] = useState<AuthMode>('login');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (user) {
    return (
      <div className="min-h-[65vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
          <div className="mx-auto h-12 w-12 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h1 className="text-xl font-bold text-[#0B2559] dark:text-white">
            Vous êtes déjà connecté(e)
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Accédez à votre tableau de bord ou consultez votre profil personnel.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={() => onNavigate('tableau-de-bord')}
              className="px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] cursor-pointer"
            >
              Tableau de bord
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#0B2559] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Mon profil
            </button>
          </div>
        </div>
      </div>
    );
  }

  const switchMode = (next: AuthMode) => {
    setMode(next);
    setError(null);
    setSuccessMessage(null);
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setSuccessMessage(null);
    setSubmitting(true);
    try {
      await loginWithGoogle();
      onNavigate('tableau-de-bord');
    } catch (err) {
      setError(mapAuthErrorToFrench(err));
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }

    if (mode === 'forgot') {
      setSubmitting(true);
      try {
        await requestPasswordReset(trimmedEmail);
        setSuccessMessage(
          'Si un compte est associé à cette adresse, un lien sécurisé de réinitialisation vient de vous être envoyé par e-mail.',
        );
      } catch (err) {
        setError(mapAuthErrorToFrench(err));
      } finally {
        setSubmitting(false);
      }
      return;
    }

    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }

    if (mode === 'register') {
      if (!lastName.trim() || !firstName.trim()) {
        setError('Veuillez renseigner votre nom et votre prénom.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Les deux mots de passe ne correspondent pas.');
        return;
      }
    }

    setSubmitting(true);
    try {
      if (mode === 'login') {
        await loginWithEmail(trimmedEmail, password);
        onNavigate('tableau-de-bord');
      } else {
        await registerAccount({
          firstName: firstName.trim(),
          lastName: lastName.trim(),
          email: trimmedEmail,
          password,
        });
        onNavigate('tableau-de-bord');
      }
    } catch (err) {
      setError(mapAuthErrorToFrench(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-10 sm:py-14 px-4">
      <div className="mx-auto max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        {/* Panneau visuel identitaire */}
        <div className="hidden lg:flex lg:col-span-5 flex-col justify-between rounded-3xl bg-[#0B2559] text-white p-9 overflow-hidden">
          <div className="space-y-6">
            <BrandLogo variant="card" />
            <div className="space-y-3">
              <h2 className="text-2xl font-extrabold leading-tight">
                Rejoignez une formation dédiée au soin en haoussa nigérien.
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed">
                {BRAND.slogan}
              </p>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border border-white/15 aspect-[4/3] mt-8">
            <img
              src={BRAND.aboutIllustrationUrl}
              alt="Consultation médicale bienveillante en contexte nigérien"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Formulaire */}
        <div className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 sm:p-10 shadow-sm flex flex-col justify-center">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white">
                {mode === 'login'
                  ? 'Connexion'
                  : mode === 'register'
                    ? 'Créer un compte'
                    : 'Mot de passe oublié'}
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {mode === 'login'
                  ? 'Accédez à votre espace personnel d’apprentissage.'
                  : mode === 'register'
                    ? 'Inscrivez-vous pour sauvegarder votre profil et vos préférences.'
                    : 'Recevez un lien sécurisé pour réinitialiser votre mot de passe.'}
              </p>
            </div>
            {mode === 'forgot' && (
              <button
                type="button"
                onClick={() => switchMode('login')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2559] dark:text-sky-300 hover:underline whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour
              </button>
            )}
          </div>

          {mode !== 'forgot' && (
            <>
              <div
                className="grid grid-cols-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80 mb-6"
                role="tablist"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'login'}
                  onClick={() => switchMode('login')}
                  className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    mode === 'login'
                      ? 'bg-white dark:bg-[#0B2559] text-[#0B2559] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B2559] dark:hover:text-white'
                  }`}
                >
                  Se connecter
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mode === 'register'}
                  onClick={() => switchMode('register')}
                  className={`py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                    mode === 'register'
                      ? 'bg-white dark:bg-[#0B2559] text-[#0B2559] dark:text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-[#0B2559] dark:hover:text-white'
                  }`}
                >
                  S’inscrire
                </button>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={() => void handleGoogleLogin()}
                className="w-full inline-flex items-center justify-center gap-3 px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-sm font-semibold text-slate-800 dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Continuer avec Google
              </button>

              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  ou par adresse e-mail
                </span>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-700" />
              </div>
            </>
          )}

          <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4" noValidate>
            {mode === 'register' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="auth-last-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Nom
                  </label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-last-name"
                      type="text"
                      required
                      maxLength={80}
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Votre nom"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316]"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="auth-first-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                  >
                    Prénom
                  </label>
                  <div className="relative">
                    <User className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      id="auth-first-name"
                      type="text"
                      required
                      maxLength={80}
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Votre prénom"
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316]"
                    />
                  </div>
                </div>
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Adresse e-mail
              </label>
              <div className="relative">
                <Mail className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  id="auth-email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={180}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="exemple@domaine.com"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Mot de passe
                  </label>
                  {mode === 'login' && (
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-xs font-semibold text-[#F97316] hover:underline cursor-pointer"
                    >
                      Mot de passe oublié ?
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Minimum 6 caractères"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-10 pr-10 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-confirm-password"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                >
                  Confirmation du mot de passe
                </label>
                <div className="relative">
                  <Lock className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    id="auth-confirm-password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Confirmez votre mot de passe"
                    className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 pl-10 pr-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#F97316]/50 focus:border-[#F97316]"
                  />
                </div>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-xs font-medium text-red-700 dark:text-red-300 leading-relaxed"
              >
                {error}
              </div>
            )}

            {successMessage && (
              <div
                role="status"
                className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-4 py-3 text-xs font-medium text-emerald-700 dark:text-emerald-300 leading-relaxed"
              >
                {successMessage}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {submitting
                ? 'Traitement en cours...'
                : mode === 'login'
                  ? 'Se connecter'
                  : mode === 'register'
                    ? 'Créer mon compte'
                    : 'Envoyer le lien de réinitialisation'}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-500 dark:text-slate-400">
            Chaque compte dispose de ses propres données privées et sécurisées.
          </p>
        </div>
      </div>
    </div>
  );
};
