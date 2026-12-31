import type { CurriculumLevel } from '../types/models';

export const LEVEL_ILLUSTRATIONS = {
  1: '/src/assets/images/level1_basics_1798688356276.jpg',
  2: '/src/assets/images/level2_vocabulary_1798688356174.jpg',
  3: '/src/assets/images/level3_interrogatoire_1798688357204.jpg',
  4: '/src/assets/images/level4_examen_1798688356528.jpg',
  5: '/src/assets/images/level5_urgences_1798688357708.jpg',
  6: '/src/assets/images/level6_pratique_1798688358630.jpg',
} as const;

export const SHARED_ILLUSTRATIONS = {
  hero: '/src/assets/images/hero_doctor_patient_1798687323673.jpg',
  consultation: '/src/assets/images/about_consultation_1798687324237.jpg',
  simulations: '/src/assets/images/preview_simulations_1798687323939.jpg',
  videos: '/src/assets/images/preview_videos_1798687324553.jpg',
} as const;

export const CURRICULUM_LEVELS: CurriculumLevel[] = [
  {
    number: 1,
    slug: 'bases-du-haoussa',
    title: 'Les bases du haoussa',
    shortTitle: 'Les bases du haoussa',
    description:
      'Alphabet, prononciation, tons, salutations, présentations, nombres, repères temporels et phrases du quotidien en haoussa nigérien (sans vocabulaire médical prématuré).',
    illustrationUrl: LEVEL_ILLUSTRATIONS[1],
    illustrationAlt: 'Médecin saluant chaleureusement un aîné haoussa à l’entrée d’un centre de santé au Niger',
    lessonsPlanned: 8,
    passingScoreOutOf20: 14,
    coinReward: 100,
    phase: 2,
    iconName: 'book',
    objectives: [
      'Reconnaître les sons particuliers et les tons du haoussa nigérien',
      'Saluer, remercier et se présenter avec respect selon l’interlocuteur',
      'Manier les nombres, les jours, les heures et les questions simples',
    ],
  },
  {
    number: 2,
    slug: 'vocabulaire-medical',
    title: 'Vocabulaire médical',
    shortTitle: 'Vocabulaire médical',
    description:
      'Parties du corps, organes, symptômes courants, douleur, maladies fréquentes, médicaments et termes essentiels de la santé au Niger.',
    illustrationUrl: LEVEL_ILLUSTRATIONS[2],
    illustrationAlt: 'Médecin africaine présentant une planche anatomique à un jeune patient',
    lessonsPlanned: 8,
    passingScoreOutOf20: 14,
    coinReward: 120,
    phase: 2,
    iconName: 'stethoscope',
    objectives: [
      'Nommer et localiser les parties du corps et principaux organes',
      'Identifier les symptômes, la douleur et les affections fréquentes',
      'Employer le vocabulaire des médicaments et traitements avec clarté',
    ],
  },
  {
    number: 3,
    slug: 'interrogatoire-medical',
    title: 'Interrogatoire médical',
    shortTitle: 'Interrogatoire médical',
    description:
      'Accueil, motif de consultation, histoire de la maladie, chronologie, antécédents personnels et familiaux, habitudes de vie et synthèse clinique.',
    illustrationUrl: LEVEL_ILLUSTRATIONS[3],
    illustrationAlt: 'Médecin menant un interrogatoire auprès d’une patiente et de son époux',
    lessonsPlanned: 8,
    passingScoreOutOf20: 14,
    coinReward: 140,
    phase: 2,
    iconName: 'message',
    objectives: [
      'Structurer l’accueil, l’identification et le motif de consultation',
      'Explorer la chronologie et l’évolution précise des symptômes',
      'Recueillir les antécédents et facteurs de risque avec tact',
    ],
  },
  {
    number: 4,
    slug: 'examen-clinique',
    title: 'Examen clinique',
    shortTitle: 'Examen clinique',
    description:
      'Annoncer et expliquer l’examen, rassurer, recueillir les signes fonctionnels, constantes vitales, examen général et consignes cliniques précises.',
    illustrationUrl: LEVEL_ILLUSTRATIONS[4],
    illustrationAlt: 'Soignante prenant la tension et auscultant un patient haoussa avec bienveillance',
    lessonsPlanned: 8,
    passingScoreOutOf20: 14,
    coinReward: 160,
    phase: 2,
    iconName: 'clipboard',
    objectives: [
      'Obtenir la coopération du patient avant et pendant chaque geste clinique',
      'Expliquer simplement les constantes vitales et les examens régionaux',
      'Donner des consignes claires de respiration, de posture et de confort',
    ],
  },
  {
    number: 5,
    slug: 'situations-particulieres',
    title: 'Situations particulières et difficiles',
    shortTitle: 'Situations particulières',
    description:
      'Anxiété, personnes âgées, difficulté d’expression, incompréhensions linguistiques, urgences, orientation médicale et dialogue avec les accompagnants.',
    illustrationUrl: LEVEL_ILLUSTRATIONS[5],
    illustrationAlt: 'Infirmier et médecin rassurant une patiente âgée accompagnée de sa fille',
    lessonsPlanned: 8,
    passingScoreOutOf20: 14,
    coinReward: 180,
    phase: 2,
    iconName: 'ambulance',
    objectives: [
      'Apaiser un patient anxieux ou vulnérable par des formules respectueuses',
      'Gérer efficacement l’urgence et expliquer une référence médicale',
      'Collaborer avec les accompagnants tout en préservant la dignité du patient',
    ],
  },
  {
    number: 6,
    slug: 'pratique-clinique-integrale',
    title: 'Pratique clinique intégrale',
    shortTitle: 'Pratique clinique',
    description:
      'Conduite complète de consultations de bout en bout, compréhension spontanée, dialogues sans aide et gestion de situations complexes.',
    illustrationUrl: LEVEL_ILLUSTRATIONS[6],
    illustrationAlt: 'Médecin expliquant une ordonnance et la posologie à une patiente et son fils',
    lessonsPlanned: 8,
    passingScoreOutOf20: 15,
    coinReward: 200,
    phase: 2,
    iconName: 'hospital',
    objectives: [
      'Conduire un accueil, une histoire de la maladie et un examen complet en haoussa',
      'Répondre spontanément aux réactions du patient sans suggestions pré-écrites',
      'Préparer efficacement la transition vers les simulations intégrales (Phase 3)',
    ],
  },
];

