import React, { useState } from 'react';
import {
  Bell,
  CheckCircle2,
  Clock,
  Download,
  FileBadge2,
  Globe,
  GraduationCap,
  LogOut,
  MessageCircle,
  Moon,
  Settings as SettingsIcon,
  Sun,
  Trash2,
  User as UserIcon,
  UserCog,
  Volume2,
  X,
} from 'lucide-react';
import { BRAND } from '../constants/brand';
import { useAuth } from '../context/AuthContext';
import { mapAuthErrorToFrench } from '../services/authService';
import { exportUserDataAsJson } from '../services/profileService';
import type { AppRoute, AudioSpeed, TextSizePreference, UserSettings } from '../types/models';

interface SettingsPageProps {
  onNavigate: (route: AppRoute) => void;
}

const ToggleSwitch: React.FC<{
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] cursor-pointer ${
      checked ? 'bg-[#F97316]' : 'bg-slate-300 dark:bg-slate-700'
    }`}
  >
    <span
      className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
        checked ? 'translate-x-6' : 'translate-x-1'
      }`}
    />
  </button>
);

export const SettingsPage: React.FC<SettingsPageProps> = ({ onNavigate }) => {
  const { profile, settings, updateSettings, logout, deleteAccount } = useAuth();
  const [feedback, setFeedback] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmWord, setConfirmWord] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  if (!profile || !settings) return null;

  const patchSettings = async (partial: Partial<Omit<UserSettings, 'uid' | 'updatedAt'>>) => {
    setFeedback(null);
    setError(null);
    const next: Omit<UserSettings, 'uid' | 'updatedAt'> = {
      notifLessonReminders: settings.notifLessonReminders,
      notifNewContent: settings.notifNewContent,
      notifExamResults: settings.notifExamResults,
      autoPlayAudio: settings.autoPlayAudio,
      audioSpeed: settings.audioSpeed,
      dailyReminderTime: settings.dailyReminderTime,
      theme: settings.theme,
      textSize: settings.textSize,
      interfaceLanguage: 'fr',
      ...partial,
    };
    try {
      await updateSettings(next);
      setFeedback('Préférence sauvegardée.');
    } catch {
      setError('Impossible de sauvegarder cette préférence. Vérifiez votre connexion.');
    }
  };

  const handleDownloadData = () => {
    exportUserDataAsJson(profile, settings);
    setFeedback('Export JSON de vos données téléchargé.');
  };

  const handleDeleteAccount = async () => {
    if (confirmWord.trim().toUpperCase() !== 'SUPPRIMER') {
      setDeleteError('Veuillez saisir exactement le mot SUPPRIMER pour confirmer.');
      return;
    }
    setDeleting(true);
    setDeleteError(null);
    try {
      await deleteAccount();
      setDeleteModalOpen(false);
      onNavigate('accueil');
    } catch (err) {
      setDeleteError(mapAuthErrorToFrench(err));
      setDeleting(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Menu latéral */}
          <aside className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-3 space-y-1">
            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <UserIcon className="h-4 w-4" />
              Mon profil
            </button>
            <button
              type="button"
              onClick={() => onNavigate('recompenses')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <FileBadge2 className="h-4 w-4" />
              Mes attestations
            </button>
            <button
              type="button"
              onClick={() => onNavigate('parametres')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0B2559]/8 dark:bg-slate-800 text-sm font-semibold text-[#0B2559] dark:text-white cursor-pointer"
            >
              <SettingsIcon className="h-4 w-4" />
              Paramètres
            </button>
            <a
              href={BRAND.founder.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors"
            >
              <MessageCircle className="h-4 w-4 text-[#16A34A]" />
              Aide et contact
            </a>
            <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={async () => {
                  await logout();
                  onNavigate('accueil');
                }}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#F97316] hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </button>
            </div>
          </aside>

          {/* 4 blocs fidèles à la maquette */}
          <div className="lg:col-span-9 space-y-6">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
                  Mon compte
                </p>
                <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                  Paramètres
                </h1>
                <div className="mt-2 h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Personnalisez votre expérience d’apprentissage. Chaque réglage est sauvegardé pour votre compte.
                </p>
              </div>
              {feedback && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  {feedback}
                </span>
              )}
            </header>

            {error && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
              >
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 1. Notifications */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-[#0B2559]/8 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <Bell className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
                      Notifications
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Choisissez les alertes que vous souhaitez recevoir.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Rappels de leçons
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Recevez un rappel pour poursuivre votre apprentissage.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.notifLessonReminders}
                      onChange={(val) => void patchSettings({ notifLessonReminders: val })}
                      label="Activer les rappels de leçons"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Nouveaux contenus
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Soyez informé des nouvelles leçons et simulations.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.notifNewContent}
                      onChange={(val) => void patchSettings({ notifNewContent: val })}
                      label="Activer les notifications de nouveaux contenus"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Résultats d’examen
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Recevez vos résultats après chaque évaluation.
                      </p>
                    </div>
                    <ToggleSwitch
                      checked={settings.notifExamResults}
                      onChange={(val) => void patchSettings({ notifExamResults: val })}
                      label="Activer les notifications de résultats d'examen"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Apprentissage */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-[#0B2559]/8 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
                      Apprentissage
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Ajustez vos préférences audio et vos rappels quotidiens.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5">
                      <Volume2 className="h-4 w-4 text-[#0B2559] dark:text-sky-300 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                          Lecture audio automatique
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Lire automatiquement l’audio des phrases haoussa.
                        </p>
                      </div>
                    </div>
                    <ToggleSwitch
                      checked={settings.autoPlayAudio}
                      onChange={(val) => void patchSettings({ autoPlayAudio: val })}
                      label="Activer la lecture audio automatique"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Vitesse de la voix
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Vitesse de lecture audio des cours.
                      </p>
                    </div>
                    <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                      {(
                        [
                          { id: 'lente', label: 'Lente' },
                          { id: 'normale', label: 'Normale' },
                          { id: 'rapide', label: 'Rapide' },
                        ] as { id: AudioSpeed; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => void patchSettings({ audioSpeed: opt.id })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            settings.audioSpeed === opt.id
                              ? 'bg-[#0B2559] text-white'
                              : 'text-slate-600 dark:text-slate-300 hover:text-[#0B2559] dark:hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5">
                      <Clock className="h-4 w-4 text-[#0B2559] dark:text-sky-300 mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                          Rappels quotidiens
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Heure souhaitée pour le rappel quotidien.
                        </p>
                      </div>
                    </div>
                    <input
                      type="time"
                      aria-label="Heure du rappel quotidien"
                      value={settings.dailyReminderTime}
                      onChange={(e) => {
                        if (e.target.value) {
                          void patchSettings({ dailyReminderTime: e.target.value });
                        }
                      }}
                      className="rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3 py-1.5 text-sm font-semibold text-[#0B2559] dark:text-white tabular-nums focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                    />
                  </div>
                </div>
              </section>

              {/* 3. Affichage */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-[#0B2559]/8 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
                    {settings.theme === 'dark' ? (
                      <Moon className="h-5 w-5" />
                    ) : (
                      <Sun className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
                      Affichage
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Personnalisez le thème visuel et la lisibilité du texte.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2.5">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Ambiance de la plateforme
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Choisissez la version ensoleillée pour la journée ou nocturne pour le soir.
                      </p>
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => void patchSettings({ theme: 'light' })}
                        className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          settings.theme !== 'dark'
                            ? 'border-amber-400 bg-amber-50 text-[#0B2559] shadow-2xs'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-amber-300'
                        }`}
                      >
                        <Sun className="h-4 w-4 text-amber-500" />
                        Ensoleillée
                      </button>
                      <button
                        type="button"
                        onClick={() => void patchSettings({ theme: 'dark' })}
                        className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                          settings.theme === 'dark'
                            ? 'border-sky-400/60 bg-[#0B2559] text-white shadow-2xs'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-sky-400'
                        }`}
                      >
                        <Moon className="h-4 w-4 text-sky-300" />
                        Nocturne
                      </button>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Taille du texte
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Ajustez la taille des textes dans l’application.
                      </p>
                    </div>
                    <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800 shrink-0">
                      {(
                        [
                          { id: 'small', label: 'Petite' },
                          { id: 'normal', label: 'Normale' },
                          { id: 'large', label: 'Grande' },
                        ] as { id: TextSizePreference; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => void patchSettings({ textSize: opt.id })}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                            settings.textSize === opt.id
                              ? 'bg-[#0B2559] text-white'
                              : 'text-slate-600 dark:text-slate-300 hover:text-[#0B2559] dark:hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* 4. Compte */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
                <div className="flex items-start gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                  <div className="h-10 w-10 rounded-xl bg-[#0B2559]/8 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <UserCog className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
                      Compte
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Gérez la langue d’interface et vos données personnelles.
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-[#0B2559] dark:text-sky-300 shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                          Langue de l’interface
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Langue d’affichage de la plateforme.
                        </p>
                      </div>
                    </div>
                    <span className="px-3.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-[#0B2559] dark:text-white bg-slate-50 dark:bg-slate-800">
                      Français
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#0B2559] dark:text-white">
                        Télécharger mes données
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Exportez votre profil et vos réglages au format JSON.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleDownloadData}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Télécharger
                    </button>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-red-600 dark:text-red-400">
                        Supprimer mon compte
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Action définitive et irréversible.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDeleteModalOpen(true);
                        setConfirmWord('');
                        setDeleteError(null);
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 text-xs font-semibold text-red-700 dark:text-red-300 hover:bg-red-100 dark:hover:bg-red-900/50 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmation sécurisée de suppression de compte */}
      {deleteModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Confirmer la suppression du compte"
        >
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-lg font-bold text-red-600 dark:text-red-400">
                Suppression définitive du compte
              </h3>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                aria-label="Fermer"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Cette action supprimera immédiatement votre profil, votre photo, vos préférences et votre accès. Elle est irréversible.
            </p>
            <div>
              <label
                htmlFor="confirm-delete-input"
                className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
              >
                Tapez <strong>SUPPRIMER</strong> pour confirmer :
              </label>
              <input
                id="confirm-delete-input"
                type="text"
                value={confirmWord}
                onChange={(e) => setConfirmWord(e.target.value)}
                placeholder="SUPPRIMER"
                className="w-full rounded-xl border border-red-300 dark:border-red-800 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-red-500/50"
              />
            </div>

            {deleteError && (
              <p className="text-xs font-medium text-red-600 dark:text-red-400">{deleteError}</p>
            )}

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={() => void handleDeleteAccount()}
                className="px-5 py-2.5 rounded-xl bg-red-600 text-white text-sm font-bold hover:bg-red-700 disabled:opacity-60 transition-colors cursor-pointer"
              >
                {deleting ? 'Suppression...' : 'Supprimer définitivement'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
