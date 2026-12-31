import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { BRAND } from '../constants/brand';
import { ALL_LESSONS } from '../data/lessons';
import { db } from '../lib/firebase';
import type {
  AdminAuditLogRecord,
  CertificateRecord,
  CurriculumLessonOverrideDoc,
  ExamAttemptRecord,
  FinalExamAttemptRecord,
  LessonProgressRecord,
  LinguisticValidationStatus,
  PlatformSettingsDoc,
  SimulationAttemptRecord,
  SimulationOverrideDoc,
  TranslationValidationEntry,
  UserProfile,
  VideoCatalogItem,
  VideoPurchaseRecord,
  WalletTransactionRecord,
} from '../types/models';

export const DEFAULT_PLATFORM_SETTINGS: PlatformSettingsDoc = {
  id: 'default',
  platformName: BRAND.name,
  slogan: BRAND.slogan,
  logoUrl: null,
  logoStoragePath: null,
  contactName: BRAND.founder.fullName,
  contactTitle: BRAND.founder.title,
  contactWhatsapp: BRAND.founder.whatsappNumber,
  contactEmail: BRAND.officialAdminHintEmail,
  publishNewByDefault: true,
  notificationsEnabled: true,
  maintenanceMode: false,
  maintenanceMessage:
    'La plateforme est momentanément en maintenance pour amélioration. Merci de revenir dans quelques instants.',
};

async function logAdminAction(
  adminUid: string,
  targetUid: string,
  action: AdminAuditLogRecord['action'],
  details: string,
): Promise<void> {
  await addDoc(collection(db, 'adminAuditLogs'), {
    adminUid,
    targetUid,
    action,
    details: details.slice(0, 350),
    createdAt: serverTimestamp(),
  });
}

// ---- Paramètres généraux de la plateforme ----
export async function fetchPlatformSettings(): Promise<PlatformSettingsDoc> {
  try {
    const snap = await getDoc(doc(db, 'platformSettings', 'default'));
    if (snap.exists()) {
      return {
        ...DEFAULT_PLATFORM_SETTINGS,
        ...(snap.data() as Partial<PlatformSettingsDoc>),
        id: 'default',
      };
    }
  } catch {
    // Fallback par défaut
  }
  return DEFAULT_PLATFORM_SETTINGS;
}

export async function adminSavePlatformSettings(
  adminUid: string,
  next: Omit<PlatformSettingsDoc, 'id' | 'updatedBy' | 'updatedAt'>,
): Promise<void> {
  await setDoc(doc(db, 'platformSettings', 'default'), {
    id: 'default',
    platformName: next.platformName.trim() || BRAND.name,
    slogan: next.slogan.trim() || BRAND.slogan,
    logoUrl: next.logoUrl || null,
    logoStoragePath: next.logoStoragePath || null,
    contactName: next.contactName.trim() || BRAND.founder.fullName,
    contactTitle: next.contactTitle.trim() || BRAND.founder.title,
    contactWhatsapp: next.contactWhatsapp.trim() || BRAND.founder.whatsappNumber,
    contactEmail: next.contactEmail.trim(),
    publishNewByDefault: Boolean(next.publishNewByDefault),
    notificationsEnabled: Boolean(next.notificationsEnabled),
    maintenanceMode: Boolean(next.maintenanceMode),
    maintenanceMessage: next.maintenanceMessage.trim(),
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  });

  await logAdminAction(
    adminUid,
    adminUid,
    'platform_settings_update',
    `Mise à jour paramètres plateforme (« ${next.platformName} », maintenance : ${next.maintenanceMode ? 'OUI' : 'NON'}).`,
  );
}

