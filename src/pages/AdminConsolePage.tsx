import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Activity,
  AlertCircle,
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Coins,
  Download,
  FileCheck2,
  FileText,
  History,
  Image,
  Languages,
  LayoutDashboard,
  Mic,
  PlaySquare,
  RefreshCw,
  Save,
  Settings,
  ShieldCheck,
  Stethoscope,
  Tag,
  Users,
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { AdminClinicalSection } from '../components/admin/AdminClinicalSection';
import { AdminCoursesSection } from '../components/admin/AdminCoursesSection';
import { AdminLearnersSection } from '../components/admin/AdminLearnersSection';
import { AdminMediaSection } from '../components/admin/AdminMediaSection';
import { AdminSettingsSection } from '../components/admin/AdminSettingsSection';
import { AdminStatsSection } from '../components/admin/AdminStatsSection';
import { AdminValidationSection } from '../components/admin/AdminValidationSection';
import { UserAvatar } from '../components/common/UserAvatar';
import { useAuth } from '../context/AuthContext';
import { db } from '../lib/firebase';
import {
  adminComputeRealStats,
  adminFetchAllCertificates,
  adminFetchAllVideoPurchases,
  buildDefaultValidationRows,
  fetchAllLessonOverrides,
  fetchAllSimulationOverrides,
  fetchTranslationValidationEntries,
  type RealPlatformStats,
} from '../services/adminService';
import { fetchPublicPedagogicalMeta } from '../services/courseService';
import {
  adminFetchAllLearners,
  adminFetchAuditLogs,
  adminSaveRewardConfig,
  adminToggleBlueBadge,
  DEFAULT_REWARD_CONFIG,
  fetchRewardConfig,
  fetchVideoCatalog,
} from '../services/economyService';
import { downloadCertificatePdf } from '../services/pdfCertificateService';
import { fetchAllMediaAssets } from '../services/storageService';
import type {
  AdminAuditLogRecord,
  AppRoute,
  CertificateRecord,
  CurriculumLessonOverrideDoc,
  ExamConfigDoc,
  MediaAssetRecord,
  RewardConfigDoc,
  SimulationOverrideDoc,
  TranslationValidationEntry,
  UserProfile,
  VideoCatalogItem,
  VideoPurchaseRecord,
} from '../types/models';

interface AdminConsolePageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

type AdminSectionId =
  | 'vue-generale'
  | 'apprenants'
  | 'cours'
  | 'traductions'
  | 'illustrations'
  | 'audios'
  | 'simulations'
  | 'cas'
  | 'examens'
  | 'videos'
  | 'prix'
  | 'pieces'
  | 'badges'
  | 'attestations'
  | 'validation'
  | 'statistiques'
  | 'parametres'
  | 'journal';

interface NavItem {
  id: AdminSectionId;
  label: string;
  group: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: 'vue-generale', label: 'Vue générale', group: 'Pilotage', icon: LayoutDashboard },
  { id: 'statistiques', label: 'Statistiques', group: 'Pilotage', icon: BarChart3 },
  { id: 'apprenants', label: 'Apprenants', group: 'Utilisateurs', icon: Users },
  { id: 'badges', label: 'Badges', group: 'Utilisateurs', icon: BadgeCheck },
  { id: 'attestations', label: 'Attestations', group: 'Utilisateurs', icon: Award },
  { id: 'cours', label: 'Cours & leçons', group: 'Pédagogie', icon: BookOpen },
  { id: 'traductions', label: 'Traductions haoussa', group: 'Pédagogie', icon: Languages },
  { id: 'validation', label: 'Validation linguistique', group: 'Pédagogie', icon: FileCheck2 },
  { id: 'illustrations', label: 'Illustrations', group: 'Médias', icon: Image },
  { id: 'audios', label: 'Audios', group: 'Médias', icon: Mic },
  { id: 'videos', label: 'Vidéos', group: 'Médias', icon: PlaySquare },
  { id: 'simulations', label: 'Simulations cliniques', group: 'Clinique', icon: Stethoscope },
  { id: 'cas', label: 'Cas cliniques', group: 'Clinique', icon: FileText },
  { id: 'examens', label: 'Examens', group: 'Clinique', icon: ClipboardCheck },
  { id: 'prix', label: 'Prix', group: 'Économie', icon: Tag },
  { id: 'pieces', label: 'Pièces & récompenses', group: 'Économie', icon: Coins },
  { id: 'parametres', label: 'Paramètres', group: 'Système', icon: Settings },
  { id: 'journal', label: 'Journal d’activité', group: 'Système', icon: History },
];

