import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import { DEFAULT_VIDEO_CATALOG } from '../data/videos';
import { db } from '../lib/firebase';
import type {
  AdminAuditLogRecord,
  CertificateRecord,
  FinalExamAttemptRecord,
  RewardConfigDoc,
  SimulationAttemptRecord,
  SimulationDifficulty,
  SimulationEvaluationBreakdown,
  UserNotificationRecord,
  UserProfile,
  VideoCatalogItem,
  VideoPurchaseRecord,
  WalletTransactionRecord,
} from '../types/models';
import { computeMention, generateVerificationCode } from './pdfCertificateService';

export const ADMIN_INITIAL_COINS = 1_000_000;

export const DEFAULT_REWARD_CONFIG: RewardConfigDoc = {
  id: 'default',
  lessonCompleted: 10,
  exerciseCompleted: 15,
  levelExamPassed: 25,
  levelCompleted: 100,
  simulationCompleted: 50,
  finalExamPassed: 1000,
  level30BlueBadge: 100,
};

function txId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 9);
  return `${prefix}_${Date.now()}_${rand}`;
}

function sortByTimeDesc<T extends { createdAt?: unknown; submittedAt?: unknown; purchasedAt?: unknown }>(
  items: T[],
): T[] {
  const ms = (v: unknown): number => {
    if (!v) return 0;
    if (typeof v === 'object' && 'toMillis' in v && typeof (v as { toMillis: () => number }).toMillis === 'function') {
      return (v as { toMillis: () => number }).toMillis();
    }
    if (v instanceof Date) return v.getTime();
    return 0;
  };
  return [...items].sort(
    (a, b) =>
      ms(b.createdAt ?? b.submittedAt ?? b.purchasedAt) -
      ms(a.createdAt ?? a.submittedAt ?? a.purchasedAt),
  );
}

/**
 * Niveau d'assiduité réel calculé uniquement à partir d'actions validées dans Firestore.
 * Atteint le niveau 30 après une progression soutenue (déclenche le badge bleu + 100 pièces une seule fois).
 */
export function computeAssiduityLevel(stats: {
  completedLessons: number;
  passedLevelExams: number;
  completedSimulations: number;
  finalExamPassed?: boolean;
}): { level: number; totalXp: number; nextLevelXp: number } {
  const totalXp =
    stats.completedLessons * 150 +
    stats.passedLevelExams * 350 +
    stats.completedSimulations * 200 +
    (stats.finalExamPassed ? 1000 : 0);
  const level = 1 + Math.floor(totalXp / 300);
  const nextLevelXp = level * 300;
  return { level, totalXp, nextLevelXp };
}

/**
 * Crédit initial UNIQUE de 1 000 000 de pièces pour le compte administrateur officiel + badge bleu actif.
 * Ne crédite jamais une deuxième fois lors d'une reconnexion.
 */
export async function ensureAdminInitialGrant(uid: string): Promise<{
  credited: boolean;
  newBalance?: number;
}> {
  const userRef = doc(db, 'users', uid);
  const initTxRef = doc(db, 'walletTransactions', `admin_init_${uid}`);

  try {
    return await runTransaction(db, async (transaction) => {
      const [userSnap, initSnap] = await Promise.all([
        transaction.get(userRef),
        transaction.get(initTxRef),
      ]);

      if (!userSnap.exists() || initSnap.exists()) {
        return { credited: false };
      }

      const userData = userSnap.data() as UserProfile;
      const newBalance = (userData.coins ?? 0) + ADMIN_INITIAL_COINS;

      transaction.update(userRef, {
        coins: newBalance,
        role: 'ADMINISTRATEUR',
        verified: true,
        updatedAt: serverTimestamp(),
      });

      transaction.set(initTxRef, {
        userId: uid,
        type: 'admin_init',
        amount: ADMIN_INITIAL_COINS,
        balanceAfter: newBalance,
        reason: 'Crédit initial officiel du compte administrateur (1 000 000 pièces)',
        adminUid: uid,
        createdAt: serverTimestamp(),
      });

      transaction.set(doc(db, 'userNotifications', `notif_admin_init_${uid}`), {
        userId: uid,
        title: 'Compte administrateur initialisé',
        message:
          'Votre solde initial de 1 000 000 de pièces et votre badge bleu officiel sont actifs.',
        read: false,
        createdAt: serverTimestamp(),
      });

      return { credited: true, newBalance };
    });
  } catch (err) {
    console.warn('Initialisation crédit admin ignorée ou déjà effectuée :', err);
    return { credited: false };
  }
}

