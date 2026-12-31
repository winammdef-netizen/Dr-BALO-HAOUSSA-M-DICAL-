import type {
  DialogueTurn,
  DualAudioSlot,
  ExampleSentence,
  ExerciseItem,
  LessonContent,
  LessonDialogue,
  QuizQuestion,
  ValidationMeta,
  VocabularyEntry,
} from '../../types/models';

export const TO_VERIFY: ValidationMeta = {
  status: 'a_verifier',
  validatorName: null,
  validatedAt: null,
};

export const EMPTY_AUDIO: DualAudioSlot = {
  maleUrl: null,
  femaleUrl: null,
  allowDownload: false,
};

export interface VocabSeed {
  fr: string;
  ha: string;
  ph: string;
  note?: string;
}

export interface ExampleSeed {
  fr: string;
  ha: string;
  ph: string;
  ctx: string;
}

export interface TurnSeed {
  role: DialogueTurn['speakerRole'];
  label: string;
  fr: string;
  ha: string;
  ph: string;
}

export interface LessonSeed {
  level: number;
  order: number;
  title: string;
  minutes: number;
  image: string;
  imageAlt: string;
  dialogueImage?: string;
  dialogueImageAlt?: string;
  objectives: string[];
  intro: string;
  explanations: string[];
  vocab: VocabSeed[];
  examples: ExampleSeed[];
  dialogueTitle: string;
  dialogueSetting: string;
  turns: TurnSeed[];
  usageContext: string;
  extraExercises?: (Omit<ExerciseItem, 'validation' | 'id'> & { id?: string })[];
  summary: string[];
  quiz: (Omit<QuizQuestion, 'validation' | 'id'> & { id?: string })[];
}

export function buildLesson(seed: LessonSeed): LessonContent {
  const id = `n${seed.level}-l${seed.order}`;

  const vocabulary: VocabularyEntry[] = seed.vocab.map((v, idx) => ({
    id: `${id}-v${idx + 1}`,
    french: v.fr,
    hausa: v.ha,
    phonetic: v.ph,
    note: v.note,
    validation: TO_VERIFY,
    audio: EMPTY_AUDIO,
  }));

  const examples: ExampleSentence[] = seed.examples.map((ex, idx) => ({
    id: `${id}-ex${idx + 1}`,
    french: ex.fr,
    hausa: ex.ha,
    phonetic: ex.ph,
    context: ex.ctx,
    validation: TO_VERIFY,
    audio: EMPTY_AUDIO,
  }));

  const dialogues: LessonDialogue[] = [
    {
      id: `${id}-d1`,
      title: seed.dialogueTitle,
      setting: seed.dialogueSetting,
      illustrationUrl: seed.dialogueImage ?? seed.image,
      illustrationAlt: seed.dialogueImageAlt ?? seed.imageAlt,
      turns: seed.turns.map((t, idx) => ({
        id: `${id}-t${idx + 1}`,
        speakerRole: t.role,
        speakerLabel: t.label,
        french: t.fr,
        hausa: t.ha,
        phonetic: t.ph,
        validation: TO_VERIFY,
        audio: EMPTY_AUDIO,
      })),
    },
  ];

  // Exercices variés générés proprement à partir du contenu pédagogique réel de chaque leçon
  const v0 = seed.vocab[0];
  const v1 = seed.vocab[1] ?? v0;
  const v2 = seed.vocab[2] ?? v0;
  const v3 = seed.vocab[3] ?? v1;
  const pairs = seed.vocab.slice(0, 4).map((v) => ({ left: v.fr, right: v.ha }));
  const orderItems = seed.turns.slice(0, 4).map((t) => `${t.label} : « ${t.ha} »`);

  const generatedExercises: ExerciseItem[] = [
    {
      id: `${id}-e1`,
      type: 'qcm',
      prompt: `Que signifie l’expression haoussa « ${v0.ha} » ?`,
      instruction: 'Choisissez la bonne correspondance en français.',
      illustrationUrl: seed.image,
      options: Array.from(new Set([v0.fr, v1.fr, v2.fr, v3.fr])).slice(0, 4),
      correctAnswer: 0,
      explanation: `« ${v0.ha} » (prononcé ${v0.ph}) correspond à « ${v0.fr} ». ${v0.note ?? ''}`.trim(),
      validation: TO_VERIFY,
    },
    {
      id: `${id}-e2`,
      type: 'association',
      prompt: 'Associez chaque expression française à son équivalent haoussa nigérien.',
      instruction: 'Sélectionnez un élément à gauche puis son correspondant à droite.',
      pairs,
      explanation: 'Prenez le temps de relire la transcription phonétique et de noter les voyelles longues.',
      validation: TO_VERIFY,
    },
    {
      id: `${id}-e3`,
      type: 'ordre_conversation',
      prompt: 'Remettez les répliques du dialogue dans l’ordre logique.',
      instruction: 'Utilisez les flèches pour replacer chaque réplique dans le bon ordre d’échange.',
      orderedItems: orderItems,
      explanation: 'Respecter l’enchaînement naturel de l’échange favorise l’écoute et la mise en confiance.',
      validation: TO_VERIFY,
    },
  ];

  const customExercises: ExerciseItem[] = (seed.extraExercises ?? []).map((ex, idx) => ({
    ...ex,
    id: ex.id ?? `${id}-ex-c${idx + 1}`,
    validation: TO_VERIFY,
  }));

  const quiz: QuizQuestion[] = seed.quiz.map((q, idx) => ({
    ...q,
    id: q.id ?? `${id}-q${idx + 1}`,
    validation: TO_VERIFY,
  }));

  return {
    id,
    levelNumber: seed.level,
    order: seed.order,
    title: seed.title,
    estimatedMinutes: seed.minutes,
    illustrationUrl: seed.image,
    illustrationAlt: seed.imageAlt,
    objectives: seed.objectives,
    introduction: seed.intro,
    explanations: seed.explanations,
    vocabulary,
    examples,
    dialogues,
    usageContext: seed.usageContext,
    audioNote:
      'Les enregistrements natifs masculin et féminin (haoussa nigérien) seront importés dans Firebase Storage après validation linguistique. Les emplacements d’écoute sont déjà prêts ci-dessous.',
    exercises: [...generatedExercises, ...customExercises],
    summary: seed.summary,
    quiz,
    validation: TO_VERIFY,
  };
}
