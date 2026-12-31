import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  BookOpen,
  ClipboardCheck,
  Coins,
  Lock,
  MessageSquare,
  PlaySquare,
  ShieldCheck,
  Trophy,
} from 'lucide-react';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import { getLessonById, TOTAL_LESSONS_COUNT } from '../data/lessons';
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
import { LOCKED_FINAL_EXAM_MESSAGE } from './FinalExamPage';
import type { AppRoute } from '../types/models';
import { UserAvatar } from '../components/common/UserAvatar';

interface DashboardPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate }) => {
  const { user, profile, avatarUrl, isAdmin } = useAuth();
  const [snapshot, setSnapshot] = useState<UserPedagogicalSnapshot>(computeEmptySnapshot);
  const [phase3, setPhase3] = useState<UserPhase3Snapshot>(computeEmptyPhase3Snapshot);
  const [lockToast, setLockToast] = useState(false);
  const lockTimerRef = useRef<number | null>(null);

  useEffect(() => {
    let active = true;
    if (!user) return;
    Promise.all([loadUserPedagogicalSnapshot(user.uid), loadUserPhase3Snapshot(user.uid)]).then(
      ([p2, p3]) => {
        if (!active) return;
        setSnapshot(p2);
        setPhase3(p3);
      },
    );
    return () => {
      active = false;
    };
  }, [user]);

  useEffect(() => {
    return () => {
      if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    };
  }, []);

  if (!profile) return null;

  const activeLevel =
    CURRICULUM_LEVELS.find((l) => l.number === snapshot.currentLevel) ?? CURRICULUM_LEVELS[0];
  const resumeLesson = getLessonById(snapshot.lastResumeLessonId);
  const totalCoins = profile.coins ?? 0;
  const completedSims = phase3.completedUniqueSimulationIds.size;
  const finalExamUnlocked =
    snapshot.completedLessonsCount >= 48 &&
    snapshot.passedLevelExamsCount >= 6 &&
    completedSims >= 6;
  const unreadNotifs = phase3.notifications.filter((n) => !n.read);

  const handleFinalExamClick = () => {
    if (finalExamUnlocked) {
      onNavigate('examen-final');
      return;
    }
    setLockToast(true);
    if (lockTimerRef.current) window.clearTimeout(lockTimerRef.current);
    lockTimerRef.current = window.setTimeout(() => setLockToast(false), 5000);
  };

