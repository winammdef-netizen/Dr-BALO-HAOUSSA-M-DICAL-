import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { ALL_LESSONS, TOTAL_LESSONS_COUNT, getLessonsByLevel } from '../data/lessons';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import type {
  ExamAttemptRecord,
  ExamConfigDoc,
  ExerciseAttemptRecord,
  ExerciseType,
  LessonProgressRecord,
  LevelUnlockRecord,
  LinguisticValidationStatus,
} from '../types/models';

export interface UserPedagogicalSnapshot {
  lessonProgressMap: Record<string, LessonProgressRecord>;
  unlockedLevels: Set<number>;
  levelUnlockMap: Record<number, LevelUnlockRecord>;
  examAttempts: ExamAttemptRecord[];
  examConfigs: Record<number, ExamConfigDoc>;
  lessonValidationOverrides: Record<
    string,
    { status: LinguisticValidationStatus; validatorName: string | null; validatedAt: string | null }
  >;
  // Métriques réelles calculées côté client à partir de Firestore
  completedLessonsCount: number;
  passedLevelExamsCount: number;
  currentLevel: number;
  progressPercent: number;
  earnedExamCoins: number;
  lastResumeLessonId: string;
}

function getDefaultPassingScore(levelNumber: number): number {
  return CURRICULUM_LEVELS.find((l) => l.number === levelNumber)?.passingScoreOutOf20 ?? (levelNumber === 6 ? 15 : 14);
}

function getDefaultCoinReward(levelNumber: number): number {
  return CURRICULUM_LEVELS.find((l) => l.number === levelNumber)?.coinReward ?? 100;
}

export function getEffectivePassingScore(
  levelNumber: number,
  configs: Record<number, ExamConfigDoc>,
): number {
  return configs[levelNumber]?.passingScore ?? getDefaultPassingScore(levelNumber);
}

export function getEffectiveCoinReward(
  levelNumber: number,
  configs: Record<number, ExamConfigDoc>,
): number {
  return configs[levelNumber]?.coinReward ?? getDefaultCoinReward(levelNumber);
}

export function computeEmptySnapshot(): UserPedagogicalSnapshot {
  return {
    lessonProgressMap: {},
    unlockedLevels: new Set([1]),
    levelUnlockMap: {},
    examAttempts: [],
    examConfigs: {},
    lessonValidationOverrides: {},
    completedLessonsCount: 0,
    passedLevelExamsCount: 0,
    currentLevel: 1,
    progressPercent: 0,
    earnedExamCoins: 0,
    lastResumeLessonId: 'n1-l1',
  };
}

function sortTimestampDesc(a: unknown, b: unknown): number {
  const toMs = (v: unknown): number => {
    if (!v) return 0;
    if (typeof v === 'object' && 'toMillis' in v && typeof (v as { toMillis: () => number }).toMillis === 'function') {
      return (v as { toMillis: () => number }).toMillis();
    }
    if (v instanceof Date) return v.getTime();
    return 0;
  };
  return toMs(b) - toMs(a);
}

export async function ensureInitialLevelUnlock(uid: string): Promise<void> {
  const ref = doc(db, 'levelUnlocks', uid, 'levels', 'level_1');
  try {
    await setDoc(
      ref,
      {
        uid,
        levelNumber: 1,
        unlockAttemptId: 'initial_level_1',
        unlockedAt: serverTimestamp(),
      },
      { merge: false },
    );
  } catch {
    // Le document existe probablement déjà (allow update refusé pour apprenant) ou hors-ligne
  }
}

