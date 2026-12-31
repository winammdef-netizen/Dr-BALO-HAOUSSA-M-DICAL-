import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../constants/curriculum';
import type { VideoCatalogItem } from '../types/models';
import { TO_VERIFY } from './lessons/helpers';

const THUMB_ANIM = '/src/assets/images/video_animated_hausa_1798689381908.jpg';
const THUMB_REAL = '/src/assets/images/video_real_training_1798689382563.jpg';

export const DEFAULT_VIDEO_CATALOG: VideoCatalogItem[] = [
  // Catégorie A : Vidéos pédagogiques animées
  {
    id: 'vid-anim-1',
    title: 'Les salutations et tons essentiels au Niger',
    description:
      'Animation illustrée présentant les salutations du matin, de l’après-midi et du soir, ainsi que la politesse envers les aînés avec personnages africains.',
    category: 'animee',
    levelNumber: 1,
    durationMinutes: 6,
    priceCoins: 50,
    thumbnailUrl: THUMB_ANIM,
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-anim-2',
    title: 'Parties du corps et douleur expliquées en images',
    description:
      'Vocabulaire visuel animé autour de la tête, du cœur, des poumons, du ventre et de la localisation simple de la douleur en haoussa nigérien.',
    category: 'animee',
    levelNumber: 2,
    durationMinutes: 8,
    priceCoins: 50,
    thumbnailUrl: LEVEL_ILLUSTRATIONS[2],
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-anim-3',
    title: 'Conduire un interrogatoire sans jargon',
    description:
      'Scène animée montrant l’enchaînement naturel motif → chronologie → antécédents auprès d’une patiente et de son époux.',
    category: 'animee',
    levelNumber: 3,
    durationMinutes: 9,
    priceCoins: 100,
    thumbnailUrl: LEVEL_ILLUSTRATIONS[3],
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-anim-4',
    title: 'Conseils de santé, hydratation et repos',
    description:
      'Capsule animée pour mémoriser les conseils clés de fin de consultation : « Ka sha ruwa mai yawa », alimentation et suivi.',
    category: 'animee',
    levelNumber: 6,
    durationMinutes: 5,
    priceCoins: 50,
    thumbnailUrl: LEVEL_ILLUSTRATIONS[6],
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },

  // Catégorie B : Vidéos de formation réelles
  {
    id: 'vid-real-1',
    title: 'Démonstration réelle : prise de tension artérielle',
    description:
      'Séance pratique filmée montrant comment annoncer le brassard, rassurer le patient et donner les consignes d’immobilité en haoussa nigérien.',
    category: 'reelle',
    levelNumber: 4,
    durationMinutes: 11,
    priceCoins: 100,
    thumbnailUrl: THUMB_REAL,
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-real-2',
    title: 'Prononciation guidée : alphabet et consonnes spéciales',
    description:
      'Atelier de prononciation dédié aux consonnes glottalisées et à la longueur vocalique avec locuteur natif nigérien (import Firebase Storage prévu).',
    category: 'reelle',
    levelNumber: 1,
    durationMinutes: 12,
    priceCoins: 50,
    thumbnailUrl: SHARED_ILLUSTRATIONS.videos,
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-real-3',
    title: 'Situation de consultation : patiente âgée et accompagnant',
    description:
      'Mise en situation clinique illustrant le respect des aînés, la reformulation lente et la transmission des signes d’alerte à la famille.',
    category: 'reelle',
    levelNumber: 5,
    durationMinutes: 14,
    priceCoins: 100,
    thumbnailUrl: LEVEL_ILLUSTRATIONS[5],
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
  {
    id: 'vid-real-4',
    title: 'Consultation intégrale du premier mot à l’ordonnance',
    description:
      'Démonstration complète incluant accueil, examen clinique, explication de la posologie et vérification par la méthode teach-back.',
    category: 'reelle',
    levelNumber: 6,
    durationMinutes: 18,
    priceCoins: 100,
    thumbnailUrl: SHARED_ILLUSTRATIONS.consultation,
    videoUrl: null,
    allowDownload: true,
    validation: TO_VERIFY,
  },
];
