export type UserRole = 'APPRENANT' | 'ADMINISTRATEUR';

export type HausaSelfLevel = 'debutant' | 'intermediaire' | 'avance';

export type AudioSpeed = 'lente' | 'normale' | 'rapide';

export type AppTheme = 'light' | 'dark';

export type TextSizePreference = 'small' | 'normal' | 'large';

export type AppRoute =
  | 'accueil'
  | 'mes-cours'
  | 'niveaux'
  | 'niveau'
  | 'lecon'
  | 'examen-niveau'
  | 'historique-evaluations'
  | 'simulations'
  | 'bibliotheque'
  | 'evaluations'
  | 'recompenses'
  | 'examen-final'
  | 'a-propos'
  | 'connexion'
  | 'tableau-de-bord'
  | 'profil'
  | 'parametres'
  | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  firstName: string;
  lastName: string;
  bio: string;
  profession: string;
  city: string;
  whatsapp: string;
  hausaLevel: HausaSelfLevel;
  role: UserRole;
  verified: boolean;
  hasAvatar: boolean;
  currentLevel: number;
  progressPercent: number;
  coins: number;
  completedLessonsCount: number;
  passedLevelExamsCount: number;
  completedSimulationsCount: number;
  badgesCount: number;
  certificatesCount: number;
  honorBadgeAwarded?: boolean;
  suspended?: boolean;
  lastTxId?: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface UserSettings {
  uid: string;
  notifLessonReminders: boolean;
  notifNewContent: boolean;
  notifExamResults: boolean;
  autoPlayAudio: boolean;
  audioSpeed: AudioSpeed;
  dailyReminderTime: string;
  theme: AppTheme;
  textSize: TextSizePreference;
  interfaceLanguage: 'fr';
  updatedAt?: unknown;
}

export interface SiteAsset {
  assetKey: string;
  photoData: string;
  updatedBy: string;
  updatedAt?: unknown;
}

// ---- Phase 2 : Modèles pédagogiques ----

export type LinguisticValidationStatus = 'brouillon' | 'a_verifier' | 'valide' | 'publie';

export interface ValidationMeta {
  status: LinguisticValidationStatus;
  validatorName: string | null;
  validatedAt: string | null;
  notes?: string;
}

export interface DualAudioSlot {
  maleUrl: string | null;
  femaleUrl: string | null;
  allowDownload: boolean;
  storagePathMale?: string;
  storagePathFemale?: string;
}

export interface VocabularyEntry {
  id: string;
  french: string;
  hausa: string;
  phonetic: string;
  note?: string;
  validation: ValidationMeta;
  audio: DualAudioSlot;
}

export interface ExampleSentence {
  id: string;
  french: string;
  hausa: string;
  phonetic: string;
  context: string;
  validation: ValidationMeta;
  audio: DualAudioSlot;
}

export interface DialogueTurn {
  id: string;
  speakerRole: 'Soignant' | 'Patient' | 'Accompagnant' | 'Infirmier';
  speakerLabel: string;
  french: string;
  hausa: string;
  phonetic: string;
  validation: ValidationMeta;
  audio: DualAudioSlot;
}

export interface LessonDialogue {
  id: string;
  title: string;
  setting: string;
  illustrationUrl: string;
  illustrationAlt: string;
  turns: DialogueTurn[];
}

export type ExerciseType =
  | 'qcm'
  | 'association'
  | 'completion'
  | 'traduction'
  | 'reconnaissance'
  | 'comprehension_dialogue'
  | 'ecoute_audio'
  | 'ordre_conversation'
  | 'vocabulaire_approprie';

export interface ExerciseItem {
  id: string;
  type: ExerciseType;
  prompt: string;
  instruction: string;
  illustrationUrl?: string;
  audio?: DualAudioSlot;
  options?: string[];
  correctAnswer?: string | number;
  acceptedAnswers?: string[];
  pairs?: { left: string; right: string }[];
  orderedItems?: string[];
  dialogueContext?: { speaker: string; text: string }[];
  explanation: string;
  validation: ValidationMeta;
}

export interface QuizQuestion {
  id: string;
  domain: 'vocabulaire' | 'traduction' | 'comprehension_orale' | 'dialogue' | 'situation_pratique';
  prompt: string;
  context?: string;
  illustrationUrl?: string;
  audio?: DualAudioSlot;
  options: string[];
  correctIndex: number;
  explanation: string;
  validation: ValidationMeta;
}

export interface LessonContent {
  id: string; // ex: 'n1-l1'
  levelNumber: number;
  order: number; // 1 à 8
  title: string;
  estimatedMinutes: number;
  illustrationUrl: string;
  illustrationAlt: string;
  objectives: string[];
  introduction: string;
  explanations: string[];
  vocabulary: VocabularyEntry[];
  examples: ExampleSentence[];
  dialogues: LessonDialogue[];
  usageContext: string;
  audioNote: string;
  exercises: ExerciseItem[];
  summary: string[];
  quiz: QuizQuestion[];
  validation: ValidationMeta;
}