export async function fetchRewardConfig(): Promise<RewardConfigDoc> {
  try {
    const snap = await getDocs(query(collection(db, 'rewardConfigs'), limit(5)));
    const found = snap.docs.find((d) => d.id === 'default');
    if (found) {
      return { ...DEFAULT_REWARD_CONFIG, ...(found.data() as Partial<RewardConfigDoc>), id: 'default' };
    }
  } catch {
    // Fallback par défaut
  }
  return DEFAULT_REWARD_CONFIG;
}

export async function adminSaveRewardConfig(
  adminUid: string,
  config: Omit<RewardConfigDoc, 'id' | 'updatedBy' | 'updatedAt'>,
): Promise<void> {
  const ref = doc(db, 'rewardConfigs', 'default');
  await setDoc(ref, {
    id: 'default',
    lessonCompleted: Math.max(0, Math.round(config.lessonCompleted)),
    exerciseCompleted: Math.max(0, Math.round(config.exerciseCompleted)),
    levelExamPassed: Math.max(0, Math.round(config.levelExamPassed)),
    levelCompleted: Math.max(0, Math.round(config.levelCompleted)),
    simulationCompleted: Math.max(0, Math.round(config.simulationCompleted)),
    finalExamPassed: Math.max(0, Math.round(config.finalExamPassed)),
    level30BlueBadge: Math.max(0, Math.round(config.level30BlueBadge)),
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'adminAuditLogs'), {
    adminUid,
    targetUid: adminUid,
    action: 'reward_config_update',
    details: `Mise à jour du barème : leçon ${config.lessonCompleted}, exercice ${config.exerciseCompleted}, examen ${config.levelExamPassed}, niveau ${config.levelCompleted}, sim ${config.simulationCompleted}, final ${config.finalExamPassed}.`,
    createdAt: serverTimestamp(),
  } satisfies AdminAuditLogRecord);
}

/**
 * Attribution atomique et idempotente d'une récompense automatique (une seule fois par action éligible).
 */
