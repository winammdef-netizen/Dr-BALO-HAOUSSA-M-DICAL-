import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  Coins,
  Lock,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DOMAIN_LABELS, getExamByLevel } from '../data/exams';
import { getLessonsByLevel } from '../data/lessons';
import {
  getEffectiveCoinReward,
  getEffectivePassingScore,
  loadUserPedagogicalSnapshot,
  submitLevelExamAttempt,
} from '../services/courseService';
import {
  checkAndGrantLevel30BlueBadge,
  claimAutoReward,
  loadUserPhase3Snapshot,
  syncUserProgressCounters,
} from '../services/economyService';
import type { AppRoute, ExamAttemptRecord, QuizQuestion } from '../types/models';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface LevelExamPageProps {
  levelNumber: number;
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const LevelExamPage: React.FC<LevelExamPageProps> = ({ levelNumber, onNavigate }) => {
  const { user, refreshProfile } = useAuth();
  const exam = getExamByLevel(levelNumber);
  const levelLessons = getLessonsByLevel(levelNumber);

  const [loading, setLoading] = useState(true);
  const [eligible, setEligible] = useState(false);
  const [passingScore, setPassingScore] = useState(exam?.defaultPassingScore ?? 14);
  const [coinReward, setCoinReward] = useState(exam?.defaultCoinReward ?? 100);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ExamAttemptRecord | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    setAnswers({});
    setResult(null);
    setErrorMsg(null);
    if (!user || !exam) {
      setLoading(false);
      return;
    }

    setLoading(true);
    loadUserPedagogicalSnapshot(user.uid)
      .then((snap) => {
        if (!active) return;
        const levelUnlocked = snap.unlockedLevels.has(levelNumber);
        const allDone = levelLessons.every((l) => snap.lessonProgressMap[l.id]?.completed);
        setEligible(levelUnlocked && allDone);
        setPassingScore(getEffectivePassingScore(levelNumber, snap.examConfigs));
        setCoinReward(getEffectiveCoinReward(levelNumber, snap.examConfigs));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, levelNumber, exam, levelLessons]);

  if (!exam) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-[#0B2559] dark:text-white">
          Examen introuvable
        </h1>
        <button
          type="button"
          onClick={() => onNavigate('mes-cours')}
          className="px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold cursor-pointer"
        >
          Retour à Mes cours
        </button>
      </div>
    );
  }

  const handleSubmitExam = async () => {
    if (!user || Object.keys(answers).length < exam.questions.length) return;
    setSubmitting(true);
    setErrorMsg(null);

    let correctCount = 0;
    const missedDomains = new Set<string>();
    exam.questions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        correctCount += 1;
      } else {
        missedDomains.add(DOMAIN_LABELS[q.domain]);
      }
    });

    try {
      const savedAttempt = await submitLevelExamAttempt({
        userId: user.uid,
        levelNumber,
        correctCount,
        totalQuestions: exam.questions.length,
        passingThreshold: passingScore,
        weakDomains: Array.from(missedDomains),
      });
      setResult(savedAttempt);
      if (savedAttempt.passed) {
        const reward = await claimAutoReward({
          userId: user.uid,
          rewardType: 'level_exam',
          rewardKey: `level_exam_${levelNumber}`,
          reason: `Examen du Niveau ${levelNumber} réussi (${savedAttempt.scoreOutOf20}/20)`,
        });
        if (reward.amount > 0) setCoinReward(reward.amount);
        const [p2, p3] = await Promise.all([
          loadUserPedagogicalSnapshot(user.uid),
          loadUserPhase3Snapshot(user.uid),
        ]);
        await syncUserProgressCounters(user.uid, {
          currentLevel: p2.currentLevel,
          progressPercent: p2.progressPercent,
          completedLessonsCount: p2.completedLessonsCount,
          passedLevelExamsCount: p2.passedLevelExamsCount,
          completedSimulationsCount: p3.completedUniqueSimulationIds.size,
        });
        await checkAndGrantLevel30BlueBadge({
          userId: user.uid,
          completedLessons: p2.completedLessonsCount,
          passedLevelExams: p2.passedLevelExamsCount,
          completedSimulations: p3.completedUniqueSimulationIds.size,
        });
        await refreshProfile();
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setErrorMsg(
        'Impossible d’enregistrer votre tentative d’examen. Vérifiez votre connexion puis réessayez.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const domainBreakdown = exam.questions.reduce<
    Record<QuizQuestion['domain'], { correct: number; total: number }>
  >(
    (acc, q) => {
      acc[q.domain].total += 1;
      if (answers[q.id] === q.correctIndex) acc[q.domain].correct += 1;
      return acc;
    },
    {
      vocabulaire: { correct: 0, total: 0 },
      traduction: { correct: 0, total: 0 },
      comprehension_orale: { correct: 0, total: 0 },
      dialogue: { correct: 0, total: 0 },
      situation_pratique: { correct: 0, total: 0 },
    },
  );

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-6">
        <button
          type="button"
          onClick={() => onNavigate('niveau', String(levelNumber))}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour au Niveau {levelNumber}
        </button>

        <header className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 sm:p-7 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#F97316]">
              <ClipboardCheck className="h-4 w-4" />
              Examen officiel · Notation sur 20
            </span>
            <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
              Seuil requis : {passingScore}/20 · Récompense : {coinReward} pièces
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white">
            {exam.title}
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">{exam.description}</p>
        </header>

        {loading ? (
          <div className="h-48 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 animate-pulse" />
        ) : !eligible ? (
          <div className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-8 text-center space-y-4">
            <div className="h-14 w-14 rounded-2xl bg-[#0B2559] text-white flex items-center justify-center mx-auto">
              <Lock className="h-7 w-7" />
            </div>
            <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
              Examen verrouillé
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Pour débloquer l’examen du Niveau {levelNumber}, vous devez d’abord avoir accès au
              niveau et valider l’ensemble des 8 leçons correspondantes.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('niveau', String(levelNumber))}
              className="px-6 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] cursor-pointer"
            >
              Revenir aux 8 leçons
            </button>
          </div>
        ) : (
          <>
            {/* Écran de résultat */}
            {result && (
              <section
                className={`rounded-3xl border p-6 sm:p-8 space-y-5 ${
                  result.passed
                    ? 'border-emerald-300 bg-emerald-50/90 dark:border-emerald-800 dark:bg-emerald-950/40'
                    : 'border-amber-300 bg-amber-50/90 dark:border-amber-800 dark:bg-amber-950/40'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div
                      className={`h-14 w-14 rounded-2xl flex items-center justify-center shrink-0 text-white ${
                        result.passed ? 'bg-emerald-600' : 'bg-[#F97316]'
                      }`}
                    >
                      {result.passed ? (
                        <Award className="h-7 w-7" />
                      ) : (
                        <RotateCcw className="h-7 w-7" />
                      )}
                    </div>
                    <div className="space-y-1">
                      <h2 className="text-2xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                        {result.passed ? 'Félicitations !' : 'À reprendre'} · {result.scoreOutOf20}/20
                      </h2>
                      <p className="text-sm text-slate-700 dark:text-slate-200">
                        {result.passed
                          ? levelNumber < 6
                            ? `Vous avez validé le Niveau ${levelNumber} (${result.correctCount}/${result.totalQuestions}). Le Niveau ${levelNumber + 1} est désormais débloqué.`
                            : `Vous avez validé le 6ᵉ et dernier niveau du programme pédagogique (Phase 2) !`
                          : `Score obtenu : ${result.scoreOutOf20}/20 (seuil requis : ${result.passingThreshold}/20). Revoyez les axes signalés ci-dessous puis réessayez.`}
                      </p>
                      {result.passed && (
                        <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D99B26] pt-1 tabular-nums">
                          <Coins className="h-4 w-4" />
                          Récompense acquise : {coinReward} pièces
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Répartition par domaine */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {(Object.keys(domainBreakdown) as QuizQuestion['domain'][]).map((dom) => {
                    const stats = domainBreakdown[dom];
                    if (stats.total === 0) return null;
                    return (
                      <div
                        key={dom}
                        className="rounded-xl bg-white/90 dark:bg-[#0F1E3A] border border-slate-200/80 dark:border-slate-700 p-3 text-center"
                      >
                        <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {DOMAIN_LABELS[dom]}
                        </p>
                        <p className="text-sm font-extrabold text-[#0B2559] dark:text-white tabular-nums mt-0.5">
                          {stats.correct} / {stats.total}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {result.weakDomains.length > 0 && (
                  <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-medium">
                    Domaines à renforcer : <strong>{result.weakDomains.join(', ')}</strong>.
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  {result.passed && levelNumber < 6 ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('niveau', String(levelNumber + 1))}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] cursor-pointer"
                    >
                      Accéder au Niveau {levelNumber + 1}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => onNavigate('historique-evaluations')}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E3A] text-sm font-semibold text-[#0B2559] dark:text-white cursor-pointer"
                  >
                    Voir mon historique
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setResult(null);
                    }}
                    className="px-4 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] cursor-pointer"
                  >
                    Repasser l’examen
                  </button>
                </div>
              </section>
            )}

            {/* Questions d'examen */}
            <div className="space-y-4">
              {exam.questions.map((q, idx) => {
                const chosen = answers[q.id];
                return (
                  <article
                    key={q.id}
                    className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="space-y-1">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#F97316]">
                          Question {idx + 1} · {DOMAIN_LABELS[q.domain]}
                        </span>
                        <h3 className="text-sm sm:text-base font-bold text-[#0B2559] dark:text-white">
                          {q.prompt}
                        </h3>
                      </div>
                      <ValidationBadge validation={q.validation} compact />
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
                          cls =
                            'border-[#F97316] bg-[#F97316]/10 text-[#0B2559] dark:text-white';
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
              <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                  {Object.keys(answers).length} / {exam.questions.length} question(s) répondue(s)
                </span>
                <button
                  type="button"
                  disabled={Object.keys(answers).length < exam.questions.length || submitting}
                  onClick={() => void handleSubmitExam()}
                  className="px-7 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-40 transition-colors cursor-pointer"
                >
                  {submitting ? 'Correction en cours...' : 'Soumettre mon examen'}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};