// ---- Gestion des apprenants : suspension & dossier complet ----
export async function adminToggleUserSuspension(params: {
  adminUid: string;
  targetUid: string;
  targetName: string;
  suspended: boolean;
  reason?: string;
}): Promise<void> {
  const { adminUid, targetUid, targetName, suspended, reason } = params;
  if (adminUid === targetUid) {
    throw new Error('Impossible de suspendre votre propre compte administrateur.');
  }
  await updateDoc(doc(db, 'users', targetUid), {
    suspended,
    updatedAt: serverTimestamp(),
  });
  await logAdminAction(
    adminUid,
    targetUid,
    suspended ? 'account_suspend' : 'account_reactivate',
    `Compte ${suspended ? 'suspendu' : 'réactivé'} : ${targetName}${reason ? ` — Motif : ${reason}` : ''}`,
  );
  await setDoc(doc(db, 'userNotifications', `notif_susp_${Date.now()}_${targetUid.slice(0, 6)}`), {
    userId: targetUid,
    title: suspended ? 'Compte suspendu' : 'Compte réactivé',
    message: suspended
      ? `Votre compte a été suspendu par l’administration${reason ? ` : ${reason}` : ''}.`
      : 'Votre compte a été réactivé. Vous pouvez reprendre votre apprentissage.',
    read: false,
    createdAt: serverTimestamp(),
  });
}

export interface LearnerInspectionData {
  lessonProgress: LessonProgressRecord[];
  examAttempts: ExamAttemptRecord[];
  simulationAttempts: SimulationAttemptRecord[];
  finalExamAttempts: FinalExamAttemptRecord[];
  videoPurchases: VideoPurchaseRecord[];
  transactions: WalletTransactionRecord[];
  certificates: CertificateRecord[];
}

export async function adminFetchLearnerDetails(targetUid: string): Promise<LearnerInspectionData> {
  const [progSnap, examSnap, simSnap, finalSnap, purchSnap, txSnap, certSnap] = await Promise.all([
    getDocs(query(collection(db, 'lessonProgress', targetUid, 'items'), limit(60))).catch(() => null),
    getDocs(query(collection(db, 'examAttempts'), where('userId', '==', targetUid), limit(50))).catch(() => null),
    getDocs(query(collection(db, 'simulationAttempts'), where('userId', '==', targetUid), limit(50))).catch(() => null),
    getDocs(query(collection(db, 'finalExamAttempts'), where('userId', '==', targetUid), limit(30))).catch(() => null),
    getDocs(query(collection(db, 'videoPurchases'), where('userId', '==', targetUid), limit(50))).catch(() => null),
    getDocs(query(collection(db, 'walletTransactions'), where('userId', '==', targetUid), limit(50))).catch(() => null),
    getDocs(query(collection(db, 'certificates'), where('userId', '==', targetUid), limit(10))).catch(() => null),
  ]);

  return {
    lessonProgress: progSnap?.docs.map((d) => d.data() as LessonProgressRecord) ?? [],
    examAttempts:
      examSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ExamAttemptRecord, 'id'>) })) ?? [],
    simulationAttempts:
      simSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SimulationAttemptRecord, 'id'>) })) ?? [],
    finalExamAttempts:
      finalSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FinalExamAttemptRecord, 'id'>) })) ?? [],
    videoPurchases:
      purchSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VideoPurchaseRecord, 'id'>) })) ?? [],
    transactions:
      txSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<WalletTransactionRecord, 'id'>) })) ?? [],
    certificates:
      certSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CertificateRecord, 'id'>) })) ?? [],
  };
}

// ---- Gestion complète des cours & leçons (overrides + leçons personnalisées) ----
export async function fetchAllLessonOverrides(): Promise<Record<string, CurriculumLessonOverrideDoc>> {
  const map: Record<string, CurriculumLessonOverrideDoc> = {};
  try {
    const snap = await getDocs(query(collection(db, 'curriculumLessons'), limit(200)));
    snap.forEach((d) => {
      const data = d.data() as CurriculumLessonOverrideDoc;
      if (data.lessonId) map[data.lessonId] = data;
    });
  } catch {
    // fallback vide
  }
  return map;
}