export async function claimAutoReward(params: {
  userId: string;
  rewardType:
    | 'lesson'
    | 'exercise'
    | 'level_exam'
    | 'level_complete'
    | 'simulation'
    | 'final_exam'
    | 'blue_badge_30';
  rewardKey: string;
  reason: string;
  extraUserUpdates?: Record<string, unknown>;
}): Promise<{ granted: boolean; amount: number; newBalance?: number }> {
  const { userId, rewardType, rewardKey, reason, extraUserUpdates } = params;
  const safeKey = rewardKey.replace(/[^a-zA-Z0-9_-]/g, '_');
  const claimId = `${userId}_${safeKey}`;
  const claimRef = doc(db, 'rewardClaims', claimId);
  const userRef = doc(db, 'users', userId);
  const configRef = doc(db, 'rewardConfigs', 'default');

  try {
    return await runTransaction(db, async (transaction) => {
      const [claimSnap, userSnap, configSnap] = await Promise.all([
        transaction.get(claimRef),
        transaction.get(userRef),
        transaction.get(configRef),
      ]);

      if (!userSnap.exists() || claimSnap.exists()) {
        return { granted: false, amount: 0 };
      }

      const cfg = configSnap.exists()
        ? { ...DEFAULT_REWARD_CONFIG, ...(configSnap.data() as Partial<RewardConfigDoc>) }
        : DEFAULT_REWARD_CONFIG;

      const amount =
        rewardType === 'lesson'
          ? cfg.lessonCompleted
          : rewardType === 'exercise'
            ? cfg.exerciseCompleted
            : rewardType === 'level_exam'
              ? cfg.levelExamPassed
              : rewardType === 'level_complete'
                ? cfg.levelCompleted
                : rewardType === 'simulation'
                  ? cfg.simulationCompleted
                  : rewardType === 'final_exam'
                    ? cfg.finalExamPassed
                    : cfg.level30BlueBadge;

      const currentData = userSnap.data() as UserProfile;
      const newBalance = (currentData.coins ?? 0) + amount;

      transaction.set(claimRef, {
        userId,
        rewardType,
        rewardKey: safeKey,
        amount,
        claimedAt: serverTimestamp(),
      });

      transaction.update(userRef, {
        ...(extraUserUpdates ?? {}),
        coins: newBalance,
        lastTxId: claimId,
        updatedAt: serverTimestamp(),
      });

      transaction.set(doc(db, 'walletTransactions', `rew_${claimId}`), {
        userId,
        type: 'reward_auto',
        amount,
        balanceAfter: newBalance,
        reason: reason.slice(0, 280),
        rewardKey: safeKey,
        createdAt: serverTimestamp(),
      });

      return { granted: true, amount, newBalance };
    });
  } catch (err) {
    console.warn('Récompense déjà réclamée ou hors-ligne :', err);
    return { granted: false, amount: 0 };
  }
}

export async function syncUserProgressCounters(
  userId: string,
  counters: {
    currentLevel: number;
    progressPercent: number;
    completedLessonsCount: number;
    passedLevelExamsCount: number;
    completedSimulationsCount: number;
  },
): Promise<void> {
  const userRef = doc(db, 'users', userId);
  try {
    await runTransaction(db, async (transaction) => {
      const snap = await transaction.get(userRef);
      if (!snap.exists()) return;
      const u = snap.data() as UserProfile;
      const next = {
        currentLevel: Math.max(u.currentLevel ?? 1, Math.min(6, counters.currentLevel)),
        progressPercent: Math.max(u.progressPercent ?? 0, Math.min(100, counters.progressPercent)),
        completedLessonsCount: Math.max(
          u.completedLessonsCount ?? 0,
          Math.min(48, counters.completedLessonsCount),
        ),
        passedLevelExamsCount: Math.max(
          u.passedLevelExamsCount ?? 0,
          Math.min(6, counters.passedLevelExamsCount),
        ),
        completedSimulationsCount: Math.max(
          u.completedSimulationsCount ?? 0,
          counters.completedSimulationsCount,
        ),
      };
      if (
        next.currentLevel !== u.currentLevel ||
        next.progressPercent !== u.progressPercent ||
        next.completedLessonsCount !== u.completedLessonsCount ||
        next.passedLevelExamsCount !== u.passedLevelExamsCount ||
        next.completedSimulationsCount !== u.completedSimulationsCount
      ) {
        transaction.update(userRef, {
          ...next,
          updatedAt: serverTimestamp(),
        });
      }
    });
  } catch {
    // Synchronisation best effort
  }
}

// ---- Vidéothèque & achats atomiques ----
export async function fetchVideoCatalog(): Promise<VideoCatalogItem[]> {
  try {
    const snap = await getDocs(query(collection(db, 'videoCatalog'), limit(50)));
    if (snap.empty) return DEFAULT_VIDEO_CATALOG;
    const overrides: Record<string, Partial<VideoCatalogItem>> = {};
    snap.forEach((d) => {
      overrides[d.id] = d.data() as Partial<VideoCatalogItem>;
    });
    const merged = DEFAULT_VIDEO_CATALOG.map((item) => ({
      ...item,
      ...(overrides[item.id] ?? {}),
    }));
    // Ajoute d'éventuelles vidéos ajoutées dynamiquement par l'admin
    snap.forEach((d) => {
      if (!DEFAULT_VIDEO_CATALOG.some((base) => base.id === d.id)) {
        merged.push(d.data() as VideoCatalogItem);
      }
    });
    return merged;
  } catch {
    return DEFAULT_VIDEO_CATALOG;
  }
}