export async function fetchPublicPedagogicalMeta(): Promise<{
  examConfigs: Record<number, ExamConfigDoc>;
  lessonValidationOverrides: Record<
    string,
    { status: LinguisticValidationStatus; validatorName: string | null; validatedAt: string | null }
  >;
}> {
  const examConfigs: Record<number, ExamConfigDoc> = {};
  const lessonValidationOverrides: Record<
    string,
    { status: LinguisticValidationStatus; validatorName: string | null; validatedAt: string | null }
  > = {};

  try {
    const configsSnap = await getDocs(query(collection(db, 'examConfigs'), limit(12)));
    configsSnap.forEach((d) => {
      const data = d.data() as ExamConfigDoc;
      if (typeof data.levelNumber === 'number') {
        examConfigs[data.levelNumber] = data;
      }
    });
  } catch {
    // Fallback silencieux sur les seuils par défaut
  }

  try {
    const lessonsSnap = await getDocs(query(collection(db, 'curriculumLessons'), limit(60)));
    lessonsSnap.forEach((d) => {
      const data = d.data() as {
        lessonId: string;
        validationStatus: LinguisticValidationStatus;
        validatorName?: string | null;
        validatedAt?: string | null;
      };
      if (data.lessonId && data.validationStatus) {
        lessonValidationOverrides[data.lessonId] = {
          status: data.validationStatus,
          validatorName: data.validatorName ?? null,
          validatedAt: data.validatedAt ?? null,
        };
      }
    });
  } catch {
    // Fallback sur les statuts honnêtes 'a_verifier'
  }

  return { examConfigs, lessonValidationOverrides };
}

export async function loadUserPedagogicalSnapshot(uid: string): Promise<UserPedagogicalSnapshot> {
  const [{ examConfigs, lessonValidationOverrides }, progressSnap, unlocksSnap, examsSnap] =
    await Promise.all([
      fetchPublicPedagogicalMeta(),
      getDocs(query(collection(db, 'lessonProgress', uid, 'items'), limit(60))).catch((err) => {
        handleFirestoreError(err, OperationType.LIST, `lessonProgress/${uid}/items`);
        return null;
      }),
      getDocs(query(collection(db, 'levelUnlocks', uid, 'levels'), limit(10))).catch((err) => {
        handleFirestoreError(err, OperationType.LIST, `levelUnlocks/${uid}/levels`);
        return null;
      }),
      getDocs(
        query(collection(db, 'examAttempts'), where('userId', '==', uid), limit(100)),
      ).catch((err) => {
        handleFirestoreError(err, OperationType.LIST, 'examAttempts');
        return null;
      }),
    ]);

  const lessonProgressMap: Record<string, LessonProgressRecord> = {};
  progressSnap?.forEach((d) => {
    const rec = d.data() as LessonProgressRecord;
    lessonProgressMap[rec.lessonId] = rec;
  });

  const unlockedLevels = new Set<number>([1]);
  const levelUnlockMap: Record<number, LevelUnlockRecord> = {};
  unlocksSnap?.forEach((d) => {
    const rec = d.data() as LevelUnlockRecord;
    unlockedLevels.add(rec.levelNumber);
    levelUnlockMap[rec.levelNumber] = rec;
  });

  const examAttempts: ExamAttemptRecord[] = [];
  examsSnap?.forEach((d) => {
    examAttempts.push({ id: d.id, ...(d.data() as Omit<ExamAttemptRecord, 'id'>) });
  });
  examAttempts.sort((a, b) => sortTimestampDesc(a.submittedAt, b.submittedAt));

  // Un examen réussi garantit l'affichage du niveau suivant débloqué
  const passedLevelSet = new Set<number>();
  for (const att of examAttempts) {
    if (att.type === 'niveau' && att.passed) {
      passedLevelSet.add(att.levelNumber);
      if (att.levelNumber < 6) {
        unlockedLevels.add(att.levelNumber + 1);
      }
    }
  }

  // Assure l'existence du déblocage Niveau 1 si absent (best effort)
  if (!levelUnlockMap[1]) {
    void ensureInitialLevelUnlock(uid);
  }

  const completedLessonsCount = ALL_LESSONS.filter(
    (l) => lessonProgressMap[l.id]?.completed,
  ).length;

  const passedLevelExamsCount = passedLevelSet.size;
  const currentLevel = Math.min(6, Math.max(1, ...Array.from(unlockedLevels)));
  const progressPercent =
    TOTAL_LESSONS_COUNT > 0
      ? Math.round((completedLessonsCount / TOTAL_LESSONS_COUNT) * 100)
      : 0;

  let earnedExamCoins = 0;
  passedLevelSet.forEach((lvl) => {
    earnedExamCoins += getEffectiveCoinReward(lvl, examConfigs);
  });

  // Calcul de la prochaine leçon à reprendre
  let lastResumeLessonId = 'n1-l1';
  const currentLevelLessons = getLessonsByLevel(currentLevel);
  const firstIncompleteInCurrent = currentLevelLessons.find(
    (l) => !lessonProgressMap[l.id]?.completed,
  );
  if (firstIncompleteInCurrent) {
    lastResumeLessonId = firstIncompleteInCurrent.id;
  } else {
    const firstIncompleteAny = ALL_LESSONS.find(
      (l) => unlockedLevels.has(l.levelNumber) && !lessonProgressMap[l.id]?.completed,
    );
    if (firstIncompleteAny) {
      lastResumeLessonId = firstIncompleteAny.id;
    } else {
      lastResumeLessonId = ALL_LESSONS[ALL_LESSONS.length - 1]?.id ?? 'n1-l1';
    }
  }

  return {
    lessonProgressMap,
    unlockedLevels,
    levelUnlockMap,
    examAttempts,
    examConfigs,
    lessonValidationOverrides,
    completedLessonsCount,
    passedLevelExamsCount,
    currentLevel,
    progressPercent,
    earnedExamCoins,
    lastResumeLessonId,
  };
}

