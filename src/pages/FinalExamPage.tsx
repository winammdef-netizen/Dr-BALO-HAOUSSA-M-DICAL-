import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Download,
  Lock,
  RotateCcw,
  ShieldCheck,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import {
  COMPETENCY_LABELS,
  selectNextFinalExamCase,
} from '../data/finalExam';
import { loadUserPedagogicalSnapshot } from '../services/courseService';
import {
  loadUserPhase3Snapshot,
  submitFinalExamAttempt,
  syncUserProgressCounters,
} from '../services/economyService';
import { downloadCertificatePdf } from '../services/pdfCertificateService';
import type {
  AppRoute,
  CertificateRecord,
  FinalExamAttemptRecord,
  FinalExamCase,
} from '../types/models';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface FinalExamPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const LOCKED_FINAL_EXAM_MESSAGE =
  "Pour débloquer l'examen clinique final, vous devez terminer les 48 leçons, réussir les six examens de niveau et achever les simulations obligatoires.";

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
    });
  }
  if (value instanceof Date) {
    return value.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  return 'Récent';
}

export const FinalExamPage: React.FC<FinalExamPageProps> = ({ onNavigate }) => {
  const { user, profile, refreshProfile } = useAuth();

  const [loading, setLoading] = useState(true);
  const [completedLessons, setCompletedLessons] = useState(0);
  const [passedLevelExams, setPassedLevelExams] = useState(0);
  const [completedSims, setCompletedSims] = useState(0);
  const [history, setHistory] = useState<FinalExamAttemptRecord[]>([]);
  const [certificates, setCertificates] = useState<CertificateRecord[]>([]);

  const [examStarted, setExamStarted] = useState(false);
  const [activeCase, setActiveCase] = useState<FinalExamCase>(() => selectNextFinalExamCase());
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<{
    attempt: FinalExamAttemptRecord;
    certificate: CertificateRecord | null;
    coinsAwarded: number;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Toast cadenas temporaire 5 secondes
  const [lockNoticeVisible, setLockNoticeVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const showLockNotice = () => {
    setLockNoticeVisible(true);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setLockNoticeVisible(false);
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    let active = true;
    if (!user) {
      setLoading(false);
      return;
    }
    setLoading(true);
    Promise.all([loadUserPedagogicalSnapshot(user.uid), loadUserPhase3Snapshot(user.uid)])
      .then(async ([p2, p3]) => {
        if (!active) return;
        setCompletedLessons(p2.completedLessonsCount);
        setPassedLevelExams(p2.passedLevelExamsCount);
        setCompletedSims(p3.completedUniqueSimulationIds.size);
        setHistory(p3.finalExamAttempts);
        setCertificates(p3.certificates);

        // Rotation automatique vers un nouveau cas clinique différent du dernier essai
        const lastCaseId = p3.finalExamAttempts[0]?.caseId;
        setActiveCase(selectNextFinalExamCase(lastCaseId));

        await syncUserProgressCounters(user.uid, {
          currentLevel: p2.currentLevel,
          progressPercent: p2.progressPercent,
          completedLessonsCount: p2.completedLessonsCount,
          passedLevelExamsCount: p2.passedLevelExamsCount,
          completedSimulationsCount: p3.completedUniqueSimulationIds.size,
        });
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const isUnlocked = completedLessons >= 48 && passedLevelExams >= 6 && completedSims >= 6;

  const handleStartExam = () => {
    if (!isUnlocked) {
      showLockNotice();
      return;
    }
    setExamStarted(true);
    setAnswers({});
    setResult(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetryNewCase = () => {
    const nextCase = selectNextFinalExamCase(activeCase.id);
    setActiveCase(nextCase);
    setAnswers({});
    setResult(null);
    setErrorMsg(null);
    setExamStarted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = async () => {
    if (!user || !profile) return;
    if (Object.keys(answers).length < activeCase.questions.length) return;

    let correctCount = 0;
    const weakSet = new Set<string>();
    activeCase.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      } else {
        weakSet.add(COMPETENCY_LABELS[q.competency]);
      }
    });

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const learnerFullName =
        `${profile.firstName} ${profile.lastName}`.trim() || profile.email || 'Apprenant DR BALO';
      const saved = await submitFinalExamAttempt({
        userId: user.uid,
        learnerFullName,
        caseId: activeCase.id,
        caseTitle: activeCase.title,
        correctCount,
        totalQuestions: activeCase.questions.length,
        weakCompetencies: Array.from(weakSet),
      });
      setResult(saved);
      setHistory((prev) => [saved.attempt, ...prev]);
      if (saved.certificate) {
        setCertificates((prev) => [saved.certificate!, ...prev.filter((c) => c.id !== saved.certificate!.id)]);
      }
      await refreshProfile();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMsg(
        "Impossible de valider l'examen clinique final. Vérifiez que les 48 leçons, 6 examens de niveau et 6 simulations obligatoires sont bien enregistrés côté serveur.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const existingCertificate = certificates[0] ?? null;

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
            Certification officielle · Seuil obligatoire 15/20
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
            Examen clinique final
          </h1>
          <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-2xl">
            Évaluation intégrale de haut niveau en haoussa nigérien. Chaque nouvelle tentative présente un cas clinique inédit.
          </p>
        </header>

        {/* Message cadenas temporaire (disparaît automatiquement après 5 secondes) */}
        {lockNoticeVisible && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/70 px-5 py-4 text-sm font-semibold text-amber-950 dark:text-amber-100 shadow-sm"
          >
            <Lock className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
            <p>{LOCKED_FINAL_EXAM_MESSAGE}</p>
          </div>
        )}

        {loading ? (
          <div className="h-48 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 animate-pulse" />
        ) : !examStarted ? (
          <div className="space-y-6">
            {/* Attestation déjà acquise */}
            {existingCertificate && (
              <section className="rounded-3xl border border-amber-300 bg-amber-50/90 dark:border-amber-800 dark:bg-amber-950/40 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 rounded-2xl bg-[#D99B26] text-white flex items-center justify-center shrink-0">
                    <Trophy className="h-6 w-6" />
                  </div>
                  <div className="space-y-0.5">
                    <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                      Examen validé · Attestation disponible
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      Décernée à <strong>{existingCertificate.learnerFullName}</strong> · Score :{' '}
                      {existingCertificate.scoreOutOf20}/20 ({existingCertificate.mention}) · Code :{' '}
                      {existingCertificate.verificationCode}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => void downloadCertificatePdf(existingCertificate)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-xs sm:text-sm font-bold hover:bg-[#103275] shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  Télécharger mon attestation (PDF)
                </button>
              </section>
            )}

            {/* Prérequis d'accès */}
            <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div
                    className={`h-12 w-12 rounded-2xl flex items-center justify-center text-white ${
                      isUnlocked ? 'bg-emerald-600' : 'bg-[#0B2559]'
                    }`}
                  >
                    {isUnlocked ? <ShieldCheck className="h-6 w-6" /> : <Lock className="h-6 w-6" />}
                  </div>
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                      {isUnlocked ? 'Examen clinique final débloqué' : 'Examen clinique final verrouillé'}
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Contrôle de sécurité vérifié côté serveur avant toute soumission.
                    </p>
                  </div>
                </div>

                {!user ? (
                  <button
                    type="button"
                    onClick={() => onNavigate('connexion')}
                    className="px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold cursor-pointer"
                  >
                    Se connecter
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleStartExam}
                    className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                      isUnlocked
                        ? 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                        : 'bg-[#0B2559] text-white hover:bg-[#103275]'
                    }`}
                  >
                    {isUnlocked ? (
                      <>
                        Commencer l’examen
                        <ArrowRight className="h-4 w-4" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-4 w-4" />
                        Ouvrir l’examen final
                      </>
                    )}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    label: '48 leçons terminées',
                    current: completedLessons,
                    target: 48,
                    route: 'mes-cours' as AppRoute,
                  },
                  {
                    label: '6 examens de niveau réussis',
                    current: passedLevelExams,
                    target: 6,
                    route: 'historique-evaluations' as AppRoute,
                  },
                  {
                    label: '6 simulations obligatoires',
                    current: completedSims,
                    target: 6,
                    route: 'simulations' as AppRoute,
                  },
                ].map((req) => {
                  const ok = req.current >= req.target;
                  return (
                    <button
                      key={req.label}
                      type="button"
                      onClick={() => onNavigate(req.route)}
                      className={`text-left rounded-2xl border p-4 space-y-2 transition-colors cursor-pointer ${
                        ok
                          ? 'border-emerald-300 bg-emerald-50/70 dark:border-emerald-800 dark:bg-emerald-950/30'
                          : 'border-slate-200 dark:border-slate-700 hover:border-[#F97316]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#0B2559] dark:text-white">
                          {req.label}
                        </span>
                        {ok ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        ) : (
                          <Lock className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                      <p className="text-2xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                        {req.current} / {req.target}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/60 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-300">
                <span>
                  Récompense en cas de réussite (<strong>≥ 15/20</strong>) :{' '}
                  <strong className="text-[#D99B26]">1 000 pièces (une fois)</strong> + Badge d’honneur doré + Attestation PDF officielle avec QR code.
                </span>
              </div>
            </section>

            {/* Historique des tentatives */}
            {history.length > 0 && (
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <h3 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  Historique de mes tentatives ({history.length})
                </h3>
                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {history.map((att, i) => (
                    <div key={att.id ?? i} className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm">
                      <div>
                        <p className="font-bold text-[#0B2559] dark:text-white">{att.caseTitle}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          {formatDateFr(att.submittedAt)}
                          {att.certificateCode ? ` · Code : ${att.certificateCode}` : ''}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                          att.passed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                        }`}
                      >
                        {att.passed ? 'VALIDÉ' : 'NON VALIDÉ'} · {att.scoreOutOf20}/20
                      </span>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          /* Session d'examen clinique final */
          <div className="space-y-6">
            {result && (
              <section
                className={`rounded-3xl border p-6 sm:p-8 space-y-5 ${
                  result.attempt.passed
                    ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
                    : 'border-amber-300 bg-amber-50/90 dark:border-amber-800 dark:bg-amber-950/40'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 text-white ${
                      result.attempt.passed ? 'bg-emerald-600' : 'bg-[#F97316]'
                    }`}
                  >
                    {result.attempt.passed ? <Trophy className="h-7 w-7" /> : <RotateCcw className="h-7 w-7" />}
                  </div>
                  <div className="space-y-1">
                    <h2 className="text-2xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                      {result.attempt.passed ? 'VALIDÉ' : 'NON VALIDÉ'} · {result.attempt.scoreOutOf20}/20
                    </h2>
                    <p className="text-sm text-slate-700 dark:text-slate-200">
                      {result.attempt.passed
                        ? 'Félicitations ! Vous avez réussi l’Examen clinique final de DR BALO HAOUSSA MÉDICAL. Votre badge d’honneur doré et votre attestation officielle PDF sont disponibles.'
                        : 'Seuil obligatoire non atteint (15/20). Un nouveau cas clinique inédit vous sera attribué lors de votre prochaine tentative.'}
                    </p>
                    {result.coinsAwarded > 0 && (
                      <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D99B26] pt-1 tabular-nums">
                        <Coins className="h-4 w-4" />+{result.coinsAwarded} pièces créditées (récompense unique) !
                      </p>
                    )}
                  </div>
                </div>

                {result.attempt.weakCompetencies.length > 0 && (
                  <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                    Compétences à renforcer :{' '}
                    <strong>{result.attempt.weakCompetencies.join(', ')}</strong>
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                  {result.certificate && (
                    <button
                      type="button"
                      onClick={() => void downloadCertificatePdf(result.certificate!)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] cursor-pointer"
                    >
                      <Award className="h-4 w-4 text-[#FBBF24]" />
                      Télécharger mon attestation (PDF)
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleRetryNewCase}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Tenter un nouveau cas clinique
                  </button>
                  <button
                    type="button"
                    onClick={() => setExamStarted(false)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E3A] text-sm font-semibold text-[#0B2559] dark:text-white cursor-pointer"
                  >
                    Retour
                  </button>
                </div>
              </section>
            )}

            {/* Fiche du cas clinique final */}
            <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-4 bg-slate-100 dark:bg-slate-900">
                  <img
                    src={activeCase.illustrationUrl}
                    alt={activeCase.title}
                    className="w-full h-48 md:h-full object-cover"
                  />
                </div>
                <div className="md:col-span-8 p-6 space-y-2.5">
                  <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                    {activeCase.title}
                  </h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    <strong>Patient :</strong> {activeCase.patientName}, {activeCase.patientAge} ans ·{' '}
                    {activeCase.patientCity} — {activeCase.context}
                  </p>
                  <p className="text-xs sm:text-sm text-[#0B2559] dark:text-sky-100 font-medium">
                    <strong>Motif :</strong> {activeCase.chiefComplaint}
                  </p>
                  <p className="inline-flex items-start gap-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 px-3 py-2 text-xs text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-[#F97316]" />
                    <span>{activeCase.twistNote}</span>
                  </p>
                  <ValidationBadge validation={activeCase.validation} compact />
                </div>
              </div>
            </section>

            {/* Questions */}
            <div className="space-y-4">
              {activeCase.questions.map((q, idx) => {
                const chosen = answers[q.id];
                return (
                  <article
                    key={q.id}
                    className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                  >
                    <div className="space-y-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                        Question {idx + 1} · {COMPETENCY_LABELS[q.competency]}
                      </span>
                      <h3 className="text-sm sm:text-base font-bold text-[#0B2559] dark:text-white">
                        {q.prompt}
                      </h3>
                      <div className="rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/70 dark:border-sky-900 p-3 mt-1.5">
                        <p className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                          « {q.patientCueHausa} »
                        </p>
                        <p className="text-xs italic text-slate-500 dark:text-slate-400">
                          {q.patientCuePhonetic}
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, optIdx) => {
                        const selected = chosen === optIdx;
                        const isRight = optIdx === q.correctIndex;
                        let cls =
                          'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';
                        if (result) {
                          if (isRight) {
                            cls =
                              'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                          } else if (selected && !isRight) {
                            cls =
                              'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200';
                          }
                        } else if (selected) {
                          cls = 'border-[#F97316] bg-[#F97316]/10 text-[#0B2559] dark:text-white';
                        }
                        return (
                          <button
                            key={optIdx}
                            type="button"
                            disabled={Boolean(result)}
                            onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))}
                            className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${cls}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {result && (
                      <p className="text-xs text-slate-600 dark:text-slate-300 flex items-start gap-1.5 pt-1">
                        {chosen === q.correctIndex ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        ) : (
                          <XCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                        )}
                        <span>{q.explanation}</span>
                      </p>
                    )}
                  </article>
                );
              })}
            </div>

            {errorMsg && (
              <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-300">
                {errorMsg}
              </div>
            )}

            {!result && (
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {Object.keys(answers).length} / {activeCase.questions.length} question(s) répondue(s)
                </span>
                <button
                  type="button"
                  disabled={Object.keys(answers).length < activeCase.questions.length || submitting}
                  onClick={() => void handleSubmit()}
                  className="px-7 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-40 cursor-pointer"
                >
                  {submitting ? 'Correction en cours...' : 'Soumettre l’examen final'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