export async function adminSaveVideoCatalogItem(
  adminUid: string,
  item: VideoCatalogItem,
): Promise<void> {
  const ref = doc(db, 'videoCatalog', item.id);
  await setDoc(ref, {
    id: item.id,
    title: item.title,
    description: item.description,
    category: item.category,
    levelNumber: item.levelNumber,
    durationMinutes: item.durationMinutes,
    priceCoins: Math.max(0, Math.round(item.priceCoins)),
    thumbnailUrl: item.thumbnailUrl,
    videoUrl: item.videoUrl ?? null,
    storagePath: item.storagePath ?? null,
    thumbnailStoragePath: item.thumbnailStoragePath ?? null,
    allowDownload: Boolean(item.allowDownload),
    published: item.published !== false,
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'adminAuditLogs'), {
    adminUid,
    targetUid: adminUid,
    action: 'video_price_update',
    details: `Vidéo ${item.id} (« ${item.title} ») mise à jour : ${item.priceCoins} pièces (publiée : ${item.published !== false ? 'OUI' : 'NON'}).`,
    createdAt: serverTimestamp(),
  } satisfies AdminAuditLogRecord);
}

export async function purchaseVideoAtomic(params: {
  userId: string;
  video: VideoCatalogItem;
}): Promise<{ purchaseId: string; newBalance: number; alreadyOwned: boolean }> {
  const { userId, video } = params;
  const purchaseId = `${userId}_${video.id}`;
  const purchaseRef = doc(db, 'videoPurchases', purchaseId);
  const userRef = doc(db, 'users', userId);
  const catalogRef = doc(db, 'videoCatalog', video.id);

  return runTransaction(db, async (transaction) => {
    const [purchaseSnap, userSnap, catalogSnap] = await Promise.all([
      transaction.get(purchaseRef),
      transaction.get(userRef),
      transaction.get(catalogRef),
    ]);

    if (!userSnap.exists()) {
      throw new Error('Compte utilisateur introuvable.');
    }

    const userData = userSnap.data() as UserProfile;
    if (purchaseSnap.exists()) {
      return { purchaseId, newBalance: userData.coins ?? 0, alreadyOwned: true };
    }

    const effectivePrice = catalogSnap.exists()
      ? (catalogSnap.data() as VideoCatalogItem).priceCoins
      : video.priceCoins;

    if ((userData.coins ?? 0) < effectivePrice) {
      throw new Error(
        `Solde insuffisant (${userData.coins ?? 0} pièces disponibles pour un tarif de ${effectivePrice} pièces).`,
      );
    }

    const newBalance = (userData.coins ?? 0) - effectivePrice;

    transaction.set(purchaseRef, {
      userId,
      videoId: video.id,
      videoTitle: video.title.slice(0, 160),
      price: effectivePrice,
      purchasedAt: serverTimestamp(),
    });

    transaction.update(userRef, {
      coins: newBalance,
      lastTxId: purchaseId,
      updatedAt: serverTimestamp(),
    });

    transaction.set(doc(db, 'walletTransactions', `vid_${purchaseId}`), {
      userId,
      type: 'video_purchase',
      amount: -effectivePrice,
      balanceAfter: newBalance,
      reason: `Achat vidéo : ${video.title}`.slice(0, 280),
      videoId: video.id,
      createdAt: serverTimestamp(),
    });

    return { purchaseId, newBalance, alreadyOwned: false };
  });
}