export interface CurriculumLevel {
  number: number;
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  illustrationUrl: string;
  illustrationAlt: string;
  lessonsPlanned: number;
  passingScoreOutOf20: number;
  coinReward: number;
  phase: 2;
  iconName: 'book' | 'stethoscope' | 'message' | 'clipboard' | 'ambulance' | 'hospital';
  objectives: string[];
}

export interface LevelExamDefinition {
  levelNumber: number;
  title: string;
  description: string;
  illustrationUrl: string;
  defaultPassingScore: number;
  defaultCoinReward: number;
  durationMinutes: number;
  questions: QuizQuestion[];
}

export interface ExamConfigDoc {
  levelNumber: number;
  passingScore: number;
  coinReward: number;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface LessonProgressRecord {
  uid: string;
  lessonId: string;
  levelNumber: number;
  lessonOrder: number;
  started: boolean;
  completed: boolean;
  exercisesDoneCount: number;
  bestQuizScoreOutOf20: number;
  lastExerciseScore?: number;
  startedAt?: unknown;
  completedAt?: unknown;
  updatedAt?: unknown;
}

export interface ExerciseAttemptRecord {
  id?: string;
  userId: string;
  lessonId: string;
  levelNumber: number;
  exerciseId: string;
  exerciseType: ExerciseType;
  isCorrect: boolean;
  submittedAnswer: string;
  createdAt?: unknown;
}

export interface ExamAttemptRecord {
  id?: string;
  userId: string;
  type: 'niveau' | 'final';
  levelNumber: number;
  scoreOutOf20: number;
  correctCount: number;
  totalQuestions: number;
  passingThreshold: number;
  passed: boolean;
  weakDomains: string[];
  submittedAt?: unknown;
}

export interface LevelUnlockRecord {
  uid: string;
  levelNumber: number;
  unlockAttemptId: string;
  unlockedAt?: unknown;
}

export interface CertificateRecord {
  id: string;
  userId: string;
  learnerFullName: string;
  title: string;
  scoreOutOf20: number;
  mention: 'Bien' | 'Très bien' | 'Excellent';
  issuedAt: string;
  verificationCode: string;
  caseId: string;
  createdAt?: unknown;
}

export interface BadgeRecord {
  id: string;
  title: string;
  description: string;
  kind: 'verification' | 'honneur' | 'niveau' | 'progression';
  unlockedAt?: string;
}

// ---- Phase 3 : Simulations cliniques, vidéothèque, portefeuille, récompenses & examen final ----

export type SimulationDifficulty = 'facile' | 'intermediaire' | 'difficile' | 'expert';

export interface SimulationChoice {
  id: string;
  labelFr: string;
  hausaText: string;
  phonetic: string;
  quality: 'optimal' | 'acceptable' | 'inadapte';
  scorePoints: number;
  feedback: string;
  nextStepId: string | null;
}

export interface SimulationStep {
  id: string;
  phaseLabel: string;
  patientHausa: string;
  patientPhonetic: string;
  patientFrench: string;
  audio: DualAudioSlot;
  comprehensionQuestion: string;
  comprehensionOptions: string[];
  comprehensionCorrectIndex: number;
  choices: SimulationChoice[];
}

export interface ClinicalSimulationCase {
  id: string;
  levelNumber: number;
  difficulty: SimulationDifficulty;
  mandatory: boolean;
  title: string;
  patientName: string;
  patientAge: number;
  patientGender: 'homme' | 'femme';
  patientCity: string;
  context: string;
  chiefComplaint: string;
  illustrationUrl: string;
  illustrationAlt: string;
  clinicalSummary: string;
  validation: ValidationMeta;
  steps: SimulationStep[];
}

export interface SimulationEvaluationBreakdown {
  comprehensionPatient: number; // /4
  qualiteQuestions: number; // /4
  pertinenceInterrogatoire: number; // /4
  comprehensionReponses: number; // /4
  qualiteCommunication: number; // /4
}

export interface SimulationAttemptRecord {
  id?: string;
  userId: string;
  caseId: string;
  levelNumber: number;
  difficulty: SimulationDifficulty;
  scoreOutOf20: number;
  passed: boolean;
  breakdown: SimulationEvaluationBreakdown;
  strengths: string[];
  improvements: string[];
  coinsEarned: number;
  submittedAt?: unknown;
}

export type VideoCategory = 'animee' | 'reelle';

export interface VideoCatalogItem {
  id: string;
  title: string;
  description: string;
  category: VideoCategory;
  levelNumber: number;
  durationMinutes: number;
  priceCoins: number;
  thumbnailUrl: string;
  videoUrl: string | null; // Import réel dans Firebase Storage
  storagePath?: string | null;
  thumbnailStoragePath?: string | null;
  published?: boolean;
  allowDownload: boolean;
  validation: ValidationMeta;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface VideoPurchaseRecord {
  id?: string;
  userId: string;
  videoId: string;
  videoTitle: string;
  price: number;
  purchasedAt?: unknown;
}

export type WalletTransactionType =
  | 'admin_init'
  | 'reward_auto'
  | 'distribution_in'
  | 'distribution_out'
  | 'video_purchase';

export interface WalletTransactionRecord {
  id?: string;
  userId: string;
  type: WalletTransactionType;
  amount: number; // positif (crédit) ou négatif (débit)
  balanceAfter: number;
  reason: string;
  counterpartyUid?: string;
  adminUid?: string;
  videoId?: string;
  rewardKey?: string;
  createdAt?: unknown;
}

export interface RewardConfigDoc {
  id: 'default';
  lessonCompleted: number;
  exerciseCompleted: number;
  levelExamPassed: number;
  levelCompleted: number;
  simulationCompleted: number;
  finalExamPassed: number;
  level30BlueBadge: number;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface RewardClaimRecord {
  id?: string;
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
  amount: number;
  claimedAt?: unknown;
}

export interface AdminAuditLogRecord {
  id?: string;
  adminUid: string;
  targetUid: string;
  action:
    | 'badge_on'
    | 'badge_off'
    | 'coin_distribution'
    | 'video_price_update'
    | 'video_save'
    | 'video_delete'
    | 'reward_config_update'
    | 'account_suspend'
    | 'account_reactivate'
    | 'lesson_save'
    | 'lesson_delete'
    | 'lesson_reorder'
    | 'validation_update'
    | 'exam_config_update'
    | 'media_upload'
    | 'media_delete'
    | 'platform_settings_update'
    | 'founder_photo_update'
    | 'simulation_update';
  details: string;
  createdAt?: unknown;
}

export interface UserNotificationRecord {
  id?: string;
  userId: string;
  title: string;
  message: string;
  read: boolean;
  createdAt?: unknown;
}

export interface FinalExamQuestion {
  id: string;
  competency:
    | 'comprehension_orale'
    | 'questions_adaptees'
    | 'comprehension_reponses'
    | 'histoire_maladie'
    | 'antecedents'
    | 'examen_clinique'
    | 'consultation_complete'
    | 'imprevu_clinique';
  prompt: string;
  patientCueHausa: string;
  patientCuePhonetic: string;
  patientCueFrench: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface FinalExamCase {
  id: string;
  title: string;
  patientName: string;
  patientAge: number;
  patientCity: string;
  context: string;
  chiefComplaint: string;
  twistNote: string;
  illustrationUrl: string;
  illustrationAlt?: string;
  clinicalSummary?: string;
  validation: ValidationMeta;
  questions: FinalExamQuestion[];
}

export interface FinalExamAttemptRecord {
  id?: string;
  userId: string;
  caseId: string;
  caseTitle: string;
  scoreOutOf20: number;
  correctCount: number;
  totalQuestions: number;
  passed: boolean;
  weakCompetencies: string[];
  certificateCode?: string | null;
  submittedAt?: unknown;
}

// ---- Phase 4 : Administration complète, validation centralisée, médias et réglages ----

export interface PlatformSettingsDoc {
  id: 'default';
  platformName: string;
  slogan: string;
  logoUrl: string | null;
  logoStoragePath?: string | null;
  contactName: string;
  contactTitle: string;
  contactWhatsapp: string;
  contactEmail: string;
  publishNewByDefault: boolean;
  notificationsEnabled: boolean;
  maintenanceMode: boolean;
  maintenanceMessage: string;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface CurriculumLessonOverrideDoc {
  lessonId: string;
  levelNumber: number;
  order: number;
  title: string;
  validationStatus: LinguisticValidationStatus;
  validatorName?: string | null;
  validatorNotes?: string | null;
  validatedAt?: string | null;
  published?: boolean;
  deleted?: boolean;
  isCustom?: boolean;
  estimatedMinutes?: number;
  introduction?: string;
  objectives?: string[];
  explanations?: string[];
  summary?: string[];
  usageContext?: string;
  illustrationUrl?: string | null;
  audioMaleUrl?: string | null;
  audioFemaleUrl?: string | null;
  vocabulary?: VocabularyEntry[];
  examples?: ExampleSentence[];
  dialogues?: LessonDialogue[];
  exercises?: ExerciseItem[];
  quiz?: QuizQuestion[];
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface SimulationOverrideDoc {
  simId: string;
  title?: string;
  clinicalSummary?: string;
  published?: boolean;
  validationStatus: LinguisticValidationStatus;
  validatorName?: string | null;
  validatorNotes?: string | null;
  validatedAt?: string | null;
  illustrationUrl?: string | null;
  audioUrl?: string | null;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface TranslationValidationEntry {
  id: string;
  scope: 'lecon' | 'vocabulaire' | 'exemple' | 'dialogue' | 'simulation' | 'examen_final';
  refId: string;
  label: string;
  french: string;
  hausa: string;
  phonetic: string;
  audioUrl?: string | null;
  status: LinguisticValidationStatus;
  validatorName: string | null;
  notes: string;
  validatedAt: string | null;
  updatedBy?: string;
  updatedAt?: unknown;
}

export interface MediaAssetRecord {
  id?: string;
  kind: 'audio' | 'video' | 'illustration' | 'logo';
  label: string;
  scope: string;
  refId: string;
  storagePath: string;
  downloadUrl: string;
  contentType: string;
  sizeBytes: number;
  updatedBy: string;
  updatedAt?: unknown;
}