export async function adminSaveFullLessonOverride(
  adminUid: string,
  docData: CurriculumLessonOverrideDoc,
): Promise<void> {
  const cleanId = docData.lessonId.replace(/[^a-zA-Z0-9_-]/g, '_');
  await setDoc(
    doc(db, 'curriculumLessons', cleanId),
    {
      ...docData,
      lessonId: cleanId,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );

  await logAdminAction(
    adminUid,
    adminUid,
    'lesson_save',
    `Leçon enregistrée (${cleanId}) : « ${docData.title} » (publiée : ${docData.published !== false ? 'OUI' : 'NON'}, statut : ${docData.validationStatus}).`,
  );
}

export async function adminDeleteLessonOverride(
  adminUid: string,
  lessonId: string,
  title: string,
  isCustom: boolean,
): Promise<void> {
  if (isCustom) {
    await deleteDoc(doc(db, 'curriculumLessons', lessonId));
  } else {
    // Masque proprement une leçon intégrée sans perdre la référence
    await setDoc(
      doc(db, 'curriculumLessons', lessonId),
      {
        lessonId,
        deleted: true,
        published: false,
        updatedBy: adminUid,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  }
  await logAdminAction(
    adminUid,
    adminUid,
    'lesson_delete',
    `Suppression leçon ${lessonId} (« ${title} »).`,
  );
}

export async function adminReorderLessons(
  adminUid: string,
  lessonA: { lessonId: string; levelNumber: number; order: number; title: string },
  lessonB: { lessonId: string; levelNumber: number; order: number; title: string },
): Promise<void> {
  await Promise.all([
    setDoc(
      doc(db, 'curriculumLessons', lessonA.lessonId),
      {
        lessonId: lessonA.lessonId,
        levelNumber: lessonA.levelNumber,
        order: lessonB.order,
        title: lessonA.title,
        updatedBy: adminUid,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    ),
    setDoc(
      doc(db, 'curriculumLessons', lessonB.lessonId),
      {
        lessonId: lessonB.lessonId,
        levelNumber: lessonB.levelNumber,
        order: lessonA.order,
        title: lessonB.title,
        updatedBy: adminUid,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    ),
  ]);
  await logAdminAction(
    adminUid,
    adminUid,
    'lesson_reorder',
    `Réorganisation : ${lessonA.lessonId} ↔ ${lessonB.lessonId} (Niveau ${lessonA.levelNumber}).`,
  );
}

// ---- Gestion des simulations (overrides) ----
export async function fetchAllSimulationOverrides(): Promise<Record<string, SimulationOverrideDoc>> {
  const map: Record<string, SimulationOverrideDoc> = {};
  try {
    const snap = await getDocs(query(collection(db, 'simulationConfigs'), limit(100)));
    snap.forEach((d) => {
      const data = d.data() as SimulationOverrideDoc;
      if (data.simId) map[data.simId] = data;
    });
  } catch {
    // fallback vide
  }
  return map;
}

export async function adminSaveSimulationOverride(
  adminUid: string,
  data: SimulationOverrideDoc,
): Promise<void> {
  await setDoc(
    doc(db, 'simulationConfigs', data.simId),
    {
      ...data,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );
  await logAdminAction(
    adminUid,
    adminUid,
    'simulation_update',
    `Simulation ${data.simId} mise à jour (statut : ${data.validationStatus}, publiée : ${data.published !== false ? 'OUI' : 'NON'}).`,
  );
}

// ---- Validation linguistique centralisée du haoussa nigérien ----
export async function fetchTranslationValidationEntries(): Promise<TranslationValidationEntry[]> {
  try {
    const snap = await getDocs(query(collection(db, 'translationEntries'), limit(250)));
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<TranslationValidationEntry, 'id'>),
    }));
  } catch {
    return [];
  }
}

export async function adminSaveTranslationValidationEntry(
  adminUid: string,
  entry: Omit<TranslationValidationEntry, 'updatedBy' | 'updatedAt'>,
): Promise<void> {
  const cleanId = entry.id.replace(/[^a-zA-Z0-9_-]/g, '_');
  const validatedAt =
    entry.status === 'valide' || entry.status === 'publie'
      ? entry.validatedAt || new Date().toISOString().slice(0, 10)
      : null;

  await setDoc(
    doc(db, 'translationEntries', cleanId),
    {
      ...entry,
      id: cleanId,
      validatedAt,
      updatedBy: adminUid,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  );

  if (entry.scope === 'lecon') {
    await setDoc(
      doc(db, 'curriculumLessons', entry.refId),
      {
        lessonId: entry.refId,
        validationStatus: entry.status,
        validatorName: entry.validatorName || null,
        validatorNotes: entry.notes || null,
        validatedAt,
        updatedBy: adminUid,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
  }

  await logAdminAction(
    adminUid,
    adminUid,
    'validation_update',
    `Validation linguistique (${cleanId}) → ${entry.status}${entry.validatorName ? ` par ${entry.validatorName}` : ''}.`,
  );
}

export function buildDefaultValidationRows(): TranslationValidationEntry[] {
  return ALL_LESSONS.map((l) => ({
    id: `lesson_${l.id}`,
    scope: 'lecon',
    refId: l.id,
    label: `N${l.levelNumber}·L${l.order} — ${l.title}`,
    french: l.vocabulary[0]?.french ?? l.title,
    hausa: l.vocabulary[0]?.hausa ?? '',
    phonetic: l.vocabulary[0]?.phonetic ?? '',
    audioUrl: l.vocabulary[0]?.audio.maleUrl ?? null,
    status: l.validation.status as LinguisticValidationStatus,
    validatorName: l.validation.validatorName,
    notes: '',
    validatedAt: l.validation.validatedAt,
  }));
}

// ---- Gestion des vidéos (suppression) ----
export async function adminDeleteVideoCatalogItem(
  adminUid: string,
  video: VideoCatalogItem,
): Promise<void> {
  await deleteDoc(doc(db, 'videoCatalog', video.id));
  await logAdminAction(
    adminUid,
    adminUid,
    'video_delete',
    `Vidéo supprimée du catalogue : ${video.id} (« ${video.title} »).`,
  );
}

// ---- Listes globales pour attestations & achats vidéo ----
export async function adminFetchAllCertificates(): Promise<CertificateRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'certificates'), limit(200)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CertificateRecord, 'id'>) }));
  } catch {
    return [];
  }
}