// ---- Distribution manuelle de pièces par l'administrateur ----
export async function adminDistributeCoins(params: {
  adminUid: string;
  targetUid: string;
  targetName: string;
  amount: number;
  reason: string;
}): Promise<{ adminBalanceAfter: number; targetBalanceAfter: number }> {
  const { adminUid, targetUid, targetName, amount, reason } = params;
  const cleanAmount = Math.round(amount);
  const cleanReason = reason.trim();

  if (!Number.isFinite(cleanAmount) || cleanAmount <= 0) {
    throw new Error('Le montant doit être un nombre entier strictement positif.');
  }
  if (!cleanReason) {
    throw new Error('Le motif de la récompense est obligatoire.');
  }
  if (adminUid === targetUid) {
    throw new Error('Sélectionnez un compte apprenant bénéficiaire différent du vôtre.');
  }

  const adminRef = doc(db, 'users', adminUid);
  const targetRef = doc(db, 'users', targetUid);
  const token = txId('dist');

  return runTransaction(db, async (transaction) => {
    const [adminSnap, targetSnap] = await Promise.all([
      transaction.get(adminRef),
      transaction.get(targetRef),
    ]);

    if (!adminSnap.exists() || !targetSnap.exists()) {
      throw new Error('Compte administrateur ou apprenant introuvable.');
    }

    const adminData = adminSnap.data() as UserProfile;
    const targetData = targetSnap.data() as UserProfile;

    if ((adminData.coins ?? 0) < cleanAmount) {
      throw new Error(
        `Solde administrateur insuffisant (${adminData.coins ?? 0} pièces disponibles).`,
      );
    }

    const adminBalanceAfter = (adminData.coins ?? 0) - cleanAmount;
    const targetBalanceAfter = (targetData.coins ?? 0) + cleanAmount;

    transaction.update(adminRef, {
      coins: adminBalanceAfter,
      updatedAt: serverTimestamp(),
    });

    transaction.update(targetRef, {
      coins: targetBalanceAfter,
      updatedAt: serverTimestamp(),
    });

    transaction.set(doc(db, 'walletTransactions', `${token}_out`), {
      userId: adminUid,
      type: 'distribution_out',
      amount: -cleanAmount,
      balanceAfter: adminBalanceAfter,
      reason: `Distribution à ${targetName} : ${cleanReason}`.slice(0, 280),
      counterpartyUid: targetUid,
      adminUid,
      createdAt: serverTimestamp(),
    });

    transaction.set(doc(db, 'walletTransactions', `${token}_in`), {
      userId: targetUid,
      type: 'distribution_in',
      amount: cleanAmount,
      balanceAfter: targetBalanceAfter,
      reason: `Récompense administrateur : ${cleanReason}`.slice(0, 280),
      counterpartyUid: adminUid,
      adminUid,
      createdAt: serverTimestamp(),
    });

    transaction.set(doc(db, 'userNotifications', `notif_${token}`), {
      userId: targetUid,
      title: `+${cleanAmount} pièces reçues !`,
      message: `L’administrateur vous a attribué ${cleanAmount} pièces. Motif : ${cleanReason}.`,
      read: false,
      createdAt: serverTimestamp(),
    });

    transaction.set(doc(db, 'adminAuditLogs', `log_${token}`), {
      adminUid,
      targetUid,
      action: 'coin_distribution',
      details: `${cleanAmount} pièces attribuées à ${targetName} — Motif : ${cleanReason}`,
      createdAt: serverTimestamp(),
    });

    return { adminBalanceAfter, targetBalanceAfter };
  });
}

