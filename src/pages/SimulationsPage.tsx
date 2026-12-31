import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  Filter,
  History,
  MessageSquare,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
  UserCheck,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CLINICAL_SIMULATIONS } from '../data/simulations';
import { loadUserPedagogicalSnapshot } from '../services/courseService';
import {
  checkAndGrantLevel30BlueBadge,
  loadUserPhase3Snapshot,
  recordSimulationAttempt,
} from '../services/economyService';
import type {
  AppRoute,
  ClinicalSimulationCase,
  SimulationAttemptRecord,
  SimulationChoice,
  SimulationDifficulty,
  SimulationEvaluationBreakdown,
} from '../types/models';
import { DualAudioPlayer } from '../components/pedagogy/DualAudioPlayer';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface SimulationsPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

const DIFFICULTY_META: Record<
  SimulationDifficulty,
  { label: string; badgeClass: string }
> = {
  facile: {
    label: 'Facile',
    badgeClass: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  intermediaire: {
    label: 'Intermédiaire',
    badgeClass: 'bg-sky-100 text-[#0B2559] dark:bg-sky-950/60 dark:text-sky-300',
  },
  difficile: {
    label: 'Difficile',
    badgeClass: 'bg-orange-100 text-[#C2410C] dark:bg-orange-950/60 dark:text-orange-300',
  },
  expert: {
    label: 'Expert',
    badgeClass: 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-200',
  },
};

interface StepDecisionRecord {
  stepId: string;
  phaseLabel: string;
  patientHausa: string;
  patientFrench: string;
  patientPhonetic: string;
  comprehensionOk: boolean;
  choice: SimulationChoice;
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
    });
  }
  if (value instanceof Date) {
    return value.toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' });
  }
  return 'Récent';
}