export async function adminFetchAllVideoPurchases(): Promise<VideoPurchaseRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'videoPurchases'), limit(300)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VideoPurchaseRecord, 'id'>) }));
  } catch {
    return [];
  }
}

// ---- Statistiques 100 % réelles (aucune donnée fictive) ----
export type StatsPeriod = 'all' | '30d' | '7d' | 'today';

export interface RealPlatformStats {
  period: StatsPeriod;
  totalUsers: number;
  activeUsers: number;
  averageCourseProgressPercent: number | null;
  totalCompletedLessons: number;
  totalLevelExamsTaken: number;
  totalLevelExamsPassed: number;
  averageExamScoreOutOf20: number | null;
  totalSimulationsTaken: number;
  totalSimulationsPassed: number;
  totalVideosPurchased: number;
  totalCoinsDistributed: number;
  totalTransactions: number;
  totalFinalExamsPassed: number;
  totalCertificatesIssued: number;
  totalBlueBadges: number;
  totalHonorBadges: number;
  recentTransactions: WalletTransactionRecord[];
}

function toMs(val: unknown): number {
  if (!val) return 0;
  if (typeof val === 'object' && 'toMillis' in val && typeof (val as { toMillis: () => number }).toMillis === 'function') {
    return (val as { toMillis: () => number }).toMillis();
  }
  if (val instanceof Date) return val.getTime();
  return 0;
}