export async function markLessonStarted(
  uid: string,
  lessonId: string,
  levelNumber: number,
  lessonOrder: number,
  existing?: LessonProgressRecord,
): Promise<LessonProgressRecord> {
  if (existing?.started) return existing;
  const ref = doc(db, 'lessonProgress', uid, 'items', lessonId);
  const payload = {
    uid,
    lessonId,
    levelNumber,
    lessonOrder,
    started: true,
    completed: existing?.completed ?? false,
    exercisesDoneCount: existing?.exercisesDoneCount ?? 0,
    bestQuizScoreOutOf20: existing?.bestQuizScoreOutOf20 ?? 0,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, existing ? OperationType.UPDATE : OperationType.CREATE, ref.path);
  }

  return {
    ...payload,
    updatedAt: new Date(),
  };
}

export async function recordExerciseAttempt(params: {
  userId: string;
  lessonId: string;
  levelNumber: number;
  lessonOrder: number;
  exerciseId: string;
  exerciseType: ExerciseType;
  isCorrect: boolean;
  submittedAnswer: string;
  currentProgress?: LessonProgressRecord;
  newExercisesDoneCount: number;
}): Promise<void> {
  const {
    userId,
    lessonId,
    levelNumber,
    lessonOrder,
    exerciseId,
    exerciseType,
    isCorrect,
    submittedAnswer,
    currentProgress,
    newExercisesDoneCount,
  } = params;

  try {
    await addDoc(collection(db, 'exerciseAttempts'), {
      userId,
      lessonId,
      levelNumber,
      exerciseId,
      exerciseType,
      isCorrect,
      submittedAnswer: submittedAnswer.slice(0, 500),
      createdAt: serverTimestamp(),
    } satisfies ExerciseAttemptRecord);
  } catch (err) {
    handleFirestoreError(err, OperationType.CREATE, 'exerciseAttempts');
  }

  const ref = doc(db, 'lessonProgress', userId, 'items', lessonId);
  const safeExercisesCount = Math.max(
    currentProgress?.exercisesDoneCount ?? 0,
    Math.min(50, newExercisesDoneCount),
  );

  try {
    await setDoc(ref, {
      uid: userId,
      lessonId,
      levelNumber,
      lessonOrder,
      started: true,
      completed: currentProgress?.completed ?? false,
      exercisesDoneCount: safeExercisesCount,
      bestQuizScoreOutOf20: currentProgress?.bestQuizScoreOutOf20 ?? 0,
      updatedAt: serverTimestamp(),
    });
  } catch (err) {
    handleFirestoreError(err, OperationType.UPDATE, ref.path);
  }
}

