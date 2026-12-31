import React, { useEffect, useState } from 'react';
import {
  Award,
  Camera,
  CheckCircle2,
  ClipboardList,
  Coins,
  Edit3,
  FileBadge2,
  LogOut,
  MessageCircle,
  Save,
  Settings,
  Shield,
  Trash2,
  User as UserIcon,
} from 'lucide-react';
import { BRAND, HEALTH_PROFESSIONS, NIGER_CITIES } from '../constants/brand';
import { useAuth } from '../context/AuthContext';
import { mapAuthErrorToFrench, requestPasswordReset } from '../services/authService';
import {
  computeEmptySnapshot,
  loadUserPedagogicalSnapshot,
  type UserPedagogicalSnapshot,
} from '../services/courseService';
import {
  computeEmptyPhase3Snapshot,
  loadUserPhase3Snapshot,
  type UserPhase3Snapshot,
} from '../services/economyService';
import { downloadCertificatePdf } from '../services/pdfCertificateService';
import type { AppRoute, HausaSelfLevel } from '../types/models';
import { ImageCropperModal } from '../components/common/ImageCropperModal';
import { UserAvatar } from '../components/common/UserAvatar';

interface ProfilePageProps {
  onNavigate: (route: AppRoute) => void;
}

function formatDateFr(value: unknown): string {
  if (!value) return 'Disponible dès la prochaine actualisation';
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  if (value instanceof Date) {
    return value.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  }
  return 'Compte actif';
}