export const VALIDATION_STATUS_LABELS = {
  brouillon: {
    label: 'Brouillon',
    description: 'Contenu en cours de rédaction pédagogique.',
    tone: 'neutral' as const,
  },
  a_verifier: {
    label: 'À vérifier (locuteur natif du Niger)',
    description:
      'Ce contenu en haoussa nigérien est proposé comme support de travail et doit encore être validé par un locuteur natif du Niger avant d’être considéré comme référence définitive.',
    tone: 'amber' as const,
  },
  valide: {
    label: 'Validé',
    description: 'Contenu relu et approuvé par un locuteur natif du Niger.',
    tone: 'blue' as const,
  },
  publie: {
    label: 'Publié',
    description: 'Référence linguistique officielle validée et publiée.',
    tone: 'green' as const,
  },
} as const;

export const PHASE_ROADMAP = [
  {
    phase: 1,
    title: 'Fondation, identité visuelle & comptes',
    status: 'Terminée',
    items: [
      'Accueil public et page À propos avec contact WhatsApp',
      'Authentification sécurisée, profil personnel et paramètres',
      'Tableau de bord apprenant et socle PWA installable',
      'Séparation stricte des rôles Apprenant / Administrateur',
    ],
  },
  {
    phase: 2,
    title: 'Programme pédagogique complet',
    status: 'Disponible',
    items: [
      '6 niveaux et 48 leçons progressives complètes',
      'Statuts de validation native du haoussa nigérien',
      'Lecteur double voix (masculine / féminine) prêt pour Firebase Storage',
      'Exercices interactifs, examens /20, déblocage sécurisé et historique',
    ],
  },
  {
    phase: 3,
    title: 'Simulations, vidéothèque & certification',
    status: 'Disponible',
    items: [
      'Simulations cliniques interactives avec patients virtuels',
      'Vidéothèque pédagogique et vidéos réelles',
      'Pièces, badges et récompenses avancées',
      'Examen clinique final et attestations PDF vérifiables',
    ],
  },
  {
    phase: 4,
    title: 'Espace administrateur complet',
    status: 'Disponible',
    items: [
      'Gestion des apprenants et suivi réel',
      'Validation native du haoussa et import des audios',
      'Gestion des vidéos, tarifs, seuils et récompenses',
      'Statistiques et paramètres généraux',
    ],
  },
] as const;