export async function saveLessonQuizResult(params: {
  uid: string;
  lessonId: string;
  levelNumber: number;
  lessonOrder: number;
  scoreOutOf20: number;
  markCompleted: boolean;
  currentProgress?: LessonProgressRecord;
}): Promise<LessonProgressRecord> {
  const { uid, lessonId, levelNumber, lessonOrder, scoreOutOf20, markCompleted, currentProgress } =
    params;

  const ref = doc(db, 'lessonProgress', uid, 'items', lessonId);
  const nextBestScore = Math.max(
    currentProgress?.bestQuizScoreOutOf20 ?? 0,
    Math.min(20, Math.max(0, Math.round(scoreOutOf20))),
  );
  const nextCompleted = Boolean(currentProgress?.completed || markCompleted);
  const nextExercises = currentProgress?.exercisesDoneCount ?? 0;

  const payload = {
    uid,
    lessonId,
    levelNumber,
    lessonOrder,
    started: true,
    completed: nextCompleted,
    exercisesDoneCount: nextExercises,
    bestQuizScoreOutOf20: nextBestScore,
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(ref, payload);
  } catch (err) {
    handleFirestoreError(err, currentProgress ? OperationType.UPDATE : OperationType.CREATE, ref.path);
    throw err;
  }

  return {
    ...payload,
    updatedAt: new Date(),
  };
}

export async function submitLevelExamAttempt(params: {
  userId: string;
  levelNumber: number;
  correctCount: number;
  totalQuestions: number;
  passingThreshold: number;
  weakDomains: string[];
}): Promise<ExamAttemptRecord> {
  const { userId, levelNumber, correctCount, totalQuestions, passingThreshold, weakDomains } =
    params;

  const scoreOutOf20 = Math.round((correctCount / Math.max(1, totalQuestions)) * 20);
  const passed = scoreOutOf20 >= passingThreshold;

  const attemptPayload = {
    userId,
    type: 'niveau' as const,
    levelNumber,
    scoreOutOf20,
    correctCount,
    totalQuestions,
    passingThreshold,
    passed,
    weakDomains: weakDomains.slice(0, 10),
    submittedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'examAttempts'), attemptPayload);

  // Déblocage sécurisé du niveau suivant vérifié côté Firestore (get() sur la tentative réussie)
  if (passed && levelNumber < 6) {
    const nextLevel = levelNumber + 1;
    const unlockRef = doc(db, 'levelUnlocks', userId, 'levels', `level_${nextLevel}`);
    try {
      await setDoc(unlockRef, {
        uid: userId,
        levelNumber: nextLevel,
        unlockAttemptId: docRef.id,
        unlockedAt: serverTimestamp(),
      });
    } catch (err) {
      // Si déjà débloqué par une tentative précédente, ignore proprement l'erreur update
      console.warn('Niveau déjà débloqué ou en attente de sync :', err);
    }
  }

  return {
    id: docRef.id,
    ...attemptPayload,
    submittedAt: new Date(),
  };
}

// ---- Actions Administrateur (protégées côté serveur par isAdmin() dans firestore.rules) ----
export async function adminSaveExamConfig(params: {
  adminUid: string;
  levelNumber: number;
  passingScore: number;
  coinReward: number;
}): Promise<void> {
  const { adminUid, levelNumber, passingScore, coinReward } = params;
  const ref = doc(db, 'examConfigs', `level_${levelNumber}`);
  await setDoc(ref, {
    levelNumber,
    passingScore: Math.min(20, Math.max(10, Math.round(passingScore))),
    coinReward: Math.min(5000, Math.max(0, Math.round(coinReward))),
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  });
}

export async function adminSaveLessonValidation(params: {
  lessonId: string;
  levelNumber: number;
  order: number;
  title: string;
  status: LinguisticValidationStatus;
  validatorName: string | null;
}): Promise<void> {
  const { lessonId, levelNumber, order, title, status, validatorName } = params;
  const ref = doc(db, 'curriculumLessons', lessonId);
  await setDoc(ref, {
    lessonId,
    levelNumber,
    order,
    title,
    validationStatus: status,
    validatorName: status === 'valide' || status === 'publie' ? validatorName : null,
    validatedAt:
      status === 'valide' || status === 'publie' ? new Date().toISOString().slice(0, 10) : null,
    updatedAt: serverTimestamp(),
  });
}