export const SimulationsPage: React.FC<SimulationsPageProps> = ({ onNavigate }) => {
  const { user, refreshProfile } = useAuth();

  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<SimulationDifficulty | 'all'>('all');

  const [attempts, setAttempts] = useState<SimulationAttemptRecord[]>([]);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());
  const [loadingHistory, setLoadingHistory] = useState(false);

  // État du lecteur de simulation interactive
  const [activeCase, setActiveCase] = useState<ClinicalSimulationCase | null>(null);
  const [stepIndex, setStepIndex] = useState(0);
  const [comprehensionPicked, setComprehensionPicked] = useState<number | null>(null);
  const [pickedChoice, setPickedChoice] = useState<SimulationChoice | null>(null);
  const [decisions, setDecisions] = useState<StepDecisionRecord[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [finalResult, setFinalResult] = useState<{
    attempt: SimulationAttemptRecord;
    coinsEarned: number;
    blueBadgeUnlocked?: boolean;
  } | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!user) return;
    setLoadingHistory(true);
    loadUserPhase3Snapshot(user.uid)
      .then((snap) => {
        if (!active) return;
        setAttempts(snap.simulationAttempts);
        setCompletedIds(snap.completedUniqueSimulationIds);
      })
      .finally(() => {
        if (active) setLoadingHistory(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const filteredCases = useMemo(() => {
    return CLINICAL_SIMULATIONS.filter((c) => {
      if (levelFilter !== 'all' && c.levelNumber !== levelFilter) return false;
      if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [levelFilter, difficultyFilter]);

  const startCase = (simCase: ClinicalSimulationCase) => {
    setActiveCase(simCase);
    setStepIndex(0);
    setComprehensionPicked(null);
    setPickedChoice(null);
    setDecisions([]);
    setFinalResult(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNextStep = async () => {
    if (!activeCase || !pickedChoice || comprehensionPicked === null) return;
    const step = activeCase.steps[stepIndex];
    const compOk = comprehensionPicked === step.comprehensionCorrectIndex;

    const updatedDecisions: StepDecisionRecord[] = [
      ...decisions,
      {
        stepId: step.id,
        phaseLabel: step.phaseLabel,
        patientHausa: step.patientHausa,
        patientFrench: step.patientFrench,
        patientPhonetic: step.patientPhonetic,
        comprehensionOk: compOk,
        choice: pickedChoice,
      },
    ];
    setDecisions(updatedDecisions);

    const isLast = !pickedChoice.nextStepId || stepIndex >= activeCase.steps.length - 1;
    if (!isLast) {
      const nextIdx = activeCase.steps.findIndex((s) => s.id === pickedChoice.nextStepId);
      setStepIndex(nextIdx >= 0 ? nextIdx : stepIndex + 1);
      setComprehensionPicked(null);
      setPickedChoice(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    // Fin de consultation : calcul détaillé sur 20 (5 domaines /4)
    const n = Math.max(1, updatedDecisions.length);
    const compOkCount = updatedDecisions.filter((d) => d.comprehensionOk).length;
    const optimalCount = updatedDecisions.filter((d) => d.choice.quality === 'optimal').length;
    const totalPts = updatedDecisions.reduce((acc, d) => acc + d.choice.scorePoints, 0);
    const maxPts = n * 4;
    const choiceRatio = totalPts / Math.max(1, maxPts);
    const compRatio = compOkCount / n;

    const breakdown: SimulationEvaluationBreakdown = {
      comprehensionPatient: Math.round(compRatio * 4),
      qualiteQuestions: Math.round(choiceRatio * 4),
      pertinenceInterrogatoire: Math.round((optimalCount / n) * 4),
      comprehensionReponses: Math.round(((compRatio * 0.7 + choiceRatio * 0.3)) * 4),
      qualiteCommunication: Math.round(((choiceRatio * 0.8 + compRatio * 0.2)) * 4),
    };

    const scoreOutOf20 = Math.min(
      20,
      breakdown.comprehensionPatient +
        breakdown.qualiteQuestions +
        breakdown.pertinenceInterrogatoire +
        breakdown.comprehensionReponses +
        breakdown.qualiteCommunication,
    );

    const strengths: string[] = [];
    const improvements: string[] = [];
    if (compRatio >= 0.75) {
      strengths.push('Très bonne compréhension des messages exprimés en haoussa nigérien.');
    } else {
      improvements.push('Relisez les formulations clés du patient avant de sélectionner votre question.');
    }
    if (optimalCount >= Math.ceil(n * 0.6)) {
      strengths.push('Questions cliniques respectueuses, précises et bien hiérarchisées.');
    } else {
      improvements.push('Privilégiez des formulations empathiques incluant les salutations et la vérification de compréhension.');
    }
    if (updatedDecisions.some((d) => d.choice.quality === 'inadapte')) {
      improvements.push('Évitez les réponses sèches ou fermées qui réduisent l’alliance thérapeutique.');
    } else {
      strengths.push('Posture bienveillante maintenue tout au long de la consultation.');
    }

    if (!user) {
      setFinalResult({
        attempt: {
          userId: 'guest',
          caseId: activeCase.id,
          levelNumber: activeCase.levelNumber,
          difficulty: activeCase.difficulty,
          scoreOutOf20,
          passed: scoreOutOf20 >= 12,
          breakdown,
          strengths,
          improvements,
          coinsEarned: 0,
          submittedAt: new Date(),
        },
        coinsEarned: 0,
      });
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);
    try {
      const nextUnique = new Set(completedIds);
      if (scoreOutOf20 >= 12) nextUnique.add(activeCase.id);

      const saved = await recordSimulationAttempt({
        userId: user.uid,
        caseId: activeCase.id,
        levelNumber: activeCase.levelNumber,
        difficulty: activeCase.difficulty,
        scoreOutOf20,
        breakdown,
        strengths,
        improvements,
        totalUniqueCompletedSims: nextUnique.size,
      });

      let blueBadgeUnlocked = false;
      if (scoreOutOf20 >= 12) {
        setCompletedIds(nextUnique);
        const pedSnap = await loadUserPedagogicalSnapshot(user.uid);
        const badgeRes = await checkAndGrantLevel30BlueBadge({
          userId: user.uid,
          completedLessons: pedSnap.completedLessonsCount,
          passedLevelExams: pedSnap.passedLevelExamsCount,
          completedSimulations: nextUnique.size,
        });
        blueBadgeUnlocked = badgeRes.granted;
      }

      setAttempts((prev) => [saved.attempt, ...prev]);
      setFinalResult({
        attempt: saved.attempt,
        coinsEarned: saved.coinsEarned,
        blueBadgeUnlocked,
      });
      await refreshProfile();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMsg('Impossible d’enregistrer le résultat de la simulation. Vérifiez votre connexion.');
    } finally {
      setSubmitting(false);
    }
  };

  const tryAnotherComparableCase = () => {
    if (!activeCase) return;
    const alt = CLINICAL_SIMULATIONS.find(
      (c) =>
        c.id !== activeCase.id &&
        (c.difficulty === activeCase.difficulty || c.levelNumber === activeCase.levelNumber),
    );
    startCase(alt ?? CLINICAL_SIMULATIONS[0]);
  };

  const bestScoreByCase = useMemo(() => {
    const map: Record<string, number> = {};
    attempts.forEach((a) => {
      if (map[a.caseId] === undefined || a.scoreOutOf20 > map[a.caseId]) {
        map[a.caseId] = a.scoreOutOf20;
      }
    });
    return map;
  }, [attempts]);

  // Vue consultation active
  if (activeCase) {
    const currentStep = activeCase.steps[stepIndex];
    const progressPct = finalResult
      ? 100
      : Math.round(((stepIndex + (pickedChoice ? 1 : 0)) / Math.max(1, activeCase.steps.length)) * 100);

    return (
      <div className="min-h-[calc(100vh-4rem)] py-6 sm:py-10">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setActiveCase(null)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 px-3.5 py-2 text-xs font-bold text-[#0B2559] dark:text-sky-200 hover:bg-slate-50 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour aux simulations
            </button>

            <div className="flex items-center gap-3 min-w-[200px]">
              <div className="flex-1">
                <div className="flex justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums mb-1">
                  <span>Progression de la consultation</span>
                  <span>{progressPct}%</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${finalResult ? 'bg-emerald-500' : 'bg-[#F97316]'}`}
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Fiche Patient */}
          <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-4 bg-slate-100 dark:bg-slate-900">
                <img
                  src={activeCase.illustrationUrl}
                  alt={activeCase.illustrationAlt}
                  className="w-full h-52 md:h-full object-cover"
                />
              </div>
              <div className="md:col-span-8 p-5 sm:p-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                    Niveau {activeCase.levelNumber}
                  </span>
                  <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${DIFFICULTY_META[activeCase.difficulty].badgeClass}`}>
                    {DIFFICULTY_META[activeCase.difficulty].label}
                  </span>
                  {activeCase.mandatory && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0B2559]/10 text-[#0B2559] dark:bg-sky-900/40 dark:text-sky-200 text-[11px] font-bold">
                      Obligatoire
                    </span>
                  )}
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B2559] dark:text-white">
                  {activeCase.title}
                </h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  <p>
                    <strong className="text-[#0B2559] dark:text-white">Patient (fictif) :</strong>{' '}
                    {activeCase.patientName}, {activeCase.patientAge} ans · {activeCase.patientCity}
                  </p>
                  <p>
                    <strong className="text-[#0B2559] dark:text-white">Contexte :</strong>{' '}
                    {activeCase.context}
                  </p>
                </div>
                <p className="text-xs sm:text-sm rounded-xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200/80 dark:border-sky-900 px-3.5 py-2 text-[#0B2559] dark:text-sky-100">
                  <strong>Motif :</strong> {activeCase.chiefComplaint}
                </p>
                <ValidationBadge validation={activeCase.validation} compact />
              </div>
            </div>
          </section>

          {errorMsg && (
            <div className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm text-red-700 dark:text-red-300">
              {errorMsg}
            </div>
          )}

          {/* Résultat détaillé en fin de consultation */}
          {finalResult ? (
            <div className="space-y-6">
              <section
                className={`rounded-3xl border p-6 sm:p-8 space-y-6 ${
                  finalResult.attempt.passed
                    ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
                    : 'border-amber-300 bg-amber-50/90 dark:border-amber-800 dark:bg-amber-950/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 text-white ${
                        finalResult.attempt.passed ? 'bg-emerald-600' : 'bg-[#F97316]'
                      }`}
                    >
                      <Award className="h-7 w-7" />
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                        {finalResult.attempt.passed ? 'Simulation validée' : 'Consultation à consolider'} · {finalResult.attempt.scoreOutOf20}/20
                      </h2>
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {activeCase.clinicalSummary}
                      </p>
                      {finalResult.coinsEarned > 0 && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D99B26] pt-1 tabular-nums">
                          <Coins className="h-4 w-4" />+{finalResult.coinsEarned} pièces attribuées (récompense unique).
                        </p>
                      )}
                      {finalResult.blueBadgeUnlocked && (
                        <p className="text-xs font-bold text-[#0B2559] dark:text-sky-300">
                          Niveau 30 atteint : votre badge bleu de vérification a été activé !
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* 5 domaines notés /4 */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                  {[
                    { label: 'Compréhension patient', val: finalResult.attempt.breakdown.comprehensionPatient },
                    { label: 'Qualité questions', val: finalResult.attempt.breakdown.qualiteQuestions },
                    { label: 'Pertinence interrogatoire', val: finalResult.attempt.breakdown.pertinenceInterrogatoire },
                    { label: 'Compréhension réponses', val: finalResult.attempt.breakdown.comprehensionReponses },
                    { label: 'Communication', val: finalResult.attempt.breakdown.qualiteCommunication },
                  ].map((d) => (
                    <div
                      key={d.label}
                      className="rounded-xl bg-white/90 dark:bg-[#0F1E3A] border border-slate-200/80 dark:border-slate-700 p-3 text-center"
                    >
                      <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {d.label}
                      </p>
                      <p className="text-lg font-extrabold text-[#0B2559] dark:text-white tabular-nums mt-0.5">
                        {d.val}/4
                      </p>
                    </div>
                  ))}
                </div>

                {/* Points forts & Axes d'amélioration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white/90 dark:bg-[#0F1E3A] p-4 space-y-2 border border-emerald-200 dark:border-emerald-900">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                      Points forts
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {finalResult.attempt.strengths.length > 0 ? (
                        finalResult.attempt.strengths.map((s, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))
                      ) : (
                        <li>Poursuivez vos entraînements pour consolider vos points forts.</li>
                      )}
                    </ul>
                  </div>

                  <div className="rounded-2xl bg-white/90 dark:bg-[#0F1E3A] p-4 space-y-2 border border-amber-200 dark:border-amber-900">
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                      Erreurs & axes d’amélioration
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
                      {finalResult.attempt.improvements.length > 0 ? (
                        finalResult.attempt.improvements.map((s, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <ShieldAlert className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                            <span>{s}</span>
                          </li>
                        ))
                      ) : (
                        <li>Aucune erreur majeure détectée sur ce scénario !</li>
                      )}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={tryAnotherComparableCase}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] cursor-pointer"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Essayer un autre cas comparable
                  </button>
                  <button
                    type="button"
                    onClick={() => startCase(activeCase)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E3A] text-sm font-bold text-[#0B2559] dark:text-white cursor-pointer"
                  >
                    Refaire ce cas
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCase(null)}
                    className="px-4 py-2.5 rounded-xl text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                  >
                    Retour au catalogue
                  </button>
                </div>
              </section>

              {/* Correction détaillée + réécoute audio */}
              <section className="space-y-3">
                <h3 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                  Correction détaillée de votre consultation
                </h3>
                {decisions.map((dec, idx) => (
                  <article
                    key={`${dec.stepId}-${idx}`}
                    className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                        Étape {idx + 1} · {dec.phaseLabel}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          dec.choice.quality === 'optimal'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : dec.choice.quality === 'acceptable'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'bg-red-100 text-red-800 dark:bg-red-950/60 dark:text-red-300'
                        }`}
                      >
                        {dec.choice.quality === 'optimal'
                          ? 'Réponse optimale'
                          : dec.choice.quality === 'acceptable'
                            ? 'Acceptable'
                            : 'À améliorer'}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#0B2559] dark:text-white">
                      Patient : « {dec.patientHausa} »
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Traduction : {dec.patientFrench} · <em>{dec.patientPhonetic}</em>
                    </p>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                      Compréhension :{' '}
                      {dec.comprehensionOk ? (
                        <span className="text-emerald-600">Exacte</span>
                      ) : (
                        <span className="text-amber-600">À revoir</span>
                      )}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 border-l-2 border-[#F97316] pl-3">
                      <strong>Votre intervention :</strong> {dec.choice.hausaText} —{' '}
                      {dec.choice.feedback}
                    </p>
                    <DualAudioPlayer
                      audio={{ maleUrl: null, femaleUrl: null, allowDownload: false }}
                      compact
                    />
                  </article>
                ))}
              </section>
            </div>
          ) : (
            /* Étape active de dialogue */
            <div className="space-y-5">
              {/* Message patient */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                    <MessageSquare className="h-4 w-4" />
                    Étape {stepIndex + 1} / {activeCase.steps.length} · {currentStep.phaseLabel}
                  </span>
                </div>

                <div className="rounded-2xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900/60 p-5 space-y-2">
                  <p className="text-xs font-bold text-[#C2410C] dark:text-orange-300">
                    {activeCase.patientName} dit :
                  </p>
                  <p className="text-lg sm:text-xl font-extrabold text-[#0B2559] dark:text-white leading-snug">
                    « {currentStep.patientHausa} »
                  </p>
                  <p className="text-xs italic text-slate-600 dark:text-slate-300">
                    Phonétique : {currentStep.patientPhonetic}
                  </p>
                  {comprehensionPicked !== null && (
                    <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 pt-1">
                      Traduction : {currentStep.patientFrench}
                    </p>
                  )}
                </div>

                <DualAudioPlayer audio={currentStep.audio} label="Message audio du patient (haoussa nigérien)" />
              </section>

              {/* Étape A : Vérification de compréhension */}
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  1. {currentStep.comprehensionQuestion}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {currentStep.comprehensionOptions.map((opt, optIdx) => {
                    const selected = comprehensionPicked === optIdx;
                    const isRight = optIdx === currentStep.comprehensionCorrectIndex;
                    let cls = 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0B2559]/40';
                    if (comprehensionPicked !== null) {
                      if (isRight) {
                        cls = 'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                      } else if (selected && !isRight) {
                        cls = 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200';
                      }
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={comprehensionPicked !== null}
                        onClick={() => setComprehensionPicked(optIdx)}
                        className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Étape B : Réponse / question évolutive du soignant */}
              {comprehensionPicked !== null && (
                <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
                  <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    2. Quelle question ou conduite adoptez-vous maintenant ?
                  </h2>
                  <div className="space-y-3">
                    {currentStep.choices.map((ch) => {
                      const isPicked = pickedChoice?.id === ch.id;
                      let cls =
                        'border-slate-200 dark:border-slate-700 hover:border-[#F97316]/60 bg-white dark:bg-slate-900/40';
                      if (pickedChoice) {
                        if (isPicked) {
                          cls =
                            ch.quality === 'optimal'
                              ? 'border-emerald-400 bg-emerald-50/80 dark:border-emerald-700 dark:bg-emerald-950/40'
                              : ch.quality === 'acceptable'
                                ? 'border-amber-400 bg-amber-50/80 dark:border-amber-700 dark:bg-amber-950/40'
                                : 'border-red-400 bg-red-50/80 dark:border-red-800 dark:bg-red-950/40';
                        } else {
                          cls = 'border-slate-200 dark:border-slate-800 opacity-60';
                        }
                      }
                      return (
                        <button
                          key={ch.id}
                          type="button"
                          disabled={Boolean(pickedChoice)}
                          onClick={() => setPickedChoice(ch)}
                          className={`w-full text-left rounded-2xl border p-4 space-y-1.5 transition-all cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          <p className="text-sm font-bold text-[#0B2559] dark:text-white">
                            {ch.labelFr}
                          </p>
                          <p className="text-xs sm:text-sm font-extrabold text-[#F97316]">
                            « {ch.hausaText} »
                          </p>
                          <p className="text-xs italic text-slate-500 dark:text-slate-400">
                            {ch.phonetic}
                          </p>
                          {isPicked && (
                            <p className="text-xs font-medium text-slate-700 dark:text-slate-200 pt-1.5 flex items-start gap-1.5">
                              {ch.quality === 'optimal' ? (
                                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                              ) : (
                                <XCircle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
                              )}
                              <span>{ch.feedback}</span>
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {pickedChoice && (
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        disabled={submitting}
                        onClick={() => void handleNextStep()}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-60 cursor-pointer"
                      >
                        {submitting
                          ? 'Évaluation en cours...'
                          : stepIndex >= activeCase.steps.length - 1
                            ? 'Terminer la consultation'
                            : 'Étape suivante'}
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </section>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  // Catalogue des simulations + historique
  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              Pratique interactive · Haoussa nigérien
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              Simulations cliniques
            </h1>
            <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Dialogues évolutifs avec des patients virtuels du Niger. Validez au moins les{' '}
              <strong>6 simulations obligatoires</strong> pour débloquer l’Examen clinique final.
            </p>
          </div>
          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 px-5 py-3.5 text-center shrink-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">Simulations validées</p>
            <p className="text-2xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
              {completedIds.size} / 6
            </p>
          </div>
        </header>

        {/* Filtres par niveau et difficulté */}
        <section className="flex flex-wrap items-center gap-3 rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4">
          <div className="flex items-center gap-2 text-xs font-bold text-[#0B2559] dark:text-white mr-2">
            <Filter className="h-4 w-4 text-[#F97316]" />
            Filtrer :
          </div>

          <select
            aria-label="Filtrer par niveau"
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
          >
            <option value="all">Tous les niveaux</option>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                Niveau {n}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrer par difficulté"
            value={difficultyFilter}
            onChange={(e) => setDifficultyFilter(e.target.value as SimulationDifficulty | 'all')}
            className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
          >
            <option value="all">Toutes difficultés</option>
            <option value="facile">Facile</option>
            <option value="intermediaire">Intermédiaire</option>
            <option value="difficile">Difficile</option>
            <option value="expert">Expert</option>
          </select>

          {!user && (
            <button
              type="button"
              onClick={() => onNavigate('connexion')}
              className="ml-auto text-xs font-bold text-[#F97316] hover:underline cursor-pointer"
            >
              Connectez-vous pour sauvegarder vos scores
            </button>
          )}
        </section>

        {/* Grille des cas cliniques */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCases.map((sim) => {
            const done = completedIds.has(sim.id);
            const best = bestScoreByCase[sim.id];
            return (
              <article
                key={sim.id}
                className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
              >
                <div>
                  <div className="relative h-44 bg-slate-100 dark:bg-slate-900">
                    <img
                      src={sim.illustrationUrl}
                      alt={sim.illustrationAlt}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0B2559] text-white text-[11px] font-bold">
                        Niveau {sim.levelNumber}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${DIFFICULTY_META[sim.difficulty].badgeClass}`}>
                        {DIFFICULTY_META[sim.difficulty].label}
                      </span>
                    </div>
                    {done && (
                      <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-2.5 py-0.5 text-[11px] font-bold">
                        <UserCheck className="h-3.5 w-3.5" />
                        Validée
                      </span>
                    )}
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        {sim.patientName} ({sim.patientAge} ans) · {sim.patientCity}
                      </span>
                      {sim.mandatory && (
                        <span className="text-[11px] font-bold text-[#D99B26]">Obligatoire</span>
                      )}
                    </div>
                    <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white leading-snug">
                      {sim.title}
                    </h2>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                      {sim.chiefComplaint}
                    </p>
                    <ValidationBadge validation={sim.validation} compact />
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-slate-100 dark:border-slate-800/80">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                    {best !== undefined ? `Meilleur : ${best}/20` : `${sim.steps.length} étapes`}
                  </span>
                  <button
                    type="button"
                    onClick={() => startCase(sim)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
                  >
                    <Stethoscope className="h-3.5 w-3.5" />
                    {done ? 'Rejouer' : 'Consulter'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Historique réel des simulations */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <div className="flex items-center gap-2 text-[#0B2559] dark:text-white font-extrabold text-lg">
            <History className="h-5 w-5 text-[#F97316]" />
            Historique de mes simulations ({attempts.length})
          </div>

          {loadingHistory ? (
            <div className="h-20 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
          ) : attempts.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Aucune simulation enregistrée pour le moment. Lancez un premier cas clinique ci-dessus.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {attempts.slice(0, 12).map((att, idx) => {
                const refCase = CLINICAL_SIMULATIONS.find((c) => c.id === att.caseId);
                return (
                  <div
                    key={att.id ?? idx}
                    className="py-3 flex flex-wrap items-center justify-between gap-3 text-sm"
                  >
                    <div>
                      <p className="font-bold text-[#0B2559] dark:text-white">
                        {refCase?.title ?? att.caseId}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Niveau {att.levelNumber} · {DIFFICULTY_META[att.difficulty].label} ·{' '}
                        {formatDateFr(att.submittedAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 tabular-nums">
                      {att.coinsEarned > 0 && (
                        <span className="text-xs font-bold text-[#D99B26]">
                          +{att.coinsEarned} pièces
                        </span>
                      )}
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${
                          att.passed
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                        }`}
                      >
                        {att.scoreOutOf20}/20
                      </span>
                    </div>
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