// ---- Contrôle du badge bleu de vérification (indépendant du niveau) ----
export async function adminToggleBlueBadge(params: {
  adminUid: string;
  targetUid: string;
  targetName: string;
  verified: boolean;
}): Promise<void> {
  const { adminUid, targetUid, targetName, verified } = params;
  const userRef = doc(db, 'users', targetUid);
  const token = txId('badge');

  await runTransaction(db, async (transaction) => {
    const snap = await transaction.get(userRef);
    if (!snap.exists()) throw new Error('Utilisateur introuvable.');
    transaction.update(userRef, {
      verified,
      updatedAt: serverTimestamp(),
    });
    transaction.set(doc(db, 'adminAuditLogs', `log_${token}`), {
      adminUid,
      targetUid,
      action: verified ? 'badge_on' : 'badge_off',
      details: `Badge bleu ${verified ? 'activé' : 'désactivé'} pour ${targetName}.`,
      createdAt: serverTimestamp(),
    });
    if (adminUid !== targetUid) {
      transaction.set(doc(db, 'userNotifications', `notif_${token}`), {
        userId: targetUid,
        title: verified ? 'Badge bleu activé' : 'Badge bleu désactivé',
        message: verified
          ? 'Votre badge bleu de vérification est désormais actif sur votre profil DR BALO.'
          : 'Votre badge bleu de vérification a été retiré par l’administration.',
        read: false,
        createdAt: serverTimestamp(),
      });
    }
  });
}

// ---- Simulations cliniques ----
export async function recordSimulationAttempt(params: {
  userId: string;
  caseId: string;
  levelNumber: number;
  difficulty: SimulationDifficulty;
  scoreOutOf20: number;
  breakdown: SimulationEvaluationBreakdown;
  strengths: string[];
  improvements: string[];
  totalUniqueCompletedSims: number;
}): Promise<{ attempt: SimulationAttemptRecord; coinsEarned: number }> {
  const passed = params.scoreOutOf20 >= 12;
  let coinsEarned = 0;

  if (passed) {
    const reward = await claimAutoReward({
      userId: params.userId,
      rewardType: 'simulation',
      rewardKey: `sim_${params.caseId}`,
      reason: `Simulation clinique terminée : ${params.caseId}`,
      extraUserUpdates: {
        completedSimulationsCount: params.totalUniqueCompletedSims,
      },
    });
    coinsEarned = reward.amount;
  }

  const attemptPayload = {
    userId: params.userId,
    caseId: params.caseId,
    levelNumber: params.levelNumber,
    difficulty: params.difficulty,
    scoreOutOf20: Math.min(20, Math.max(0, Math.round(params.scoreOutOf20))),
    passed,
    breakdown: params.breakdown,
    strengths: params.strengths.slice(0, 6),
    improvements: params.improvements.slice(0, 6),
    coinsEarned,
    submittedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'simulationAttempts'), attemptPayload);
  return {
    attempt: { id: docRef.id, ...attemptPayload, submittedAt: new Date() },
    coinsEarned,
  };
}

