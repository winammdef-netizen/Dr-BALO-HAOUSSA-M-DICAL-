import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Globe2,
  Lightbulb,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Volume2,
  XCircle,
} from 'lucide-react';
import { doc, getDoc } from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { getLessonById, getNextLesson } from '../data/lessons';
import { db } from '../lib/firebase';
import {
  adminSaveLessonValidation,
  loadUserPedagogicalSnapshot,
  markLessonStarted,
  recordExerciseAttempt,
  saveLessonQuizResult,
} from '../services/courseService';
import {
  checkAndGrantLevel30BlueBadge,
  claimAutoReward,
  loadUserPhase3Snapshot,
  syncUserProgressCounters,
} from '../services/economyService';
import type {
  AppRoute,
  CurriculumLessonOverrideDoc,
  LessonProgressRecord,
  LinguisticValidationStatus,
} from '../types/models';
import { DualAudioPlayer } from '../components/pedagogy/DualAudioPlayer';
import { ExerciseRunner } from '../components/pedagogy/ExerciseRunner';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface LessonDetailPageProps {
  lessonId: string;
  onNavigate: (route: AppRoute, param?: string) => void;
}

type LessonTab = 'cours' | 'vocabulaire' | 'dialogues' | 'exercices' | 'quiz';

export const LessonDetailPage: React.FC<LessonDetailPageProps> = ({ lessonId, onNavigate }) => {
  const { user, isAdmin, refreshProfile } = useAuth();
  const baseLesson = getLessonById(lessonId);
  const [lessonOverride, setLessonOverride] = useState<CurriculumLessonOverrideDoc | null>(null);

  const lesson = useMemo(() => {
    if (!baseLesson && !lessonOverride) return undefined;
    if (!baseLesson && lessonOverride) {
      return {
        id: lessonOverride.lessonId,
        levelNumber: lessonOverride.levelNumber,
        order: lessonOverride.order,
        title: lessonOverride.title,
        estimatedMinutes: lessonOverride.estimatedMinutes ?? 15,
        objectives: lessonOverride.objectives ?? [],
        introduction: lessonOverride.introduction ?? '',
        explanations: lessonOverride.explanations ?? [],
        vocabulary: lessonOverride.vocabulary ?? [],
        examples: lessonOverride.examples ?? [],
        dialogues: lessonOverride.dialogues ?? [],
        illustrationUrl: lessonOverride.illustrationUrl ?? '',
        illustrationAlt: lessonOverride.title,
        usageContext: lessonOverride.usageContext ?? '',
        exercises: lessonOverride.exercises ?? [],
        summary: lessonOverride.summary ?? [],
        quiz: lessonOverride.quiz ?? [],
        validation: {
          status: lessonOverride.validationStatus ?? 'a_verifier',
          validatorName: lessonOverride.validatorName ?? null,
          validatedAt: lessonOverride.validatedAt ?? null,
        },
      };
    }
    if (!baseLesson) return undefined;
    if (!lessonOverride) return baseLesson;
    return {
      ...baseLesson,
      title: lessonOverride.title || baseLesson.title,
      estimatedMinutes: lessonOverride.estimatedMinutes ?? baseLesson.estimatedMinutes,
      objectives:
        lessonOverride.objectives && lessonOverride.objectives.length > 0
          ? lessonOverride.objectives
          : baseLesson.objectives,
      introduction: lessonOverride.introduction ?? baseLesson.introduction,
      explanations:
        lessonOverride.explanations && lessonOverride.explanations.length > 0
          ? lessonOverride.explanations
          : baseLesson.explanations,
      summary:
        lessonOverride.summary && lessonOverride.summary.length > 0
          ? lessonOverride.summary
          : baseLesson.summary,
      usageContext: lessonOverride.usageContext ?? baseLesson.usageContext,
      illustrationUrl: lessonOverride.illustrationUrl ?? baseLesson.illustrationUrl,
      vocabulary:
        lessonOverride.vocabulary && lessonOverride.vocabulary.length > 0
          ? lessonOverride.vocabulary
          : baseLesson.vocabulary,
      examples:
        lessonOverride.examples && lessonOverride.examples.length > 0
          ? lessonOverride.examples
          : baseLesson.examples,
      dialogues:
        lessonOverride.dialogues && lessonOverride.dialogues.length > 0
          ? lessonOverride.dialogues
          : baseLesson.dialogues,
      exercises:
        lessonOverride.exercises && lessonOverride.exercises.length > 0
          ? lessonOverride.exercises
          : baseLesson.exercises,
      quiz:
        lessonOverride.quiz && lessonOverride.quiz.length > 0
          ? lessonOverride.quiz
          : baseLesson.quiz,
    };
  }, [baseLesson, lessonOverride]);

  const nextLesson = baseLesson ? getNextLesson(baseLesson) : undefined;

  const [tab, setTab] = useState<LessonTab>('cours');
  const [progress, setProgress] = useState<LessonProgressRecord | undefined>(undefined);
  const [attemptedExercises, setAttemptedExercises] = useState<Set<string>>(new Set());
  const [validationStatus, setValidationStatus] = useState<LinguisticValidationStatus>('a_verifier');
  const [validatorName, setValidatorName] = useState<string | null>(null);
  const [validatedAt, setValidatedAt] = useState<string | null>(null);

  // Quiz de compréhension (section 13)
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScoreOutOf20, setQuizScoreOutOf20] = useState<number | null>(null);
  const [savingQuiz, setSavingQuiz] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);

  // Validation admin
  const [adminStatusInput, setAdminStatusInput] = useState<LinguisticValidationStatus>('a_verifier');
  const [adminValidatorInput, setAdminValidatorInput] = useState('');
  const [adminSaving, setAdminSaving] = useState(false);

  useEffect(() => {
    setTab('cours');
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScoreOutOf20(null);
    setSaveMessage(null);
    setAttemptedExercises(new Set());
  }, [lessonId]);

  useEffect(() => {
    let active = true;
    setLessonOverride(null);
    getDoc(doc(db, 'curriculumLessons', lessonId))
      .then((snap) => {
        if (!active || !snap.exists()) return;
        const data = snap.data() as CurriculumLessonOverrideDoc;
        setLessonOverride(data);
        if (data.validationStatus) {
          setValidationStatus(data.validationStatus);
          setValidatorName(data.validatorName ?? null);
          setValidatedAt(data.validatedAt ?? null);
          setAdminStatusInput(data.validationStatus);
          setAdminValidatorInput(data.validatorName ?? '');
        }
      })
      .catch(() => {
        // Fallback silencieux sur le contenu intégré
      });
    return () => {
      active = false;
    };
  }, [lessonId]);

  useEffect(() => {
    let active = true;
    if (!baseLesson) return;

    setValidationStatus(baseLesson.validation.status);
    setValidatorName(baseLesson.validation.validatorName);
    setValidatedAt(baseLesson.validation.validatedAt);
    setAdminStatusInput(baseLesson.validation.status);

    if (!user) return;

    loadUserPedagogicalSnapshot(user.uid).then(async (snap) => {
      if (!active) return;
      const override = snap.lessonValidationOverrides[baseLesson.id];
      if (override) {
        setValidationStatus(override.status);
        setValidatorName(override.validatorName);
        setValidatedAt(override.validatedAt);
        setAdminStatusInput(override.status);
        setAdminValidatorInput(override.validatorName ?? '');
      }

      const existing = snap.lessonProgressMap[baseLesson.id];
      setProgress(existing);
      if (!existing?.started) {
        const startedRec = await markLessonStarted(
          user.uid,
          baseLesson.id,
          baseLesson.levelNumber,
          baseLesson.order,
          existing,
        );
        if (active) setProgress(startedRec);
      }
    });

    return () => {
      active = false;
    };
  }, [baseLesson, user]);

  if (!lesson || (lessonOverride && lessonOverride.published === false && !isAdmin)) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-extrabold text-[#0B2559] dark:text-white">
          {lessonOverride?.published === false ? 'Leçon temporairement masquée' : 'Leçon introuvable'}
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

  const effectiveValidation = {
    status: validationStatus,
    validatorName,
    validatedAt,
  };

  const tabOrder: LessonTab[] = ['cours', 'vocabulaire', 'dialogues', 'exercices', 'quiz'];
  const currentStepIdx = tabOrder.indexOf(tab) + 1;
  const lessonPct = progress?.completed ? 100 : Math.round((currentStepIdx / tabOrder.length) * 100);

  const handleExerciseAttempt = async (
    exerciseId: string,
    exerciseType: typeof lesson.exercises[number]['type'],
    isCorrect: boolean,
    submittedAnswer: string,
  ) => {
    const nextSet = new Set(attemptedExercises);
    nextSet.add(exerciseId);
    setAttemptedExercises(nextSet);

    if (!user) return;
    await recordExerciseAttempt({
      userId: user.uid,
      lessonId: lesson.id,
      levelNumber: lesson.levelNumber,
      lessonOrder: lesson.order,
      exerciseId,
      exerciseType,
      isCorrect,
      submittedAnswer,
      currentProgress: progress,
      newExercisesDoneCount: nextSet.size,
    });
    setProgress((prev) => ({
      uid: user.uid,
      lessonId: lesson.id,
      levelNumber: lesson.levelNumber,
      lessonOrder: lesson.order,
      started: true,
      completed: prev?.completed ?? false,
      exercisesDoneCount: Math.max(prev?.exercisesDoneCount ?? 0, nextSet.size),
      bestQuizScoreOutOf20: prev?.bestQuizScoreOutOf20 ?? 0,
    }));

    if (isCorrect) {
      const reward = await claimAutoReward({
        userId: user.uid,
        rewardType: 'exercise',
        rewardKey: `ex_${lesson.id}_${exerciseId}`,
        reason: `Exercice réussi : ${lesson.title}`,
      });
      if (reward.granted) {
        await refreshProfile();
      }
    }
  };

  const handleSubmitQuiz = async () => {
    if (Object.keys(quizAnswers).length < lesson.quiz.length) return;
    let correct = 0;
    lesson.quiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    });
    const score20 = Math.round((correct / Math.max(1, lesson.quiz.length)) * 20);
    const passed = score20 >= 12; // Validation d'une leçon dès 12/20

    setQuizScoreOutOf20(score20);
    setQuizSubmitted(true);

    if (!user) {
      setSaveMessage(
        passed
          ? `Bravo ! ${score20}/20. Connectez-vous pour enregistrer cette leçon comme terminée.`
          : `Score obtenu : ${score20}/20. Relisez les explications puis réessayez pour atteindre 12/20.`,
      );
      return;
    }

    setSavingQuiz(true);
    try {
      const updated = await saveLessonQuizResult({
        uid: user.uid,
        lessonId: lesson.id,
        levelNumber: lesson.levelNumber,
        lessonOrder: lesson.order,
        scoreOutOf20: score20,
        markCompleted: passed,
        currentProgress: progress,
      });
      setProgress(updated);
      let bonusText = '';
      if (passed) {
        const lessonRew = await claimAutoReward({
          userId: user.uid,
          rewardType: 'lesson',
          rewardKey: `lesson_${lesson.id}`,
          reason: `Leçon validée : ${lesson.title}`,
        });
        const [p2, p3] = await Promise.all([
          loadUserPedagogicalSnapshot(user.uid),
          loadUserPhase3Snapshot(user.uid),
        ]);
        const levelLessonsDone = Object.values(p2.lessonProgressMap).filter(
          (lp) => lp.levelNumber === lesson.levelNumber && lp.completed,
        ).length;
        let totalNewCoins = lessonRew.amount;
        if (levelLessonsDone >= 8) {
          const lvlRew = await claimAutoReward({
            userId: user.uid,
            rewardType: 'level_complete',
            rewardKey: `level_complete_${lesson.levelNumber}`,
            reason: `Niveau ${lesson.levelNumber} terminé (8/8 leçons)`,
          });
          totalNewCoins += lvlRew.amount;
        }
        await syncUserProgressCounters(user.uid, {
          currentLevel: p2.currentLevel,
          progressPercent: p2.progressPercent,
          completedLessonsCount: p2.completedLessonsCount,
          passedLevelExamsCount: p2.passedLevelExamsCount,
          completedSimulationsCount: p3.completedUniqueSimulationIds.size,
        });
        const badgeRes = await checkAndGrantLevel30BlueBadge({
          userId: user.uid,
          completedLessons: p2.completedLessonsCount,
          passedLevelExams: p2.passedLevelExamsCount,
          completedSimulations: p3.completedUniqueSimulationIds.size,
        });
        totalNewCoins += badgeRes.amount;
        if (totalNewCoins > 0) {
          bonusText = ` (+${totalNewCoins} pièces attribuées${badgeRes.granted ? ' et badge bleu Niveau 30 débloqué !' : ''})`;
        }
        await refreshProfile();
      }
      setSaveMessage(
        passed
          ? `Leçon validée (${score20}/20) et enregistrée dans votre progression !${bonusText}`
          : `Score enregistré (${score20}/20). Atteignez au moins 12/20 pour valider la leçon et débloquer la suivante.`,
      );
    } catch {
      setSaveMessage('Impossible d’enregistrer le score pour le moment. Réessayez.');
    } finally {
      setSavingQuiz(false);
    }
  };

  const handleAdminValidationSave = async () => {
    if (!isAdmin) return;
    setAdminSaving(true);
    try {
      await adminSaveLessonValidation({
        lessonId: lesson.id,
        levelNumber: lesson.levelNumber,
        order: lesson.order,
        title: lesson.title,
        status: adminStatusInput,
        validatorName: adminValidatorInput.trim() || null,
      });
      setValidationStatus(adminStatusInput);
      setValidatorName(
        adminStatusInput === 'valide' || adminStatusInput === 'publie'
          ? adminValidatorInput.trim() || null
          : null,
      );
      setValidatedAt(
        adminStatusInput === 'valide' || adminStatusInput === 'publie'
          ? new Date().toISOString().slice(0, 10)
          : null,
      );
      setSaveMessage('Statut de validation linguistique mis à jour dans Firestore.');
    } catch {
      setSaveMessage('Échec de la mise à jour du statut (droits admin requis).');
    } finally {
      setAdminSaving(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] py-6 sm:py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Barre supérieure fidèle à la maquette de leçon */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('niveau', String(lesson.levelNumber))}
              className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-900 px-3.5 py-2 text-xs font-bold text-[#0B2559] dark:text-sky-200 hover:bg-sky-100 transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Retour aux leçons
            </button>
            <span className="text-xs sm:text-sm font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
              Niveau {lesson.levelNumber} · Leçon{' '}
              <strong className="text-[#F97316]">{lesson.order}</strong> sur 8
            </span>
          </div>

          <div className="flex items-center gap-3 min-w-[200px]">
            <div className="flex-1 space-y-1">
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
                <span>Progression de la leçon</span>
                <span>{lessonPct}%</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${
                    progress?.completed ? 'bg-emerald-500' : 'bg-[#F97316]'
                  }`}
                  style={{ width: `${lessonPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 1 : Titre, objectifs et statut de validation linguistique */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                {lesson.title}
              </h1>
              <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <Clock className="h-4 w-4 text-[#F97316]" />
              <span>{lesson.estimatedMinutes} min</span>
              {progress?.completed && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 px-2.5 py-0.5 font-bold">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Validée
                </span>
              )}
            </div>
          </div>

          <ValidationBadge validation={effectiveValidation} />
        </header>

        {/* Navigation par onglets (13 sections regroupées clairement) */}
        <nav
          aria-label="Sections de la leçon"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {(
            [
              { id: 'cours', label: '1. Cours & explications', icon: BookOpen },
              { id: 'vocabulaire', label: '2. Vocabulaire & phrases', icon: Volume2 },
              { id: 'dialogues', label: '3. Dialogue & contexte', icon: MessageSquare },
              { id: 'exercices', label: `4. Exercices (${lesson.exercises.length})`, icon: Sparkles },
              { id: 'quiz', label: `5. Quiz (${lesson.quiz.length})`, icon: ClipboardCheck },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-[#0B2559] text-white shadow-xs'
                    : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#0B2559]/40'
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Onglet 1 : Objectifs (1), Introduction (2), Explications (3), Synthèse (12) */}
        {tab === 'cours' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 rounded-3xl overflow-hidden bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 shadow-xs">
              <img
                src={lesson.illustrationUrl}
                alt={lesson.illustrationAlt}
                className="w-full h-64 sm:h-72 object-cover"
              />
              <div className="p-5 space-y-2">
                <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                  Objectifs pédagogiques
                </p>
                <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
                  {lesson.objectives.map((obj, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-[#0B2559] dark:text-sky-300 shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                  Introduction pédagogique
                </h2>
                <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lesson.introduction}
                </p>
              </section>

              <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                  Explications détaillées
                </h2>
                <div className="space-y-3 text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lesson.explanations.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </section>

              <section className="rounded-3xl bg-sky-50/70 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#0B2559] dark:text-sky-200 font-extrabold text-base">
                  <Lightbulb className="h-5 w-5 text-[#F97316]" />
                  À retenir (synthèse)
                </div>
                <ul className="space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                  {lesson.summary.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#F97316] font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        )}

        {/* Onglet 2 : Vocabulaire (4), Phonétique (5), Exemples (6), Audio double voix (10) — Echo direct de la maquette Leçon */}
        {tab === 'vocabulaire' && (
          <div className="space-y-7">
            <DualAudioPlayer
              audio={{
                maleUrl: lessonOverride?.audioMaleUrl ?? null,
                femaleUrl: lessonOverride?.audioFemaleUrl ?? null,
                allowDownload: false,
              }}
              label="Prononciation native double voix (haoussa nigérien)"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Illustration gauche fidèle à la maquette */}
              <div className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden shadow-xs lg:sticky lg:top-24">
                <img
                  src={lesson.illustrationUrl}
                  alt={lesson.illustrationAlt}
                  className="w-full h-64 sm:h-80 object-cover"
                />
                <div className="p-5 flex items-start gap-3">
                  <Lightbulb className="h-5 w-5 text-[#F97316] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Écoutez (dès l’import des audios natifs), observez la transcription phonétique
                    puis répétez chaque expression à voix haute.
                  </p>
                </div>
              </div>

              {/* Cartes numérotées à droite fidèles à la maquette */}
              <div className="lg:col-span-7 space-y-3">
                <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                  Vocabulaire français / haoussa nigérien
                </h2>
                {lesson.vocabulary.map((v, idx) => (
                  <div
                    key={v.id}
                    className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex items-start justify-between gap-4 shadow-2xs"
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <span className="h-8 w-8 rounded-full bg-sky-50 dark:bg-sky-950/60 text-[#0B2559] dark:text-sky-200 text-sm font-extrabold flex items-center justify-center shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <div className="space-y-1 min-w-0">
                        <p className="text-base sm:text-lg font-extrabold text-[#0B2559] dark:text-white">
                          {v.hausa}
                        </p>
                        <p className="text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-200 border-l-2 border-[#F97316] pl-2.5">
                          {v.french}
                        </p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                          Phonétique : <span className="italic">{v.phonetic}</span>
                          {v.note ? ` · ${v.note}` : ''}
                        </p>
                      </div>
                    </div>
                    <div className="shrink-0 flex flex-col items-end gap-1.5">
                      <DualAudioPlayer audio={v.audio} compact />
                      <ValidationBadge validation={v.validation} compact />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 6 : Phrases d'exemple complètes */}
            <section className="space-y-3 pt-2">
              <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                Phrases d’exemple complètes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {lesson.examples.map((ex) => (
                  <article
                    key={ex.id}
                    className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-2.5"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wide text-[#F97316]">
                      {ex.context}
                    </span>
                    <p className="text-base font-extrabold text-[#0B2559] dark:text-white leading-snug">
                      {ex.hausa}
                    </p>
                    <p className="text-sm text-slate-700 dark:text-slate-200">{ex.french}</p>
                    <p className="text-xs italic text-slate-500 dark:text-slate-400">
                      {ex.phonetic}
                    </p>
                    <div className="pt-1 flex items-center justify-between gap-2">
                      <DualAudioPlayer audio={ex.audio} compact />
                      <ValidationBadge validation={ex.validation} compact />
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* Onglet 3 : Dialogues soignant-patient (7), Illustrations (8), Contexte au Niger (9) */}
        {tab === 'dialogues' && (
          <div className="space-y-6">
            {lesson.dialogues.map((dlg) => (
              <section
                key={dlg.id}
                className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-4 bg-slate-100 dark:bg-slate-900">
                    <img
                      src={dlg.illustrationUrl}
                      alt={dlg.illustrationAlt}
                      className="w-full h-56 lg:h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-8 p-6 space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-[#F97316]">
                        {dlg.setting}
                      </p>
                      <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                        {dlg.title}
                      </h2>
                    </div>

                    <div className="space-y-3">
                      {dlg.turns.map((turn) => {
                        const isCaregiver =
                          turn.speakerRole === 'Soignant' || turn.speakerRole === 'Infirmier';
                        return (
                          <div
                            key={turn.id}
                            className={`rounded-2xl p-4 border space-y-1 ${
                              isCaregiver
                                ? 'bg-sky-50/70 dark:bg-sky-950/30 border-sky-200 dark:border-sky-900'
                                : 'bg-orange-50/60 dark:bg-orange-950/20 border-orange-200 dark:border-orange-900/60'
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs font-extrabold text-[#0B2559] dark:text-white">
                                {turn.speakerLabel}
                              </span>
                              <DualAudioPlayer audio={turn.audio} compact />
                            </div>
                            <p className="text-base font-bold text-[#0B2559] dark:text-white">
                              {turn.hausa}
                            </p>
                            <p className="text-sm text-slate-700 dark:text-slate-200">
                              {turn.french}
                            </p>
                            <p className="text-xs italic text-slate-500 dark:text-slate-400">
                              {turn.phonetic}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </section>
            ))}

            {/* Section 9 : Contexte d'utilisation au Niger */}
            <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 flex items-start gap-4">
              <div className="h-11 w-11 rounded-xl bg-[#D99B26]/15 text-[#D99B26] flex items-center justify-center shrink-0">
                <Globe2 className="h-5 w-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  Contexte d’utilisation au Niger
                </h3>
                <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                  {lesson.usageContext}
                </p>
              </div>
            </section>
          </div>
        )}

        {/* Onglet 4 : Exercices interactifs (11) */}
        {tab === 'exercices' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                Exercices pratiques interactifs
              </h2>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 tabular-nums">
                {attemptedExercises.size} / {lesson.exercises.length} tenté(s) cette session
              </span>
            </div>
            {lesson.exercises.map((ex, idx) => (
              <ExerciseRunner
                key={ex.id}
                exercise={ex}
                index={idx}
                alreadyDone={attemptedExercises.has(ex.id)}
                onAttempt={(ok, ans) => void handleExerciseAttempt(ex.id, ex.type, ok, ans)}
              />
            ))}
          </div>
        )}

        {/* Onglet 5 : Quiz de compréhension final (13) */}
        {tab === 'quiz' && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-1">
              <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                Quiz de compréhension — Validation de la leçon
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Obtenez au moins <strong>12/20</strong> pour valider cette leçon et débloquer la
                suivante dans votre progression.
              </p>
            </div>

            {lesson.quiz.map((q, idx) => {
              const chosen = quizAnswers[q.id];
              return (
                <article
                  key={q.id}
                  className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm sm:text-base font-bold text-[#0B2559] dark:text-white">
                      <span className="text-[#F97316] mr-2 tabular-nums">Q{idx + 1}.</span>
                      {q.prompt}
                    </h3>
                    <ValidationBadge validation={q.validation} compact />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrectOpt = optIdx === q.correctIndex;
                      let cls =
                        'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200';
                      if (quizSubmitted) {
                        if (isCorrectOpt) {
                          cls =
                            'border-emerald-400 bg-emerald-50 text-emerald-900 dark:border-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-200';
                        } else if (isSelected && !isCorrectOpt) {
                          cls =
                            'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-200';
                        }
                      } else if (isSelected) {
                        cls =
                          'border-[#F97316] bg-[#F97316]/10 text-[#0B2559] dark:text-white';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                          }
                          className={`text-left px-4 py-3 rounded-xl border text-xs sm:text-sm font-medium transition-all cursor-pointer disabled:cursor-default ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {quizSubmitted && (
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

            {!quizSubmitted ? (
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < lesson.quiz.length || savingQuiz}
                onClick={() => void handleSubmitQuiz()}
                className="px-6 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] disabled:opacity-40 transition-colors cursor-pointer"
              >
                {savingQuiz ? 'Enregistrement...' : 'Valider le quiz et enregistrer ma note'}
              </button>
            ) : (
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E3A] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-lg font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                    Résultat : {quizScoreOutOf20}/20
                  </p>
                  {saveMessage && (
                    <p className="text-sm text-slate-600 dark:text-slate-300">{saveMessage}</p>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                      setQuizScoreOutOf20(null);
                      setSaveMessage(null);
                    }}
                    className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-[#0B2559] dark:text-white cursor-pointer"
                  >
                    Refaire le quiz
                  </button>
                  {nextLesson ? (
                    <button
                      type="button"
                      onClick={() => onNavigate('lecon', nextLesson.id)}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] cursor-pointer"
                    >
                      Leçon suivante
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onNavigate('niveau', String(lesson.levelNumber))}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] cursor-pointer"
                    >
                      Voir l’examen du niveau
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Barre inférieure de navigation entre onglets (fidèle à la maquette) */}
        <footer className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
            <Lightbulb className="h-4 w-4 text-[#F97316]" />
            <span>Écoutez, répétez à voix haute, puis validez le quiz final.</span>
          </div>
          <div className="flex items-center gap-3">
            {currentStepIdx < tabOrder.length && (
              <button
                type="button"
                onClick={() => {
                  setTab(tabOrder[currentStepIdx]);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                Continuer
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {nextLesson && (
              <button
                type="button"
                onClick={() => onNavigate('lecon', nextLesson.id)}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
              >
                Leçon suivante
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </footer>

        {/* Panneau Administrateur de validation linguistique native */}
        {isAdmin && (
          <section className="rounded-2xl border border-sky-200 dark:border-sky-900 bg-sky-50/70 dark:bg-sky-950/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0B2559] dark:text-sky-200">
              <ShieldCheck className="h-4 w-4 text-[#F97316]" />
              Validation linguistique (Administrateur uniquement)
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Statut
                </label>
                <select
                  value={adminStatusInput}
                  onChange={(e) => setAdminStatusInput(e.target.value as LinguisticValidationStatus)}
                  className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-semibold"
                >
                  <option value="brouillon">Brouillon</option>
                  <option value="a_verifier">À vérifier (locuteur natif)</option>
                  <option value="valide">Validé</option>
                  <option value="publie">Publié</option>
                </select>
              </div>
              <div className="flex-1 min-w-[200px]">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Nom du validateur natif (Niger)
                </label>
                <input
                  type="text"
                  value={adminValidatorInput}
                  onChange={(e) => setAdminValidatorInput(e.target.value)}
                  placeholder="Ex : Nom du linguiste haoussaphone"
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                />
              </div>
              <button
                type="button"
                disabled={adminSaving}
                onClick={() => void handleAdminValidationSave()}
                className="px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] disabled:opacity-60 cursor-pointer"
              >
                {adminSaving ? 'Enregistrement...' : 'Mettre à jour'}
              </button>
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
