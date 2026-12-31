import React, { useEffect, useState } from 'react';
import {
  ArrowDownLeft,
  ArrowUpRight,
  Award,
  BadgeCheck,
  Bell,
  Check,
  Coins,
  Download,
  FileBadge2,
  PlaySquare,
  ShieldCheck,
  Sparkles,
  Trophy,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEFAULT_VIDEO_CATALOG } from '../data/videos';
import { loadUserPedagogicalSnapshot } from '../services/courseService';
import {
  computeAssiduityLevel,
  computeEmptyPhase3Snapshot,
  loadUserPhase3Snapshot,
  markNotificationRead,
  type UserPhase3Snapshot,
} from '../services/economyService';
import { downloadCertificatePdf } from '../services/pdfCertificateService';
import type { AppRoute } from '../types/models';

interface RewardsPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

function formatDateFr(value: unknown): string {
  if (!value) return 'À l’instant';
  if (
    typeof value === 'object' &&
    value !== null &&
    'toDate' in value &&
    typeof (value as { toDate: () => Date }).toDate === 'function'
  ) {
    return (value as { toDate: () => Date }).toDate().toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (value instanceof Date) {
    return value.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  return 'Récent';
}

export const RewardsPage: React.FC<RewardsPageProps> = ({ onNavigate }) => {
  const { user, profile, refreshProfile } = useAuth();
  const [snap, setSnap] = useState<UserPhase3Snapshot>(computeEmptyPhase3Snapshot);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [passedExams, setPassedExams] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all([loadUserPhase3Snapshot(user.uid), loadUserPedagogicalSnapshot(user.uid), refreshProfile()])
      .then(([p3, p2]) => {
        if (!active) return;
        setSnap(p3);
        setCompletedLessons(p2.completedLessonsCount);
        setPassedExams(p2.passedLevelExamsCount);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  if (!profile || !user) return null;

  const assiduity = computeAssiduityLevel({
    completedLessons,
    passedLevelExams: passedExams,
    completedSimulations: snap.completedUniqueSimulationIds.size,
    finalExamPassed: snap.finalExamAttempts.some((a) => a.passed),
  });
  const level30Pct = Math.min(100, Math.round((assiduity.level / 30) * 100));

  const handleMarkRead = async (notifId?: string) => {
    if (!notifId) return;
    try {
      await markNotificationRead(notifId);
      setSnap((prev) => ({
        ...prev,
        notifications: prev.notifications.map((n) => (n.id === notifId ? { ...n, read: true } : n)),
      }));
    } catch {
      // silent
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
              Portefeuille & Distinctions
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              Mes récompenses
            </h1>
            <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Suivez votre solde réel de pièces, vos badges, vos achats vidéo et vos attestations PDF.
            </p>
          </div>
          <div className="rounded-3xl bg-[#0B2559] text-white px-6 py-4 flex items-center gap-3.5 shrink-0 shadow-sm">
            <div className="h-11 w-11 rounded-2xl bg-[#D99B26]/25 text-[#FBBF24] flex items-center justify-center">
              <Coins className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs text-sky-200">Solde disponible</p>
              <p className="text-2xl font-extrabold tabular-nums">
                {(profile.coins ?? 0).toLocaleString('fr-FR')} pièces
              </p>
            </div>
          </div>
        </header>

        {/* Badges distincts + Niveau d'assiduité vers 30 */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Badge bleu de vérification */}
          <article className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-2xl bg-sky-100 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  profile.verified
                    ? 'bg-sky-100 text-sky-800 dark:bg-sky-950/70 dark:text-sky-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {profile.verified ? 'Actif' : 'Non activé'}
              </span>
            </div>
            <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
              Badge bleu de vérification
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Débloqué automatiquement au niveau 30 d’assiduité (+{snap.rewardConfig.level30BlueBadge} pièces une fois) ou attribué par l’administration. Distinction de la plateforme — ne constitue pas une qualification médicale.
            </p>
          </article>

          {/* Badge d'honneur doré */}
          <article className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center justify-between">
              <div className="h-11 w-11 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-[#D99B26] flex items-center justify-center">
                <Trophy className="h-6 w-6" />
              </div>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  profile.honorBadgeAwarded
                    ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/70 dark:text-amber-300'
                    : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {profile.honorBadgeAwarded ? 'Obtenu' : 'Verrouillé'}
              </span>
            </div>
            <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
              Badge d’honneur (doré)
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              Distinct du badge bleu : décerné uniquement après réussite à l’Examen clinique final (seuil obligatoire : 15/20).
            </p>
          </article>

          {/* Progression vers le niveau 30 */}
          <article className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-base">
              <Sparkles className="h-5 w-5 text-[#F97316]" />
              Niveau d’assiduité {assiduity.level} / 30
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {assiduity.totalXp.toLocaleString('fr-FR')} XP cumulés (leçons, examens et simulations validés).
            </p>
            <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-sky-500 transition-all"
                style={{ width: `${level30Pct}%` }}
              />
            </div>
            <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              {assiduity.level >= 30
                ? 'Seuil Niveau 30 atteint !'
                : `${level30Pct}% vers le badge bleu automatique`}
            </p>
          </article>
        </section>

        {/* Barème des récompenses automatiques */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
            <Award className="h-5 w-5 text-[#D99B26]" />
            Récompenses disponibles (attribution unique par action)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {[
              { label: 'Leçon validée', val: snap.rewardConfig.lessonCompleted },
              { label: 'Exercice réussi', val: snap.rewardConfig.exerciseCompleted },
              { label: 'Examen niveau', val: snap.rewardConfig.levelExamPassed },
              { label: 'Niveau complet', val: snap.rewardConfig.levelCompleted },
              { label: 'Simulation', val: snap.rewardConfig.simulationCompleted },
              { label: 'Examen final', val: snap.rewardConfig.finalExamPassed },
              { label: 'Badge bleu N30', val: snap.rewardConfig.level30BlueBadge },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700 p-3 text-center"
              >
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  {item.label}
                </p>
                <p className="text-base font-extrabold text-[#D99B26] tabular-nums mt-1">
                  +{item.val}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Attestations & Vidéos acquises */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
              <FileBadge2 className="h-5 w-5 text-[#F97316]" />
              Mes attestations ({snap.certificates.length})
            </div>
            {snap.certificates.length === 0 ? (
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <p>Aucune attestation PDF délivrée pour le moment.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('examen-final')}
                  className="text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                >
                  Consulter les conditions de l’examen clinique final →
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {snap.certificates.map((cert) => (
                  <div
                    key={cert.id}
                    className="rounded-2xl border border-amber-200 dark:border-amber-900 bg-amber-50/70 dark:bg-amber-950/30 p-4 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                        {cert.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                        {cert.learnerFullName} · {cert.scoreOutOf20}/20 ({cert.mention}) · {cert.verificationCode}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void downloadCertificatePdf(cert)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </button>
                  </div>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
              <PlaySquare className="h-5 w-5 text-[#F97316]" />
              Vidéos débloquées ({snap.videoPurchases.length})
            </div>
            {snap.videoPurchases.length === 0 ? (
              <div className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
                <p>Vous n’avez pas encore débloqué de vidéo.</p>
                <button
                  type="button"
                  onClick={() => onNavigate('bibliotheque')}
                  className="text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
                >
                  Explorer la vidéothèque →
                </button>
              </div>
            ) : (
              <div className="space-y-2.5">
                {snap.videoPurchases.map((p) => {
                  const base = DEFAULT_VIDEO_CATALOG.find((v) => v.id === p.videoId);
                  return (
                    <div
                      key={p.id ?? p.videoId}
                      className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3 text-sm"
                    >
                      <div>
                        <p className="font-bold text-[#0B2559] dark:text-white">
                          {p.videoTitle || base?.title || p.videoId}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {p.price} pièces · {formatDateFr(p.purchasedAt)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onNavigate('bibliotheque')}
                        className="text-xs font-bold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                      >
                        Ouvrir
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Notifications */}
        {snap.notifications.length > 0 && (
          <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
              <Bell className="h-5 w-5 text-[#F97316]" />
              Notifications récentes
            </div>
            <div className="space-y-2">
              {snap.notifications.slice(0, 8).map((n) => (
                <div
                  key={n.id}
                  className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 ${
                    n.read
                      ? 'border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30'
                      : 'border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30'
                  }`}
                >
                  <div>
                    <p className="text-sm font-bold text-[#0B2559] dark:text-white">{n.title}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{n.message}</p>
                  </div>
                  {!n.read && n.id && (
                    <button
                      type="button"
                      onClick={() => void handleMarkRead(n.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B2559] dark:text-sky-300 shrink-0 cursor-pointer"
                    >
                      <Check className="h-3.5 w-3.5" />
                      Lu
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Historique complet des transactions */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
              <ShieldCheck className="h-5 w-5 text-[#F97316]" />
              Historique sécurisé des transactions ({snap.transactions.length})
            </div>
          </div>

          {loading ? (
            <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ) : snap.transactions.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Aucune transaction enregistrée pour le moment.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {snap.transactions.map((tx, idx) => {
                const isCredit = tx.amount >= 0;
                return (
                  <div
                    key={tx.id ?? idx}
                    className="py-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isCredit
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-orange-100 text-[#C2410C] dark:bg-orange-950/60 dark:text-orange-300'
                        }`}
                      >
                        {isCredit ? (
                          <ArrowDownLeft className="h-4 w-4" />
                        ) : (
                          <ArrowUpRight className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#0B2559] dark:text-white">
                          {tx.reason}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                          {formatDateFr(tx.createdAt)} · Solde après :{' '}
                          {tx.balanceAfter.toLocaleString('fr-FR')} pièces
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-sm font-extrabold tabular-nums ${
                        isCredit ? 'text-emerald-600 dark:text-emerald-400' : 'text-[#C2410C] dark:text-orange-400'
                      }`}
                    >
                      {isCredit ? '+' : ''}
                      {tx.amount.toLocaleString('fr-FR')} pièces
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