const NAV_GROUPS = ['Pilotage', 'Utilisateurs', 'Pédagogie', 'Médias', 'Clinique', 'Économie', 'Système'];

function formatDate(val: unknown): string {
  if (!val) return '—';
  if (
    typeof val === 'object' &&
    'toDate' in val &&
    typeof (val as { toDate: () => Date }).toDate === 'function'
  ) {
    return (val as { toDate: () => Date }).toDate().toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (val instanceof Date) {
    return val.toLocaleString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return '—';
}

export const AdminConsolePage: React.FC<AdminConsolePageProps> = ({ onNavigate }) => {
  const { user, profile, refreshProfile } = useAuth();
  const [activeSection, setActiveSection] = useState<AdminSectionId>('vue-generale');
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Données réelles Firestore
  const [learners, setLearners] = useState<UserProfile[]>([]);
  const [auditLogs, setAuditLogs] = useState<AdminAuditLogRecord[]>([]);
  const [videos, setVideos] = useState<VideoCatalogItem[]>([]);
  const [purchases, setPurchases] = useState<VideoPurchaseRecord[]>([]);
  const [mediaAssets, setMediaAssets] = useState<MediaAssetRecord[]>([]);
  const [lessonOverrides, setLessonOverrides] = useState<Record<string, CurriculumLessonOverrideDoc>>({});
  const [simOverrides, setSimOverrides] = useState<Record<string, SimulationOverrideDoc>>({});
  const [examConfigs, setExamConfigs] = useState<Record<number, ExamConfigDoc>>({});
  const [validationEntries, setValidationEntries] = useState<TranslationValidationEntry[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);
  const [rewardConfig, setRewardConfig] = useState<RewardConfigDoc>(DEFAULT_REWARD_CONFIG);
  const [overviewStats, setOverviewStats] = useState<RealPlatformStats | null>(null);
  const [adminInitVerified, setAdminInitVerified] = useState<boolean | null>(null);

  // Actions locales
  const [savingRewards, setSavingRewards] = useState(false);
  const [badgeBusyUid, setBadgeBusyUid] = useState<string | null>(null);
  const [auditFilter, setAuditFilter] = useState<string>('all');
  const [certBusyId, setCertBusyId] = useState<string | null>(null);

  const handleFeedback = useCallback((status: string | null, error: string | null) => {
    setStatusMsg(status);
    setErrorMsg(error);
  }, []);

  const loadAll = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [
        l,
        logs,
        vids,
        purch,
        media,
        lOv,
        sOv,
        meta,
        valEntries,
        certs,
        rew,
        stats,
        initTxSnap,
      ] = await Promise.all([
        adminFetchAllLearners().catch(() => []),
        adminFetchAuditLogs().catch(() => []),
        fetchVideoCatalog().catch(() => []),
        adminFetchAllVideoPurchases().catch(() => []),
        fetchAllMediaAssets().catch(() => []),
        fetchAllLessonOverrides().catch(() => ({})),
        fetchAllSimulationOverrides().catch(() => ({})),
        fetchPublicPedagogicalMeta().catch(() => ({ examConfigs: {}, lessonValidationOverrides: {} })),
        fetchTranslationValidationEntries().catch(() => []),
        adminFetchAllCertificates().catch(() => []),
        fetchRewardConfig().catch(() => DEFAULT_REWARD_CONFIG),
        adminComputeRealStats('all').catch(() => null),
        getDoc(doc(db, 'walletTransactions', `admin_init_${user.uid}`)).catch(() => null),
      ]);

      setLearners(l);
      setAuditLogs(logs);
      setVideos(vids);
      setPurchases(purch);
      setMediaAssets(media);
      setLessonOverrides(lOv);
      setSimOverrides(sOv);
      setExamConfigs(meta.examConfigs);
      setValidationEntries(valEntries);
      setCertificates(certs);
      setRewardConfig(rew);
      setOverviewStats(stats);
      setAdminInitVerified(initTxSnap ? initTxSnap.exists() : null);
      await refreshProfile();
    } finally {
      setLoading(false);
    }
  }, [user, refreshProfile]);

  useEffect(() => {
    void loadAll();
  }, [loadAll]);

  const pendingValidationCount = useMemo(() => {
    const map = new Map<string, TranslationValidationEntry>();
    buildDefaultValidationRows().forEach((r) => map.set(r.id, r));
    validationEntries.forEach((e) => map.set(e.id, e));
    return Array.from(map.values()).filter((r) => r.status === 'a_verifier' || r.status === 'brouillon')
      .length;
  }, [validationEntries]);

  const auditActions = useMemo(() => {
    const set = new Set<string>();
    auditLogs.forEach((l) => set.add(l.action));
    return Array.from(set).sort();
  }, [auditLogs]);

  const filteredAuditLogs = useMemo(() => {
    if (auditFilter === 'all') return auditLogs;
    return auditLogs.filter((l) => l.action === auditFilter);
  }, [auditLogs, auditFilter]);

  const honorHolders = useMemo(
    () => learners.filter((l) => l.honorBadgeAwarded),
    [learners],
  );

  const handleSaveRewardConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingRewards(true);
    handleFeedback(null, null);
    try {
      await adminSaveRewardConfig(user.uid, {
        lessonCompleted: rewardConfig.lessonCompleted,
        exerciseCompleted: rewardConfig.exerciseCompleted,
        levelExamPassed: rewardConfig.levelExamPassed,
        levelCompleted: rewardConfig.levelCompleted,
        simulationCompleted: rewardConfig.simulationCompleted,
        finalExamPassed: rewardConfig.finalExamPassed,
        level30BlueBadge: rewardConfig.level30BlueBadge,
      });
      await loadAll();
      handleFeedback('Barème des récompenses automatiques enregistré dans Firestore.', null);
    } catch {
      handleFeedback(null, 'Impossible d’enregistrer le barème des récompenses.');
    } finally {
      setSavingRewards(false);
    }
  };

  const handleToggleBadge = async (target: UserProfile) => {
    if (!user) return;
    setBadgeBusyUid(target.uid);
    handleFeedback(null, null);
    try {
      const next = !target.verified;
      const name = `${target.firstName} ${target.lastName}`.trim() || target.email;
      await adminToggleBlueBadge({
        adminUid: user.uid,
        targetUid: target.uid,
        targetName: name,
        verified: next,
      });
      await loadAll();
      handleFeedback(`Badge bleu ${next ? 'activé' : 'retiré'} pour ${name}.`, null);
    } catch {
      handleFeedback(null, 'Impossible de modifier le badge bleu.');
    } finally {
      setBadgeBusyUid(null);
    }
  };

  const handlePreviewCertificate = async (cert: CertificateRecord) => {
    setCertBusyId(cert.id);
    try {
      await downloadCertificatePdf(cert);
      handleFeedback(`Attestation PDF téléchargée pour ${cert.learnerFullName}.`, null);
    } catch {
      handleFeedback(null, 'Impossible de générer le PDF de cette attestation.');
    } finally {
      setCertBusyId(null);
    }
  };

  const currentNav = ADMIN_NAV_ITEMS.find((n) => n.id === activeSection) ?? ADMIN_NAV_ITEMS[0];

  if (!user) return null;

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 sm:py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* En-tête administratif sobre */}
        <header className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F97316]">
              <ShieldCheck className="h-4 w-4" />
              Console Administrateur · Protégée côté serveur
            </p>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              {currentNav.label}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Compte autorisé : <strong className="text-[#0B2559] dark:text-sky-200">{user.email}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 px-4 py-2 flex items-center gap-2.5">
              <Coins className="h-4 w-4 text-[#D99B26]" />
              <div>
                <p className="text-[10px] text-slate-500 dark:text-slate-400">Solde de pièces</p>
                <p className="text-sm font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                  {(profile?.coins ?? 0).toLocaleString('fr-FR')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void loadAll()}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-[#0B2559] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Actualiser
            </button>
          </div>
        </header>

        {/* Navigation mobile Android (scrollable horizontalement) */}
        <nav
          aria-label="Sections administrateur"
          className="lg:hidden flex items-center gap-2 overflow-x-auto pb-1 -mx-4 px-4"
        >
          {ADMIN_NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveSection(item.id);
                  handleFeedback(null, null);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B2559] text-white'
                    : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Retours d'action */}
        {statusMsg && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="flex items-center gap-2 rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-xs sm:text-sm font-semibold text-red-700 dark:text-red-300"
          >
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Grille principale : Sidebar ordinateur + Contenu */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Sidebar desktop (18 rubriques groupées) */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-20 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 space-y-5 max-h-[calc(100vh-6rem)] overflow-y-auto">
            {NAV_GROUPS.map((group) => (
              <div key={group} className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                  {group}
                </p>
                {ADMIN_NAV_ITEMS.filter((i) => i.group === group).map((item) => {
                  const Icon = item.icon;
                  const active = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveSection(item.id);
                        handleFeedback(null, null);
                      }}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B2559] text-white'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <span className="inline-flex items-center gap-2.5 truncate">
                        <Icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                      </span>
                      {item.id === 'validation' && pendingValidationCount > 0 && (
                        <span
                          className={`text-[10px] font-extrabold tabular-nums px-1.5 py-0.5 rounded-md ${
                            active
                              ? 'bg-[#F97316] text-white'
                              : 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                          }`}
                        >
                          {pendingValidationCount}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </aside>

          {/* Contenu de la section active */}
          <main className="lg:col-span-9 space-y-6">
            {loading && activeSection === 'vue-generale' ? (
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="h-24 rounded-2xl bg-white dark:bg-[#0F1E3A] animate-pulse"
                  />
                ))}
              </div>
            ) : null}

            {/* 1. Vue générale */}
            {activeSection === 'vue-generale' && !loading && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
                  {[
                    {
                      label: 'Inscrits',
                      val: overviewStats ? overviewStats.totalUsers.toLocaleString('fr-FR') : 'Non disponible',
                      icon: Users,
                    },
                    {
                      label: 'Actifs',
                      val: overviewStats ? overviewStats.activeUsers.toLocaleString('fr-FR') : 'Non disponible',
                      icon: Activity,
                    },
                    {
                      label: 'À valider (haoussa)',
                      val: pendingValidationCount.toLocaleString('fr-FR'),
                      icon: FileCheck2,
                    },
                    {
                      label: 'Attestations émises',
                      val: overviewStats
                        ? overviewStats.totalCertificatesIssued.toLocaleString('fr-FR')
                        : 'Non disponible',
                      icon: Award,
                    },
                    {
                      label: 'Pièces distribuées',
                      val: overviewStats
                        ? overviewStats.totalCoinsDistributed.toLocaleString('fr-FR')
                        : 'Non disponible',
                      icon: Coins,
                    },
                    {
                      label: 'Vidéos achetées',
                      val: overviewStats
                        ? overviewStats.totalVideosPurchased.toLocaleString('fr-FR')
                        : 'Non disponible',
                      icon: PlaySquare,
                    },
                    {
                      label: 'Examens niveau réussis',
                      val: overviewStats
                        ? overviewStats.totalLevelExamsPassed.toLocaleString('fr-FR')
                        : 'Non disponible',
                      icon: ClipboardCheck,
                    },
                    {
                      label: 'Simulations validées',
                      val: overviewStats
                        ? overviewStats.totalSimulationsPassed.toLocaleString('fr-FR')
                        : 'Non disponible',
                      icon: Stethoscope,
                    },
                  ].map((card) => {
                    const Icon = card.icon;
                    return (
                      <div
                        key={card.label}
                        className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
                      >
                        <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                          <Icon className="h-4 w-4 text-[#F97316] shrink-0" />
                          <span>{card.label}</span>
                        </div>
                        <p className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                          {card.val}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Accès rapides aux rubriques clés */}
                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Accès rapides
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {(
                      [
                        { id: 'apprenants', label: 'Gérer les apprenants', desc: 'Dossiers, pièces, suspension' },
                        { id: 'cours', label: 'Cours et leçons (48)', desc: 'Éditer, réorganiser, publier' },
                        { id: 'validation', label: 'Validation haoussa', desc: `${pendingValidationCount} entrée(s) en attente` },
                        { id: 'audios', label: 'Importer les audios', desc: 'Voix masculine & féminine' },
                        { id: 'videos', label: 'Catalogue vidéo', desc: 'MP4 Firebase Storage & achats' },
                        { id: 'parametres', label: 'Paramètres globaux', desc: 'Logo, fondateur, maintenance' },
                      ] as const
                    ).map((q) => (
                      <button
                        key={q.id}
                        type="button"
                        onClick={() => setActiveSection(q.id)}
                        className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-[#F97316] p-4 transition-colors cursor-pointer space-y-1"
                      >
                        <p className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                          {q.label}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{q.desc}</p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Note transparente de conformité */}
                <section className="rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 p-4 text-xs text-[#0B2559] dark:text-sky-100 leading-relaxed">
                  <strong>Données 100 % réelles :</strong> aucun utilisateur fictif, aucune statistique simulée, aucune validation linguistique inventée. Vous pouvez aussi consulter la plateforme côté apprenant via{' '}
                  <button
                    type="button"
                    onClick={() => onNavigate('mes-cours')}
                    className="underline font-bold cursor-pointer"
                  >
                    Mes cours
                  </button>
                  .
                </section>
              </div>
            )}

            {/* 2. Apprenants */}
            {activeSection === 'apprenants' && (
              <AdminLearnersSection
                adminUid={user.uid}
                learners={learners}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 3. Cours & leçons */}
            {activeSection === 'cours' && (
              <AdminCoursesSection
                adminUid={user.uid}
                overrides={lessonOverrides}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 4. Traductions haoussa */}
            {activeSection === 'traductions' && (
              <AdminValidationSection
                adminUid={user.uid}
                entries={validationEntries}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
                mode="traductions"
              />
            )}

            {/* 5. Illustrations */}
            {activeSection === 'illustrations' && (
              <AdminMediaSection
                adminUid={user.uid}
                mode="illustrations"
                videos={videos}
                purchases={purchases}
                mediaAssets={mediaAssets}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 6. Audios */}
            {activeSection === 'audios' && (
              <AdminMediaSection
                adminUid={user.uid}
                mode="audios"
                videos={videos}
                purchases={purchases}
                mediaAssets={mediaAssets}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 7. Simulations cliniques */}
            {activeSection === 'simulations' && (
              <AdminClinicalSection
                adminUid={user.uid}
                mode="simulations"
                examConfigs={examConfigs}
                simOverrides={simOverrides}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 8. Cas cliniques */}
            {activeSection === 'cas' && (
              <AdminClinicalSection
                adminUid={user.uid}
                mode="cas"
                examConfigs={examConfigs}
                simOverrides={simOverrides}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 9. Examens */}
            {activeSection === 'examens' && (
              <AdminClinicalSection
                adminUid={user.uid}
                mode="examens"
                examConfigs={examConfigs}
                simOverrides={simOverrides}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 10. Vidéos */}
            {activeSection === 'videos' && (
              <AdminMediaSection
                adminUid={user.uid}
                mode="videos"
                videos={videos}
                purchases={purchases}
                mediaAssets={mediaAssets}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 11. Prix */}
            {activeSection === 'prix' && (
              <AdminMediaSection
                adminUid={user.uid}
                mode="prix"
                videos={videos}
                purchases={purchases}
                mediaAssets={mediaAssets}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
              />
            )}

            {/* 12. Pièces & récompenses */}
            {activeSection === 'pieces' && (
              <div className="space-y-6">
                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white flex items-center gap-2">
                      <Coins className="h-5 w-5 text-[#D99B26]" />
                      Dotation initiale administrateur (unique)
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {adminInitVerified === true
                        ? 'Transaction initiale officielle (1 000 000 de pièces) vérifiée dans Firestore. Aucun second crédit ne sera jamais effectué.'
                        : adminInitVerified === false
                          ? 'Transaction initiale admin_init introuvable pour ce compte.'
                          : 'Vérification du journal de dotation en cours...'}
                    </p>
                  </div>
                  <div className="text-right tabular-nums">
                    <p className="text-[11px] text-slate-500">Solde de pièces actuel</p>
                    <p className="text-2xl font-extrabold text-[#D99B26]">
                      {(profile?.coins ?? 0).toLocaleString('fr-FR')} pièces
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveSection('apprenants')}
                      className="mt-2 text-xs font-bold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                    >
                      Distribuer des pièces à un apprenant →
                    </button>
                  </div>
                </section>

                {/* Barème configurable */}
                <form
                  onSubmit={(e) => void handleSaveRewardConfig(e)}
                  className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4"
                >
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Barème des récompenses automatiques (en pièces)
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {(
                      [
                        { key: 'lessonCompleted', label: 'Leçon validée' },
                        { key: 'exerciseCompleted', label: 'Exercice réussi' },
                        { key: 'levelExamPassed', label: 'Examen de niveau réussi' },
                        { key: 'levelCompleted', label: 'Niveau complet (8/8 leçons)' },
                        { key: 'simulationCompleted', label: 'Simulation clinique validée' },
                        { key: 'finalExamPassed', label: 'Examen clinique final réussi' },
                        { key: 'level30BlueBadge', label: 'Bonus Niveau 30 (badge bleu)' },
                      ] as const
                    ).map((f) => (
                      <div key={f.key}>
                        <label className="block text-xs font-bold mb-1">{f.label}</label>
                        <input
                          type="number"
                          min={0}
                          max={100000}
                          value={rewardConfig[f.key]}
                          onChange={(e) =>
                            setRewardConfig((prev) => ({
                              ...prev,
                              [f.key]: Number(e.target.value) || 0,
                            }))
                          }
                          className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm tabular-nums"
                        />
                      </div>
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={savingRewards}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] disabled:opacity-50 cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    {savingRewards ? 'Enregistrement...' : 'Enregistrer le barème'}
                  </button>
                </form>

                {/* Dernières transactions réelles */}
                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                  <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                    Transactions récentes ({overviewStats?.recentTransactions.length ?? 0})
                  </h3>
                  {!overviewStats || overviewStats.recentTransactions.length === 0 ? (
                    <p className="text-xs text-slate-500">Aucune transaction enregistrée.</p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {overviewStats.recentTransactions.map((tx) => (
                        <div key={tx.id} className="py-2.5 flex flex-wrap justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-bold text-[#0B2559] dark:text-white truncate">
                              {tx.reason}
                            </p>
                            <p className="text-[11px] text-slate-500">
                              {tx.type} · {formatDate(tx.createdAt)}
                            </p>
                          </div>
                          <span
                            className={`font-extrabold tabular-nums shrink-0 ${
                              tx.amount >= 0 ? 'text-emerald-600' : 'text-red-500'
                            }`}
                          >
                            {tx.amount >= 0 ? '+' : ''}
                            {tx.amount.toLocaleString('fr-FR')} pièces
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* 13. Badges */}
            {activeSection === 'badges' && (
              <div className="space-y-6">
                <div className="rounded-2xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 p-4 text-xs text-[#0B2559] dark:text-sky-100">
                  <strong>Précision officielle :</strong> le badge bleu de vérification (affiché en bas à droite de la photo de profil) est une distinction de la plateforme et ne constitue en aucun cas une qualification ou un diplôme médical.
                </div>

                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Gestion du badge bleu ({learners.filter((l) => l.verified).length} actif(s))
                  </h2>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {learners.map((l) => (
                      <div key={l.uid} className="py-3 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <UserAvatar
                            src={null}
                            firstName={l.firstName}
                            lastName={l.lastName}
                            size="sm"
                            verified={l.verified}
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-[#0B2559] dark:text-white truncate">
                              {`${l.firstName} ${l.lastName}`.trim() || l.email}
                              {l.role === 'ADMINISTRATEUR' ? ' (Admin)' : ''}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate">{l.email}</p>
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={badgeBusyUid === l.uid}
                          onClick={() => void handleToggleBadge(l)}
                          className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50 ${
                            l.verified
                              ? 'bg-sky-100 text-sky-900 dark:bg-sky-950/60 dark:text-sky-200'
                              : 'bg-[#0B2559] text-white'
                          }`}
                        >
                          <BadgeCheck className="h-3.5 w-3.5" />
                          {l.verified ? 'Désactiver' : 'Activer'}
                        </button>
                      </div>
                    ))}
                  </div>
                </section>

                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Titulaires du badge d’honneur doré ({honorHolders.length})
                  </h2>
                  {honorHolders.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      Aucun apprenant n’a encore validé l’Examen clinique final (15/20 minimum).
                    </p>
                  ) : (
                    <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                      {honorHolders.map((h) => (
                        <div key={h.uid} className="py-2.5 flex items-center justify-between gap-2">
                          <span className="font-bold text-[#0B2559] dark:text-white">
                            {`${h.firstName} ${h.lastName}`.trim() || h.email}
                          </span>
                          <span className="text-[#D99B26] font-extrabold">Badge d’honneur</span>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </div>
            )}

            {/* 14. Attestations */}
            {activeSection === 'attestations' && (
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div>
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Attestations délivrées ({certificates.length})
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Chaque attestation injecte dynamiquement le nom complet de l’apprenant (« Décernée à : [Nom complet] »).
                  </p>
                </div>

                {certificates.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-500">
                    Aucune attestation officielle n’a encore été délivrée.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {certificates.map((cert) => (
                      <div
                        key={cert.id}
                        className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5 min-w-0">
                          <p className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                            Décernée à : {cert.learnerFullName}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                            {cert.scoreOutOf20}/20 · {cert.mention} · {cert.issuedAt} · Code :{' '}
                            <span className="font-mono">{cert.verificationCode}</span>
                          </p>
                        </div>
                        <button
                          type="button"
                          disabled={certBusyId === cert.id}
                          onClick={() => void handlePreviewCertificate(cert)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                        >
                          <Download className="h-3.5 w-3.5" />
                          {certBusyId === cert.id ? 'Génération...' : 'Télécharger PDF'}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* 15. Validation linguistique centralisée */}
            {activeSection === 'validation' && (
              <AdminValidationSection
                adminUid={user.uid}
                entries={validationEntries}
                onRefresh={loadAll}
                onFeedback={handleFeedback}
                mode="validation"
              />
            )}

            {/* 16. Statistiques réelles */}
            {activeSection === 'statistiques' && <AdminStatsSection />}

            {/* 17. Paramètres de la plateforme */}
            {activeSection === 'parametres' && (
              <AdminSettingsSection adminUid={user.uid} onFeedback={handleFeedback} />
            )}

            {/* 18. Journal des activités administratives */}
            {activeSection === 'journal' && (
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                      Journal des activités administratives ({filteredAuditLogs.length})
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Historique immuable enregistré dans Firestore (`adminAuditLogs`).
                    </p>
                  </div>
                  <select
                    value={auditFilter}
                    onChange={(e) => setAuditFilter(e.target.value)}
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
                  >
                    <option value="all">Toutes les actions ({auditLogs.length})</option>
                    {auditActions.map((act) => (
                      <option key={act} value={act}>
                        {act}
                      </option>
                    ))}
                  </select>
                </div>

                {filteredAuditLogs.length === 0 ? (
                  <p className="py-6 text-center text-xs text-slate-500">
                    Aucune entrée dans le journal pour ce filtre.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
                    {filteredAuditLogs.map((log, i) => (
                      <div key={log.id ?? i} className="py-3 space-y-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono font-bold text-[#F97316]">{log.action}</span>
                          <span className="text-slate-400 tabular-nums">
                            {formatDate(log.createdAt)}
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-200">{log.details}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
