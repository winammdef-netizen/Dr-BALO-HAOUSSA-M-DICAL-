import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Lock,
  PlayCircle,
  Save,
  ShieldCheck,
} from 'lucide-react';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import { getLessonsByLevel, isLessonUnlockedInLevel } from '../data/lessons';
import {
  adminSaveExamConfig,
  computeEmptySnapshot,
  getEffectiveCoinReward,
  getEffectivePassingScore,
  loadUserPedagogicalSnapshot,
  type UserPedagogicalSnapshot,
} from '../services/courseService';
import type { AppRoute } from '../types/models';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface LevelDetailPageProps {
  levelNumber: number;
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const LevelDetailPage: React.FC<LevelDetailPageProps> = ({ levelNumber, onNavigate }) => {
  const { user, isAdmin } = useAuth();
  const level = CURRICULUM_LEVELS.find((l) => l.number === levelNumber) ?? CURRICULUM_LEVELS[0];
  const lessons = getLessonsByLevel(level.number);

  const [snapshot, setSnapshot] = useState<UserPedagogicalSnapshot>(computeEmptySnapshot);
  const [loading, setLoading] = useState(true);

  // Paramétrage administrateur (seuils et récompenses)
  const [editScore, setEditScore] = useState<number>(level.passingScoreOutOf20);
  const [editCoins, setEditCoins] = useState<number>(level.coinReward);
  const [savingConfig, setSavingConfig] = useState(false);
  const [configMessage, setConfigMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    if (!user) {
      setSnapshot(computeEmptySnapshot());
      setLoading(false);
      return;
    }
    setLoading(true);
    loadUserPedagogicalSnapshot(user.uid)
      .then((data) => {
        if (!active) return;
        setSnapshot(data);
        setEditScore(getEffectivePassingScore(level.number, data.examConfigs));
        setEditCoins(getEffectiveCoinReward(level.number, data.examConfigs));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user, level.number]);

  const completedIds = new Set(
    lessons.filter((l) => snapshot.lessonProgressMap[l.id]?.completed).map((l) => l.id),
  );
  const levelUnlocked = user ? snapshot.unlockedLevels.has(level.number) : level.number === 1;
  const completedCount = completedIds.size;
  const pct = Math.round((completedCount / Math.max(1, lessons.length)) * 100);

  const passingScore = getEffectivePassingScore(level.number, snapshot.examConfigs);
  const coinReward = getEffectiveCoinReward(level.number, snapshot.examConfigs);
  const levelExamAttempts = snapshot.examAttempts.filter(
    (a) => a.type === 'niveau' && a.levelNumber === level.number,
  );
  const bestExamScore = levelExamAttempts.reduce((max, a) => Math.max(max, a.scoreOutOf20), 0);
  const examPassed = levelExamAttempts.some((a) => a.passed);
  const examUnlocked = Boolean(user && levelUnlocked && completedCount === lessons.length);

  const handleSaveAdminConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    setSavingConfig(true);
    setConfigMessage(null);
    try {
      await adminSaveExamConfig({
        adminUid: user.uid,
        levelNumber: level.number,
        passingScore: editScore,
        coinReward: editCoins,
      });
      setSnapshot((prev) => ({
        ...prev,
        examConfigs: {
          ...prev.examConfigs,
          [level.number]: {
            levelNumber: level.number,
            passingScore: editScore,
            coinReward: editCoins,
          },
        },
      }));
      setConfigMessage('Seuil de réussite et récompense mis à jour dans Firestore.');
    } catch {
      setConfigMessage('Échec de la mise à jour (droits administrateur requis côté serveur).');
    } finally {
      setSavingConfig(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-7">
        {/* Retour */}
        <button
          type="button"
          onClick={() => onNavigate('mes-cours')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à Mes cours
        </button>

        {/* En-tête du niveau */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs">
          <div className="grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5 relative min-h-48 bg-slate-100 dark:bg-slate-900">
              <img
                src={level.illustrationUrl}
                alt={level.illustrationAlt}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="h-9 w-9 rounded-full bg-[#0B2559] text-white font-extrabold flex items-center justify-center tabular-nums">
                    {level.number}
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                    Niveau {level.number} sur 6
                  </span>
                  {!levelUnlocked && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#D99B26]">
                      <Lock className="h-3.5 w-3.5" />
                      Verrouillé (réussir l’examen du Niveau {level.number - 1})
                    </span>
                  )}
                </div>

                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                  {level.title}
                </h1>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {level.description}
                </p>

                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200 pt-1">
                  {level.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#F97316] shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-1.5 pt-2">
                <div className="flex items-center justify-between text-xs font-semibold tabular-nums">
                  <span className="text-slate-600 dark:text-slate-300">
                    Progression : {completedCount} / {lessons.length} leçons terminées
                  </span>
                  <span className="text-[#0B2559] dark:text-white">{pct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      examPassed ? 'bg-emerald-500' : 'bg-[#F97316]'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {!user && (
          <div className="rounded-2xl border border-amber-200 dark:border-amber-900 bg-amber-50/80 dark:bg-amber-950/40 px-4 py-3 text-xs sm:text-sm text-amber-900 dark:text-amber-200 flex flex-wrap items-center justify-between gap-3">
            <span>
              Connectez-vous pour suivre votre progression et débloquer séquentiellement les leçons
              et l’examen.
            </span>
            <button
              type="button"
              onClick={() => onNavigate('connexion')}
              className="px-4 py-1.5 rounded-lg bg-[#0B2559] text-white text-xs font-bold cursor-pointer"
            >
              Se connecter
            </button>
          </div>
        )}

        {/* Liste séquentielle des 8 leçons */}
        <section className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
              Les 8 leçons progressives
            </h2>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Ordre pédagogique progressif
            </span>
          </div>

          {loading ? (
            <div className="space-y-3">
              {lessons.map((l) => (
                <div
                  key={l.id}
                  className="h-20 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E3A] animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {lessons.map((lesson) => {
                const progress = snapshot.lessonProgressMap[lesson.id];
                const isDone = Boolean(progress?.completed);
                const lessonUnlocked = user
                  ? isLessonUnlockedInLevel(lesson, completedIds, levelUnlocked)
                  : level.number === 1 && lesson.order === 1;
                const validationOverride = snapshot.lessonValidationOverrides[lesson.id];
                const effectiveValidation = validationOverride
                  ? {
                      status: validationOverride.status,
                      validatorName: validationOverride.validatorName,
                      validatedAt: validationOverride.validatedAt,
                    }
                  : lesson.validation;

                return (
                  <article
                    key={lesson.id}
                    className={`rounded-2xl border bg-white dark:bg-[#0F1E3A] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all ${
                      lessonUnlocked
                        ? 'border-slate-200 dark:border-slate-800 hover:border-[#0B2559]/40 dark:hover:border-slate-600'
                        : 'border-slate-200/70 dark:border-slate-800/60 opacity-75'
                    }`}
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span
                        className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 font-extrabold text-sm tabular-nums ${
                          isDone
                            ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : lessonUnlocked
                              ? 'bg-[#0B2559] text-white'
                              : 'bg-slate-200 dark:bg-slate-800 text-slate-500'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5" />
                        ) : !lessonUnlocked ? (
                          <Lock className="h-4 w-4" />
                        ) : (
                          lesson.order
                        )}
                      </span>

                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="text-sm sm:text-base font-bold text-[#0B2559] dark:text-white">
                            Leçon {lesson.order} : {lesson.title}
                          </h3>
                          <ValidationBadge validation={effectiveValidation} compact />
                        </div>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="h-3.5 w-3.5" />
                            {lesson.estimatedMinutes} min
                          </span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <BookOpen className="h-3.5 w-3.5" />
                            {lesson.vocabulary.length} mots · {lesson.exercises.length} exercices
                          </span>
                          {progress?.bestQuizScoreOutOf20 ? (
                            <span className="font-semibold text-[#0B2559] dark:text-sky-300 tabular-nums">
                              Meilleur quiz : {progress.bestQuizScoreOutOf20}/20
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-end shrink-0">
                      {lessonUnlocked ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('lecon', lesson.id)}
                          className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                            isDone
                              ? 'border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                              : 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                          }`}
                        >
                          <PlayCircle className="h-4 w-4" />
                          {isDone ? 'Revoir' : progress?.started ? 'Continuer' : 'Commencer'}
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-slate-400 inline-flex items-center gap-1">
                          <Lock className="h-3.5 w-3.5" />
                          {!levelUnlocked
                            ? `Niveau ${level.number - 1} requis`
                            : `Terminez la leçon ${lesson.order - 1}`}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* Carte Examen de fin de niveau */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E3A] p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start gap-4">
            <div
              className={`h-12 w-12 rounded-2xl flex items-center justify-center shrink-0 ${
                examPassed
                  ? 'bg-emerald-600 text-white'
                  : examUnlocked
                    ? 'bg-[#F97316] text-white'
                    : 'bg-[#0B2559] text-white'
              }`}
            >
              {examPassed ? (
                <Award className="h-6 w-6" />
              ) : examUnlocked ? (
                <PlayCircle className="h-6 w-6" />
              ) : (
                <Lock className="h-6 w-6" />
              )}
            </div>
            <div className="space-y-1">
              <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                Examen de fin de Niveau {level.number}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Notation sur 20 · Seuil de réussite actuel :{' '}
                <strong className="text-[#0B2559] dark:text-white tabular-nums">
                  {passingScore}/20
                </strong>{' '}
                · Récompense :{' '}
                <strong className="text-[#D99B26] tabular-nums">{coinReward} pièces</strong>.
                {levelExamAttempts.length > 0 && (
                  <span className="block mt-1 font-semibold text-[#0B2559] dark:text-sky-300 tabular-nums">
                    Meilleur score enregistré : {bestExamScore}/20 ({levelExamAttempts.length}{' '}
                    tentative{levelExamAttempts.length > 1 ? 's' : ''})
                  </span>
                )}
              </p>
              {!examUnlocked && !examPassed && (
                <p className="text-xs text-[#D99B26] font-medium">
                  {user
                    ? `Terminez les ${lessons.length} leçons de ce niveau pour débloquer l’examen.`
                    : 'Connectez-vous et terminez les 8 leçons pour passer cet examen.'}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            disabled={!examUnlocked && !examPassed}
            onClick={() => onNavigate('examen-niveau', String(level.number))}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#0B2559] text-white text-sm font-bold hover:bg-[#103275] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer"
          >
            {examPassed ? 'Repasser l’examen' : 'Passer l’examen'}
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>

        {/* Paramétrage administrateur du seuil & de la récompense */}
        {isAdmin && (
          <section className="rounded-2xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B2559] dark:text-sky-200">
              <ShieldCheck className="h-4 w-4 text-[#F97316]" />
              Configuration administrateur — Niveau {level.number}
            </div>
            <form
              onSubmit={(e) => void handleSaveAdminConfig(e)}
              className="flex flex-wrap items-end gap-4"
            >
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Seuil de réussite (/20)
                </label>
                <input
                  type="number"
                  min={10}
                  max={20}
                  value={editScore}
                  onChange={(e) => setEditScore(Number(e.target.value))}
                  className="w-28 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Récompense (pièces)
                </label>
                <input
                  type="number"
                  min={0}
                  max={5000}
                  value={editCoins}
                  onChange={(e) => setEditCoins(Number(e.target.value))}
                  className="w-32 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm tabular-nums"
                />
              </div>
              <button
                type="submit"
                disabled={savingConfig}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] disabled:opacity-60 cursor-pointer"
              >
                <Save className="h-3.5 w-3.5" />
                {savingConfig ? 'Enregistrement...' : 'Enregistrer'}
              </button>
            </form>
            {configMessage && (
              <p className="text-xs font-semibold text-[#0B2559] dark:text-sky-200">
                {configMessage}
              </p>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