  const displayFirstName = profile.firstName || 'Apprenant';
  const quickModules: {
    route: AppRoute;
    title: string;
    description: string;
    actionLabel: string;
    icon: React.ReactNode;
    iconBg: string;
    phaseLabel: string;
  }[] = [
    {
      route: 'mes-cours',
      title: 'Mes cours',
      description: 'Les 6 niveaux et 48 leçons structurées en haoussa nigérien.',
      actionLabel: 'Ouvrir Mes cours',
      icon: <BookOpen className="h-5 w-5 text-[#0B2559] dark:text-sky-300" />,
      iconBg: 'bg-[#0B2559]/10 dark:bg-sky-900/30',
      phaseLabel: 'Disponible',
    },
    {
      route: 'simulations',
      title: 'Mes simulations',
      description: 'Dialogues évolutifs avec des patients virtuels du Niger.',
      actionLabel: 'Consulter',
      icon: <MessageSquare className="h-5 w-5 text-[#F97316]" />,
      iconBg: 'bg-[#F97316]/12',
      phaseLabel: 'Disponible',
    },
    {
      route: 'historique-evaluations',
      title: 'Mes évaluations',
      description: 'Historique réel de vos quiz de leçons et examens de niveau (/20).',
      actionLabel: 'Consulter',
      icon: <ClipboardCheck className="h-5 w-5 text-[#0B2559] dark:text-sky-300" />,
      iconBg: 'bg-[#0B2559]/10 dark:bg-sky-900/30',
      phaseLabel: 'Disponible',
    },
    {
      route: 'bibliotheque',
      title: 'Ma vidéothèque',
      description: 'Vidéos pédagogiques animées et formations réelles.',
      actionLabel: 'Explorer',
      icon: <PlaySquare className="h-5 w-5 text-[#F97316]" />,
      iconBg: 'bg-[#F97316]/12',
      phaseLabel: 'Disponible',
    },
    {
      route: 'recompenses',
      title: 'Mes récompenses',
      description: 'Badges, pièces, achats et attestations PDF.',
      actionLabel: 'Voir l’espace',
      icon: <Trophy className="h-5 w-5 text-[#D99B26]" />,
      iconBg: 'bg-[#D99B26]/15',
      phaseLabel: 'Disponible',
    },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* En-tête de bienvenue */}
        <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => onNavigate('profil')}
              aria-label="Ouvrir Mon profil"
              className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-full cursor-pointer"
            >
              <UserAvatar
                src={avatarUrl}
                firstName={profile.firstName}
                lastName={profile.lastName}
                size="lg"
                verified={profile.verified}
                showVerifiedSlot
              />
            </button>

            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                Bonjour, {displayFirstName}
              </h1>
              <div className="h-0.5 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Ensemble, avançons vers une communication médicale plus humaine en haoussa nigérien.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('admin')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2559] text-white text-xs font-semibold hover:bg-[#103275] transition-colors whitespace-nowrap cursor-pointer"
              >
                <ShieldCheck className="h-4 w-4 text-[#EAB308]" />
                Espace administrateur
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate('profil')}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E3A] text-xs font-semibold text-[#0B2559] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Mon profil
            </button>
          </div>
        </section>

        {/* Indicateurs réels du compte (sans fausses statistiques) */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            type="button"
            onClick={() => onNavigate('recompenses')}
            className="text-left rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4 hover:border-[#D99B26]/60 transition-colors cursor-pointer"
          >
            <div className="h-11 w-11 rounded-xl bg-[#D99B26]/15 text-[#D99B26] flex items-center justify-center shrink-0">
              <Coins className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Solde de pièces</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {totalCoins.toLocaleString('fr-FR')} pièce{totalCoins > 1 ? 's' : ''}
              </p>
            </div>
          </button>

          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#0B2559]/10 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Examens de niveau réussis</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {snapshot.passedLevelExamsCount} / 6
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#F97316]/12 text-[#F97316] flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Progression générale</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {snapshot.progressPercent} %
              </p>
            </div>
          </div>
        </section>

        {/* Carte de progression principale */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-4 flex-1 max-w-2xl">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-semibold text-[#D99B26]">
                <span>Ma progression</span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">·</span>
                <span className="text-[#0B2559] dark:text-sky-300 tabular-nums">
                  Niveau actuel : {snapshot.currentLevel}
                </span>
              </div>

              <h2 className="text-2xl font-extrabold text-[#0B2559] dark:text-white">
                Niveau {activeLevel.number} : {activeLevel.title}
              </h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                  <span>
                    {snapshot.completedLessonsCount} / {TOTAL_LESSONS_COUNT} leçons terminées
                  </span>
                  <span className="font-semibold text-[#0B2559] dark:text-white">
                    {snapshot.progressPercent} %
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#F97316] transition-all"
                    style={{ width: `${Math.min(100, Math.max(0, snapshot.progressPercent))}%` }}
                  />
                </div>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300">
                Les 6 niveaux et 48 leçons interactives sont ouverts. Poursuivez votre apprentissage
                à votre rythme en haoussa nigérien.
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {resumeLesson && (
                  <button
                    type="button"
                    onClick={() => onNavigate('lecon', resumeLesson.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
                  >
                    {snapshot.completedLessonsCount > 0 ? 'Reprendre' : 'Commencer'} : N
                    {resumeLesson.levelNumber}·L{resumeLesson.order}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => onNavigate('mes-cours')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-bold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Voir les 6 niveaux
                </button>
              </div>
            </div>

            <div className="hidden lg:flex h-28 w-28 rounded-3xl bg-[#0B2559]/6 dark:bg-slate-800/80 items-center justify-center shrink-0">
              <BookOpen className="h-12 w-12 text-[#0B2559] dark:text-sky-300" strokeWidth={1.6} />
            </div>
          </div>
        </section>

        {/* Accès aux modules de la plateforme */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {quickModules.map((mod) => (
            <button
              key={mod.route}
              type="button"
              onClick={() => onNavigate(mod.route)}
              className="group text-left rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex flex-col justify-between gap-4 hover:border-[#0B2559]/40 dark:hover:border-slate-600 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className={`h-10 w-10 rounded-xl flex items-center justify-center ${mod.iconBg}`}>
                    {mod.icon}
                  </span>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {mod.phaseLabel}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">{mod.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {mod.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#F97316] group-hover:translate-x-0.5 transition-transform">
                {mod.actionLabel}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </button>
          ))}
        </section>

        {/* Aperçu notification non lue */}
        {unreadNotifs.length > 0 && (
          <button
            type="button"
            onClick={() => onNavigate('recompenses')}
            className="w-full text-left rounded-2xl bg-sky-50/80 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 p-4 flex items-center justify-between gap-4 hover:border-[#0B2559]/40 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <Bell className="h-5 w-5 text-[#F97316] shrink-0" />
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-[#0B2559] dark:text-white truncate">
                  {unreadNotifs[0].title}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300 truncate">
                  {unreadNotifs[0].message}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-[#0B2559] dark:text-sky-300 shrink-0">
              Voir ({unreadNotifs.length})
            </span>
          </button>
        )}

        {/* Toast cadenas temporaire 5 secondes lorsque l'examen final est verrouillé */}
        {lockToast && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/70 px-5 py-4 text-sm font-semibold text-amber-950 dark:text-amber-100 shadow-sm"
          >
            <Lock className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
            <p>{LOCKED_FINAL_EXAM_MESSAGE}</p>
          </div>
        )}

        {/* Carte d'accès Examen clinique final */}
        <section className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className={`h-11 w-11 rounded-xl text-white flex items-center justify-center shrink-0 ${
                finalExamUnlocked ? 'bg-emerald-600' : 'bg-[#0B2559]'
              }`}
            >
              {finalExamUnlocked ? <Trophy className="h-5 w-5" /> : <Lock className="h-5 w-5" />}
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">
                Examen clinique final · {finalExamUnlocked ? 'Débloqué' : 'Verrouillé'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                {snapshot.completedLessonsCount}/48 leçons · {snapshot.passedLevelExamsCount}/6 examens · {completedSims}/6 simulations obligatoires.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleFinalExamClick}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            {finalExamUnlocked ? 'Passer l’examen' : 'Accéder'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
      </div>
    </div>
  );
};
