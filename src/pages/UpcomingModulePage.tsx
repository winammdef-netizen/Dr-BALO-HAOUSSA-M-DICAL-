import React from 'react';
import {
  Ambulance,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  Hospital,
  Lock,
  MessageSquare,
  PlaySquare,
  ShieldCheck,
  Stethoscope,
  Trophy,
} from 'lucide-react';
import { BRAND } from '../constants/brand';
import { CURRICULUM_LEVELS, PHASE_ROADMAP } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import type { AppRoute, CurriculumLevel } from '../types/models';

interface UpcomingModulePageProps {
  route: Extract<
    AppRoute,
    'niveaux' | 'simulations' | 'bibliotheque' | 'evaluations' | 'recompenses' | 'examen-final' | 'admin'
  >;
  onNavigate: (route: AppRoute) => void;
}

function levelIcon(name: CurriculumLevel['iconName']) {
  const cls = 'h-6 w-6 text-[#0B2559] dark:text-sky-300';
  switch (name) {
    case 'book':
      return <BookOpen className={cls} />;
    case 'stethoscope':
      return <Stethoscope className={cls} />;
    case 'message':
      return <MessageSquare className={cls} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} />;
    case 'ambulance':
      return <Ambulance className={cls} />;
    case 'hospital':
      return <Hospital className={cls} />;
  }
}