// ---- Examen clinique final & attestation ----
export async function submitFinalExamAttempt(params: {
  userId: string;
  learnerFullName: string;
  caseId: string;
  caseTitle: string;
  correctCount: number;
  totalQuestions: number;
  weakCompetencies: string[];
}): Promise<{
  attempt: FinalExamAttemptRecord;
  certificate: CertificateRecord | null;
  coinsAwarded: number;
}> {
  const scoreOutOf20 = Math.round((params.correctCount / Math.max(1, params.totalQuestions)) * 20);
  const passed = scoreOutOf20 >= 15;
  let certificate: CertificateRecord | null = null;
  let coinsAwarded = 0;
  let certCode: string | null = null;

  if (passed) {
    const certRef = doc(db, 'certificates', `${params.userId}_final`);
    const existingCertsSnap = await getDocs(
      query(collection(db, 'certificates'), where('userId', '==', params.userId), limit(5)),
    ).catch(() => null);

    const existingFinal = existingCertsSnap?.docs.find((d) => d.id === `${params.userId}_final`);
    if (existingFinal) {
      certificate = existingFinal.data() as CertificateRecord;
      certCode = certificate.verificationCode;
    } else {
      certCode = generateVerificationCode();
      const issuedAt = new Date().toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });
      const newCert: CertificateRecord = {
        id: `${params.userId}_final`,
        userId: params.userId,
        learnerFullName: params.learnerFullName.trim() || 'Apprenant DR BALO',
        title: 'Attestation officielle — Haoussa médical nigérien',
        scoreOutOf20,
        mention: computeMention(scoreOutOf20),
        issuedAt,
        verificationCode: certCode,
        caseId: params.caseId,
      };
      await setDoc(certRef, { ...newCert, createdAt: serverTimestamp() });
      certificate = newCert;
    }

    const reward = await claimAutoReward({
      userId: params.userId,
      rewardType: 'final_exam',
      rewardKey: 'final_exam_passed',
      reason: 'Réussite à l’Examen clinique final',
      extraUserUpdates: {
        honorBadgeAwarded: true,
        badgesCount: 1,
        certificatesCount: 1,
      },
    });
    coinsAwarded = reward.amount;
  }

  const attemptPayload = {
    userId: params.userId,
    caseId: params.caseId,
    caseTitle: params.caseTitle,
    scoreOutOf20,
    correctCount: params.correctCount,
    totalQuestions: params.totalQuestions,
    passed,
    weakCompetencies: params.weakCompetencies.slice(0, 10),
    certificateCode: certCode,
    submittedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'finalExamAttempts'), attemptPayload);
  return {
    attempt: { id: docRef.id, ...attemptPayload, submittedAt: new Date() },
    certificate,
    coinsAwarded,
  };
}

// ---- Chargement centralisé des données Phase 3 d'un utilisateur ----
export interface UserPhase3Snapshot {
  simulationAttempts: SimulationAttemptRecord[];
  videoPurchases: VideoPurchaseRecord[];
  transactions: WalletTransactionRecord[];
  certificates: CertificateRecord[];
  finalExamAttempts: FinalExamAttemptRecord[];
  notifications: UserNotificationRecord[];
  rewardConfig: RewardConfigDoc;
  completedUniqueSimulationIds: Set<string>;
}

export function computeEmptyPhase3Snapshot(): UserPhase3Snapshot {
  return {
    simulationAttempts: [],
    videoPurchases: [],
    transactions: [],
    certificates: [],
    finalExamAttempts: [],
    notifications: [],
    rewardConfig: DEFAULT_REWARD_CONFIG,
    completedUniqueSimulationIds: new Set(),
  };
}

export async function loadUserPhase3Snapshot(uid: string): Promise<UserPhase3Snapshot> {
  const [simSnap, purchSnap, txSnap, certSnap, finalSnap, notifSnap, rewardConfig] =
    await Promise.all([
      getDocs(query(collection(db, 'simulationAttempts'), where('userId', '==', uid), limit(100))).catch(
        () => null,
      ),
      getDocs(query(collection(db, 'videoPurchases'), where('userId', '==', uid), limit(50))).catch(
        () => null,
      ),
      getDocs(query(collection(db, 'walletTransactions'), where('userId', '==', uid), limit(100))).catch(
        () => null,
      ),
      getDocs(query(collection(db, 'certificates'), where('userId', '==', uid), limit(10))).catch(
        () => null,
      ),
      getDocs(query(collection(db, 'finalExamAttempts'), where('userId', '==', uid), limit(50))).catch(
        () => null,
      ),
      getDocs(query(collection(db, 'userNotifications'), where('userId', '==', uid), limit(30))).catch(
        () => null,
      ),
      fetchRewardConfig(),
    ]);

  const simulationAttempts = sortByTimeDesc(
    simSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<SimulationAttemptRecord, 'id'>) })) ??
      [],
  );
  const completedUniqueSimulationIds = new Set(
    simulationAttempts.filter((s) => s.passed).map((s) => s.caseId),
  );

  const videoPurchases = sortByTimeDesc(
    purchSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<VideoPurchaseRecord, 'id'>) })) ??
      [],
  );
  const transactions = sortByTimeDesc(
    txSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<WalletTransactionRecord, 'id'>) })) ??
      [],
  );
  const certificates = sortByTimeDesc(
    certSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<CertificateRecord, 'id'>) })) ?? [],
  );
  const finalExamAttempts = sortByTimeDesc(
    finalSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<FinalExamAttemptRecord, 'id'>) })) ??
      [],
  );
  const notifications = sortByTimeDesc(
    notifSnap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<UserNotificationRecord, 'id'>) })) ??
      [],
  );

  return {
    simulationAttempts,
    videoPurchases,
    transactions,
    certificates,
    finalExamAttempts,
    notifications,
    rewardConfig,
    completedUniqueSimulationIds,
  };
}