export const ProfilePage: React.FC<ProfilePageProps> = ({ onNavigate }) => {
  const { user, profile, avatarUrl, saveProfile, uploadAvatar, removeAvatar, logout } = useAuth();

  const [editing, setEditing] = useState(false);
  const [cropperOpen, setCropperOpen] = useState(false);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [bio, setBio] = useState('');
  const [profession, setProfession] = useState('');
  const [city, setCity] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [hausaLevel, setHausaLevel] = useState<HausaSelfLevel>('debutant');

  const [saving, setSaving] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pedagogical, setPedagogical] = useState<UserPedagogicalSnapshot>(computeEmptySnapshot);
  const [phase3, setPhase3] = useState<UserPhase3Snapshot>(computeEmptyPhase3Snapshot);

  useEffect(() => {
    if (profile) {
      setFirstName(profile.firstName || '');
      setLastName(profile.lastName || '');
      setBio(profile.bio || '');
      setProfession(profile.profession || '');
      setCity(profile.city || '');
      setWhatsapp(profile.whatsapp || '');
      setHausaLevel(profile.hausaLevel || 'debutant');
    }
  }, [profile]);

  useEffect(() => {
    let active = true;
    if (!user) return;
    Promise.all([loadUserPedagogicalSnapshot(user.uid), loadUserPhase3Snapshot(user.uid)]).then(
      ([p2, p3]) => {
        if (!active) return;
        setPedagogical(p2);
        setPhase3(p3);
      },
    );
    return () => {
      active = false;
    };
  }, [user]);

  if (!profile || !user) return null;

  const fullName = `${profile.firstName} ${profile.lastName}`.trim() || 'Nom non renseigné';

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setErrorMessage(null);
    if (!firstName.trim() || !lastName.trim()) {
      setErrorMessage('Votre nom et votre prénom sont obligatoires.');
      return;
    }
    setSaving(true);
    try {
      await saveProfile({
        firstName,
        lastName,
        bio,
        profession,
        city,
        whatsapp,
        hausaLevel,
      });
      setEditing(false);
      setStatusMessage('Vos informations personnelles ont été enregistrées.');
    } catch {
      setErrorMessage('Impossible de sauvegarder vos modifications. Réessayez.');
    } finally {
      setSaving(false);
    }
  };

  const handleAvatarSave = async (dataUrl: string) => {
    await uploadAvatar(dataUrl);
    setCropperOpen(false);
    setStatusMessage('Votre photo de profil a été mise à jour.');
  };

  const handleAvatarRemove = async () => {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await removeAvatar();
      setStatusMessage('Votre photo de profil a été supprimée.');
    } catch {
      setErrorMessage('Impossible de supprimer la photo de profil.');
    }
  };

  const handlePasswordReset = async () => {
    if (!profile.email) return;
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      await requestPasswordReset(profile.email);
      setStatusMessage(
        `Un lien sécurisé de modification du mot de passe a été envoyé à ${profile.email}.`,
      );
    } catch (err) {
      setErrorMessage(mapAuthErrorToFrench(err));
    }
  };

  const handleLogout = async () => {
    await logout();
    onNavigate('accueil');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Menu latéral Mon compte */}
          <aside className="lg:col-span-3 rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-3 space-y-1">
            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#0B2559]/8 dark:bg-slate-800 text-sm font-semibold text-[#0B2559] dark:text-white cursor-pointer"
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
              className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
            >
              <Settings className="h-4 w-4" />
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
                onClick={() => void handleLogout()}
                className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold text-[#F97316] hover:bg-orange-50 dark:hover:bg-orange-950/30 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" />
                Se déconnecter
              </button>
            </div>
          </aside>

          {/* Contenu principal */}
          <div className="lg:col-span-9 space-y-6">
            <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
                  Mon compte
                </p>
                <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                  Mon profil
                </h1>
                <div className="mt-2 h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Gérez votre photo, vos informations personnelles et consultez votre parcours réel.
                </p>
              </div>
              {!editing && (
                <button
                  type="button"
                  onClick={() => {
                    setEditing(true);
                    setStatusMessage(null);
                    setErrorMessage(null);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Edit3 className="h-4 w-4" />
                  Modifier mon profil
                </button>
              )}
            </header>

            {statusMessage && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}
            {errorMessage && (
              <div
                role="alert"
                className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
              >
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              {/* Carte Photo + Synthèse */}
              <div className="md:col-span-5 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 text-center space-y-5">
                <div className="flex flex-col items-center gap-3">
                  <UserAvatar
                    src={avatarUrl}
                    firstName={profile.firstName}
                    lastName={profile.lastName}
                    size="xl"
                    verified={profile.verified}
                    showVerifiedSlot
                  />
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 max-w-xs">
                    {profile.verified
                      ? 'Badge bleu de vérification actif (distinction plateforme — ne constitue pas une qualification médicale)'
                      : 'Badge bleu débloqué au niveau 30 d’assiduité ou par l’administration'}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCropperOpen(true)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Camera className="h-4 w-4" />
                    {avatarUrl ? 'Changer / recadrer' : 'Importer une photo'}
                  </button>
                  {avatarUrl && (
                    <button
                      type="button"
                      onClick={() => void handleAvatarRemove()}
                      aria-label="Supprimer ma photo de profil"
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-red-200 dark:border-red-900 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      Supprimer
                    </button>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                  <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                    {fullName}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {profile.role === 'ADMINISTRATEUR' ? 'Administrateur & Apprenant' : 'Apprenant'} · Inscrit le {formatDateFr(profile.createdAt)}
                  </p>
                  {profile.bio && (
                    <p className="pt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {profile.bio}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Niveau</p>
                    <p className="text-lg font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                      {pedagogical.currentLevel}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Progrès</p>
                    <p className="text-lg font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                      {pedagogical.progressPercent}%
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Pièces</p>
                    <p className="text-lg font-extrabold text-[#D99B26] tabular-nums inline-flex items-center gap-1 justify-center">
                      <Coins className="h-4 w-4" />
                      {(profile.coins ?? 0).toLocaleString('fr-FR')}
                    </p>
                  </div>
                </div>
              </div>

              {/* Formulaire d'informations personnelles */}
              <div className="md:col-span-7 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 sm:p-7">
                <form onSubmit={(e) => void handleSave(e)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prof-first-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Prénom
                      </label>
                      <input
                        id="prof-first-name"
                        type="text"
                        disabled={!editing}
                        maxLength={80}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 disabled:text-slate-600 dark:disabled:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                      />
                    </div>
                    <div>
                      <label htmlFor="prof-last-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Nom
                      </label>
                      <input
                        id="prof-last-name"
                        type="text"
                        disabled={!editing}
                        maxLength={80}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 disabled:text-slate-600 dark:disabled:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prof-email" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                      Adresse e-mail
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      disabled
                      value={profile.email}
                      className="w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 px-3.5 py-2.5 text-sm text-slate-600 dark:text-slate-300"
                    />
                  </div>

                  <div>
                    <label htmlFor="prof-bio" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                      Présentation (facultative)
                    </label>
                    <textarea
                      id="prof-bio"
                      rows={3}
                      disabled={!editing}
                      maxLength={400}
                      placeholder="Quelques mots sur votre parcours médical ou vos objectifs d’apprentissage..."
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 disabled:text-slate-600 dark:disabled:text-slate-300 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="prof-profession" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Profession
                      </label>
                      <select
                        id="prof-profession"
                        disabled={!editing}
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                      >
                        <option value="">Non renseignée</option>
                        {HEALTH_PROFESSIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="prof-city" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                        Ville
                      </label>
                      <select
                        id="prof-city"
                        disabled={!editing}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                      >
                        <option value="">Non renseignée</option>
                        {NIGER_CITIES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="prof-whatsapp" className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                      Numéro WhatsApp (facultatif)
                    </label>
                    <input
                      id="prof-whatsapp"
                      type="tel"
                      disabled={!editing}
                      maxLength={30}
                      placeholder="+227 90 00 00 00"
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white disabled:bg-slate-50 dark:disabled:bg-slate-800/50 focus:outline-none focus:ring-2 focus:ring-[#F97316]/50"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                      Niveau actuel estimé en haoussa
                    </span>
                    <div className="grid grid-cols-3 gap-2 p-1 rounded-xl bg-slate-100 dark:bg-slate-800/80">
                      {(
                        [
                          { id: 'debutant', label: 'Débutant' },
                          { id: 'intermediaire', label: 'Intermédiaire' },
                          { id: 'avance', label: 'Avancé' },
                        ] as { id: HausaSelfLevel; label: string }[]
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          disabled={!editing}
                          onClick={() => setHausaLevel(opt.id)}
                          className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors ${
                            hausaLevel === opt.id
                              ? 'bg-[#0B2559] text-white shadow-sm'
                              : 'text-slate-600 dark:text-slate-300'
                          } ${editing ? 'cursor-pointer' : 'cursor-default'}`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {editing && (
                    <div className="flex items-center justify-end gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditing(false);
                          setFirstName(profile.firstName || '');
                          setLastName(profile.lastName || '');
                          setBio(profile.bio || '');
                          setProfession(profile.profession || '');
                          setCity(profile.city || '');
                          setWhatsapp(profile.whatsapp || '');
                          setHausaLevel(profile.hausaLevel || 'debutant');
                        }}
                        className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        Annuler
                      </button>
                      <button
                        type="submit"
                        disabled={saving}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-60 transition-colors cursor-pointer"
                      >
                        <Save className="h-4 w-4" />
                        {saving ? 'Enregistrement...' : 'Enregistrer les modifications'}
                      </button>
                    </div>
                  )}
                </form>

                {/* Sécurité */}
                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-slate-100 dark:bg-slate-800 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
                      <Shield className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#0B2559] dark:text-white">
                        Mot de passe et sécurité
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Recevez un lien sécurisé par e-mail pour définir ou changer votre mot de passe.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handlePasswordReset()}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-semibold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Modifier
                  </button>
                </div>
              </div>
            </div>

            {/* Badges, historique des examens, attestations (données réelles Phase 3) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => onNavigate('recompenses')}
                className="text-left rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-2 hover:border-[#D99B26]/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 text-[#0B2559] dark:text-white font-bold text-sm">
                  <Award className="h-4 w-4 text-[#D99B26]" />
                  <span>
                    Badges ({(profile.verified ? 1 : 0) + (profile.honorBadgeAwarded ? 1 : 0)})
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {profile.verified ? 'Badge bleu de vérification actif. ' : 'Badge bleu non activé. '}
                  {profile.honorBadgeAwarded
                    ? 'Badge d’honneur doré obtenu !'
                    : 'Badge d’honneur doré débloqué après l’examen clinique final.'}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('historique-evaluations')}
                className="text-left rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-2 hover:border-[#0B2559]/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-2.5 text-[#0B2559] dark:text-white font-bold text-sm">
                  <ClipboardList className="h-4 w-4 text-[#F97316]" />
                  <span>Historique des examens ({pedagogical.examAttempts.length})</span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {pedagogical.examAttempts.length > 0
                    ? `${pedagogical.passedLevelExamsCount} / 6 examens de niveau réussis · ${pedagogical.completedLessonsCount} / 48 leçons terminées. Cliquez pour consulter le détail.`
                    : 'Aucune tentative d’examen enregistrée pour le moment. Cliquez pour ouvrir l’historique.'}
                </p>
              </button>

              <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-2">
                <div className="flex items-center gap-2.5 text-[#0B2559] dark:text-white font-bold text-sm">
                  <FileBadge2 className="h-4 w-4 text-[#0B2559] dark:text-sky-300" />
                  <span>Attestations ({phase3.certificates.length})</span>
                </div>
                {phase3.certificates.length === 0 ? (
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    Aucune attestation délivrée. L’examen clinique final ouvrira droit à votre attestation PDF.
                  </p>
                ) : (
                  <div className="space-y-2 pt-1">
                    {phase3.certificates.map((cert) => (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => void downloadCertificatePdf(cert)}
                        className="w-full text-left text-xs font-bold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                      >
                        Télécharger PDF · {cert.scoreOutOf20}/20 ({cert.verificationCode})
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <ImageCropperModal
        isOpen={cropperOpen}
        title="Ma photo de profil"
        shape="circle"
        onCancel={() => setCropperOpen(false)}
        onConfirm={handleAvatarSave}
      />
    </div>
  );
};