export const UpcomingModulePage: React.FC<UpcomingModulePageProps> = ({ route, onNavigate }) => {
  const { user, isAdmin } = useAuth();

  if (route === 'niveaux') {
    return (
      <div className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
              Architecture pédagogique · Phase 2
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white">
              Les 6 niveaux de formation
            </h1>
            <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Le cursus complet de 48 leçons en haoussa nigérien (traductions français/haoussa, transcriptions phonétiques, audios masculins et féminins, illustrations, exercices et examens) sera ouvert dès la Phase 2.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {CURRICULUM_LEVELS.map((level) => (
              <article
                key={level.number}
                className="rounded-2xl bg-slate-50/70 dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="h-10 w-10 rounded-full bg-[#0B2559] text-white font-bold text-sm flex items-center justify-center shrink-0 tabular-nums">
                      {level.number}
                    </span>
                    <div>
                      <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
                        Niveau {level.number} · {level.title}
                      </h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        {level.lessonsPlanned} leçons prévues · Phase 2
                      </p>
                    </div>
                  </div>
                  <span className="h-11 w-11 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center shrink-0">
                    {levelIcon(level.iconName)}
                  </span>
                </div>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {level.description}
                </p>

                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 list-disc pl-5">
                  {level.objectives.map((obj) => (
                    <li key={obj}>{obj}</li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Lock className="h-3.5 w-3.5" />
                    Ouverture prévue en Phase 2
                  </span>
                  <span>Examen de niveau prévu</span>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              type="button"
              onClick={() => onNavigate(user ? 'tableau-de-bord' : 'connexion')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
            >
              {user ? 'Retour au tableau de bord' : 'Créer mon compte pour être prêt'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  const META: Record<
    Exclude<UpcomingModulePageProps['route'], 'niveaux'>,
    {
      kicker: string;
      title: string;
      description: string;
      image?: string;
      icon: React.ReactNode;
      points: string[];
    }
  > = {
    simulations: {
      kicker: 'Module clinique · Phase 3',
      title: 'Simulations cliniques interactives',
      description:
        'Un espace d’entraînement réaliste avec des patients virtuels haoussaophones, prévu pour la Phase 3 afin d’ancrer les réflexes de consultation.',
      image: BRAND.simulationsPreviewUrl,
      icon: <MessageSquare className="h-6 w-6 text-[#F97316]" />,
      points: [
        'Dialogues audio avec des patients virtuels (hommes, femmes, sujets âgés, pédiatrie)',
        'Scénarios progressifs classés par niveau et par difficulté',
        'Évaluation guidée sur l’écoute, le vocabulaire et la clarté des consignes',
        'Aucune simulation fictive n’est activée tant que la Phase 3 n’est pas livrée',
      ],
    },
    bibliotheque: {
      kicker: 'Ressources audiovisuelles · Phase 3',
      title: 'Bibliothèque vidéo',
      description:
        'La vidéothèque réunira des vidéos pédagogiques structurées et des situations réelles de communication soignant-patient.',
      image: BRAND.videosPreviewUrl,
      icon: <PlaySquare className="h-6 w-6 text-[#F97316]" />,
      points: [
        'Séances pédagogiques classées par thème médical et par niveau',
        'Vidéos de mise en situation en contexte nigérien',
        'Déblocage éventuel et tarifs gérés depuis l’espace administrateur (Phase 4)',
        'Optimisée pour une lecture fluide sur les connexions mobiles modestes',
      ],
    },
    evaluations: {
      kicker: 'Validation des acquis · Phases 2 & 3',
      title: 'Évaluations et examens de niveau',
      description:
        'Chaque niveau comportera des exercices pratiques et une évaluation finale pour attester une progression réelle.',
      icon: <ClipboardCheck className="h-6 w-6 text-[#0B2559] dark:text-sky-300" />,
      points: [
        'QCM ciblés sur le vocabulaire et la compréhension orale',
        'Études de cas cliniques contextualisées',
        'Examens de validation pour chacun des 6 niveaux',
        'Enregistrement réel de l’historique dans votre profil personnel',
      ],
    },
    recompenses: {
      kicker: 'Motivation & certification · Phase 3',
      title: 'Récompenses, badges et attestations',
      description:
        'Votre solde de pièces, vos badges d’honneur et vos attestations PDF vérifiables apparaîtront ici dès la Phase 3.',
      icon: <Trophy className="h-6 w-6 text-[#D99B26]" />,
      points: [
        'Suivi réel des pièces gagnées au fil des leçons et simulations',
        'Badges débloqués automatiquement selon les jalons validés',
        'Attestation officielle PDF téléchargeable après réussite à l’examen clinique final',
        'Aucune donnée fictive affichée durant cette Phase 1',
      ],
    },
    'examen-final': {
      kicker: 'Certification finale · Phase 3',
      title: 'Examen clinique final',
      description:
        'L’examen clinique final couronnera la maîtrise des 6 niveaux et ouvrira droit à l’attestation officielle DR BALO HAOUSSA MÉDICAL.',
      icon: <Award className="h-6 w-6 text-[#D99B26]" />,
      points: [
        'Prérequis : terminer les 48 leçons, réussir les 6 examens de niveau et les simulations obligatoires',
        'Consultation interactive chronométrée en haoussa nigérien',
        'Évaluation détaillée sur 20 points (seuil de validation défini en Phase 3)',
        'Délivrance d’une attestation officielle PDF vérifiable',
      ],
    },
    admin: {
      kicker: 'Espace réservé · Phase 4',
      title: 'Espace administrateur',
      description:
        'Votre compte est reconnu côté serveur comme ADMINISTRATEUR (et vous restez également un apprenant à part entière). Le panneau de gestion complet sera livré en Phase 4.',
      icon: <ShieldCheck className="h-6 w-6 text-[#0B2559] dark:text-sky-300" />,
      points: [
        'Gestion des comptes apprenants et attributions sécurisées',
        'Gestion pédagogique des 6 niveaux, leçons, audios et vidéos',
        'Gestion des tarifs, pièces, badges et attestations',
        'La photo du fondateur est déjà importable, recadrable et supprimable depuis la page À propos',
      ],
    },
  };

  const info = META[route];

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="space-y-3 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
            {info.kicker}
          </p>
          <div className="flex items-center gap-3">
            <span className="h-11 w-11 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
              {info.icon}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white">
              {info.title}
            </h1>
          </div>
          <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
          <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
            {info.description}
          </p>
        </header>

        {info.image && (
          <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[16/9]">
            <img
              src={info.image}
              alt={info.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <section className="rounded-3xl bg-slate-50/70 dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-7 space-y-4">
          <h2 className="text-lg font-bold text-[#0B2559] dark:text-white">
            Architecture prévue pour ce module
          </h2>
          <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5 leading-relaxed">
            {info.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate(user ? 'tableau-de-bord' : 'connexion')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-semibold hover:bg-[#103275] transition-colors cursor-pointer"
            >
              {user ? 'Retour au tableau de bord' : 'Se connecter / S’inscrire'}
              <ArrowRight className="h-4 w-4" />
            </button>
            {route === 'admin' && isAdmin && (
              <button
                type="button"
                onClick={() => onNavigate('a-propos')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                Gérer la photo du fondateur
              </button>
            )}
          </div>
        </section>

        {/* Feuille de route globale */}
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
            Avancement des 4 phases du projet
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PHASE_ROADMAP.map((p) => (
              <div
                key={p.phase}
                className={`rounded-2xl border p-5 space-y-2.5 ${
                  p.phase === 1
                    ? 'bg-white dark:bg-[#0F1E3A] border-[#F97316]'
                    : 'bg-slate-50/60 dark:bg-[#0A1730] border-slate-200 dark:border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#0B2559] dark:text-white">Phase {p.phase}</span>
                  <span className={p.phase === 1 ? 'text-[#16A34A]' : 'text-slate-500 dark:text-slate-400'}>
                    {p.status}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#0B2559] dark:text-white leading-snug">
                  {p.title}
                </h3>
                <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 list-disc pl-4">
                  {p.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