export async function adminFetchAllLearners(): Promise<UserProfile[]> {
  const snap = await getDocs(query(collection(db, 'users'), limit(150)));
  return snap.docs.map((d) => d.data() as UserProfile);
}

export async function adminFetchAuditLogs(): Promise<AdminAuditLogRecord[]> {
  const snap = await getDocs(query(collection(db, 'adminAuditLogs'), limit(100))).catch(() => null);
  return sortByTimeDesc(
    snap?.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminAuditLogRecord, 'id'>) })) ?? [],
  );
}

export async function adminSeedDefaultVideoCatalog(adminUid: string): Promise<number> {
  let count = 0;
  for (const item of DEFAULT_VIDEO_CATALOG) {
    await setDoc(
      doc(db, 'videoCatalog', item.id),
      {
        id: item.id,
        title: item.title,
        description: item.description,
        category: item.category,
        levelNumber: item.levelNumber,
        durationMinutes: item.durationMinutes,
        priceCoins: item.priceCoins,
        thumbnailUrl: item.thumbnailUrl,
        videoUrl: item.videoUrl ?? null,
        allowDownload: item.allowDownload,
        updatedBy: adminUid,
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );
    count += 1;
  }
  return count;
}

export async function markNotificationRead(notifId: string): Promise<void> {
  await setDoc(doc(db, 'userNotifications', notifId), { read: true }, { merge: true });
}

/**
 * Vérifie automatiquement si l'apprenant atteint le niveau 30 d'assiduité :
 * active le badge bleu, attribue 100 pièces (une seule fois) et crée une notification.
 */
export async function checkAndGrantLevel30BlueBadge(params: {
  userId: string;
  completedLessons: number;
  passedLevelExams: number;
  completedSimulations: number;
  finalExamPassed?: boolean;
  alreadyVerified?: boolean;
}): Promise<{ granted: boolean; level: number; amount: number }> {
  const { level } = computeAssiduityLevel({
    completedLessons: params.completedLessons,
    passedLevelExams: params.passedLevelExams,
    completedSimulations: params.completedSimulations,
    finalExamPassed: params.finalExamPassed,
  });

  if (level < 30) {
    return { granted: false, level, amount: 0 };
  }

  const reward = await claimAutoReward({
    userId: params.userId,
    rewardType: 'blue_badge_30',
    rewardKey: 'blue_badge_level_30',
    reason: 'Niveau 30 d’assiduité atteint : badge bleu de vérification activé',
    extraUserUpdates: {
      verified: true,
    },
  });

  if (reward.granted) {
    try {
      await setDoc(doc(db, 'userNotifications', `notif_blue30_${params.userId}`), {
        userId: params.userId,
        title: 'Badge bleu débloqué (Niveau 30) !',
        message: `Félicitations ! Vous avez atteint le niveau 30 d’assiduité. Votre badge bleu de vérification et ${reward.amount} pièces ont été attribués.`,
        read: false,
        createdAt: serverTimestamp(),
      });
    } catch {
      // notification best effort
    }
  }

  return { granted: reward.granted, level, amount: reward.amount };
}