function cutoffMs(period: StatsPeriod): number {
  const now = Date.now();
  if (period === 'today') return now - 24 * 60 * 60 * 1000;
  if (period === '7d') return now - 7 * 24 * 60 * 60 * 1000;
  if (period === '30d') return now - 30 * 24 * 60 * 60 * 1000;
  return 0;
}

export async function adminComputeRealStats(period: StatsPeriod): Promise<RealPlatformStats> {
  const since = cutoffMs(period);
  const inPeriod = (ts: unknown) => period === 'all' || toMs(ts) >= since;

  const [usersSnap, examsSnap, simsSnap, finalsSnap, purchSnap, txSnap, certSnap] = await Promise.all([
    getDocs(query(collection(db, 'users'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'examAttempts'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'simulationAttempts'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'finalExamAttempts'), limit(300))).catch(() => null),
    getDocs(query(collection(db, 'videoPurchases'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'walletTransactions'), limit(500))).catch(() => null),
    getDocs(query(collection(db, 'certificates'), limit(300))).catch(() => null),
  ]);

  const users = usersSnap?.docs.map((d) => d.data() as UserProfile) ?? [];
  const exams = (examsSnap?.docs.map((d) => d.data() as ExamAttemptRecord) ?? []).filter((e) =>
    inPeriod(e.submittedAt),
  );
  const sims = (simsSnap?.docs.map((d) => d.data() as SimulationAttemptRecord) ?? []).filter((s) =>
    inPeriod(s.submittedAt),
  );
  const finals = (finalsSnap?.docs.map((d) => d.data() as FinalExamAttemptRecord) ?? []).filter((f) =>
    inPeriod(f.submittedAt),
  );
  const purchases = (purchSnap?.docs.map((d) => d.data() as VideoPurchaseRecord) ?? []).filter((p) =>
    inPeriod(p.purchasedAt),
  );
  const transactions = (
    txSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<WalletTransactionRecord, 'id'>) })) ?? []
  ).filter((t) => inPeriod(t.createdAt));
  const certificates = (certSnap?.docs.map((d) => d.data() as CertificateRecord) ?? []).filter((c) =>
    inPeriod(c.createdAt),
  );

  const activeUsers = users.filter((u) => {
    if (period === 'all') {
      return (
        u.completedLessonsCount > 0 ||
        u.passedLevelExamsCount > 0 ||
        u.completedSimulationsCount > 0
      );
    }
    return toMs(u.updatedAt) >= since;
  }).length;

  const avgProgress =
    users.length > 0
      ? Math.round(users.reduce((acc, u) => acc + (u.progressPercent ?? 0), 0) / users.length)
      : null;

  const totalCompletedLessons = users.reduce((acc, u) => acc + (u.completedLessonsCount ?? 0), 0);
  const avgExamScore =
    exams.length > 0
      ? Math.round((exams.reduce((acc, e) => acc + e.scoreOutOf20, 0) / exams.length) * 10) / 10
      : null;

  const totalCoinsDistributed = transactions
    .filter((t) => t.type === 'distribution_in' && t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  return {
    period,
    totalUsers: users.length,
    activeUsers,
    averageCourseProgressPercent: avgProgress,
    totalCompletedLessons,
    totalLevelExamsTaken: exams.length,
    totalLevelExamsPassed: exams.filter((e) => e.passed).length,
    averageExamScoreOutOf20: avgExamScore,
    totalSimulationsTaken: sims.length,
    totalSimulationsPassed: sims.filter((s) => s.passed).length,
    totalVideosPurchased: purchases.length,
    totalCoinsDistributed,
    totalTransactions: transactions.length,
    totalFinalExamsPassed: finals.filter((f) => f.passed).length,
    totalCertificatesIssued: certificates.length,
    totalBlueBadges: users.filter((u) => u.verified).length,
    totalHonorBadges: users.filter((u) => u.honorBadgeAwarded).length,
    recentTransactions: transactions
      .sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt))
      .slice(0, 20),
  };
}
