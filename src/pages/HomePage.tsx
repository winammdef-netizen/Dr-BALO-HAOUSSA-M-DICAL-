import React from 'react';
import {
  Ambulance,
  ArrowRight,
  Award,
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  HeartPulse,
  Hospital,
  MessageSquare,
  PlayCircle,
  Stethoscope,
} from 'lucide-react';
import { BRAND } from '../constants/brand';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import type { AppRoute, CurriculumLevel } from '../types/models';

interface HomePageProps {
  onNavigate: (route: AppRoute) => void;
}

function renderLevelIcon(iconName: CurriculumLevel['iconName']) {
  const cls = 'h-7 w-7 text-[#0B2559] dark:text-sky-200';
  switch (iconName) {
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.7} />;
    case 'stethoscope':
      return <Stethoscope className={cls} strokeWidth={1.7} />;
    case 'message':
      return <MessageSquare className={cls} strokeWidth={1.7} />;
    case 'clipboard':
      return <ClipboardCheck className={cls} strokeWidth={1.7} />;
    case 'ambulance':
      return <Ambulance className={cls} strokeWidth={1.7} />;
    case 'hospital':
      return <Hospital className={cls} strokeWidth={1.7} />;
  }
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const { user } = useAuth();

  return (
    <div>
      {/* Section Héro */}
      <section className="relative overflow-hidden border-b border-amber-900/10 dark:border-sky-200/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3 text-xs font-semibold tracking-wider text-slate-600 dark:text-slate-300 uppercase">
                <span className="h-0.5 w-7 bg-[#F97316]" aria-hidden="true" />
                <span>Plateforme d’apprentissage médical</span>
              </div>

              <h1
                className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-[#0B2559] dark:text-white leading-[1.1]"
                style={{ textWrap: 'balance' }}
              >
                Apprenez le{' '}
                <span className="text-[#F97316]">haoussa médical</span>, devenez un meilleur soignant.
              </h1>

              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {BRAND.slogan} Une formation pensée pour les professionnels et futurs professionnels de santé auprès des patients haoussaophones du Niger.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate(user ? 'tableau-de-bord' : 'connexion')}
                  className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#F97316] text-white text-base font-bold hover:bg-[#EA580C] transition-colors shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>{user ? 'Ouvrir mon tableau de bord' : 'Commencer mon apprentissage'}</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-slate-300 dark:border-slate-700 text-[#0B2559] dark:text-slate-100 text-sm font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Découvrir la mission
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-3 text-sm text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[#0B2559] dark:text-[#D99B26]" />
                  À votre rythme
                </span>
                <span className="inline-flex items-center gap-2">
                  <MessageSquare className="h-4 w-4 text-[#0B2559] dark:text-[#D99B26]" />
                  Haoussa nigérien
                </span>
                <span className="inline-flex items-center gap-2">
                  <HeartPulse className="h-4 w-4 text-[#F97316]" />
                  Pour mieux soigner
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-3xl overflow-hidden bg-slate-50 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm aspect-[4/3]">
                <img
                  src={BRAND.heroIllustrationUrl}
                  alt="Médecin africain dialoguant avec une patiente haoussaophone devant un centre de santé"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section : Les 6 niveaux de formation */}
      <section className="py-16 sm:py-20 bg-white/45 dark:bg-[#0B1B3B]/45 backdrop-blur-[2px] border-b border-amber-900/10 dark:border-sky-200/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h2 className="text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              Nos 6 niveaux de formation
            </h2>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Un parcours progressif structuré autour de 48 leçons, préparé pour être déployé dès la phase 2 avec traductions, transcriptions phonétiques et audios.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-5">
            {CURRICULUM_LEVELS.map((level) => {
              const isOdd = level.number % 2 === 1;
              return (
                <button
                  key={level.number}
                  type="button"
                  onClick={() => onNavigate('niveaux')}
                  className="group relative flex flex-col items-center text-center rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 hover:border-[#0B2559]/40 dark:hover:border-slate-600 hover:shadow-md transition-all cursor-pointer"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 left-5 right-5 h-1 rounded-b-full ${
                      isOdd ? 'bg-[#0B2559] dark:bg-sky-500' : 'bg-[#F97316]'
                    }`}
                  />
                  <span
                    className={`mb-4 h-9 w-9 rounded-full flex items-center justify-center text-sm font-bold text-white tabular-nums ${
                      isOdd ? 'bg-[#0B2559]' : 'bg-[#F97316]'
                    }`}
                  >
                    {level.number}
                  </span>
                  <span className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-50 dark:bg-slate-800/80">
                    {renderLevelIcon(level.iconName)}
                  </span>
                  <h3 className="text-sm font-bold text-[#0B2559] dark:text-white leading-snug">
                    {level.shortTitle}
                  </h3>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    {level.lessonsPlanned} leçons prévues
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Aperçu des modules futurs (présentés honnêtement sans simulation artificielle) */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div className="space-y-2 max-w-2xl">
              <h2 className="text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                Simulations, vidéothèque et évaluations
              </h2>
              <p className="text-slate-600 dark:text-slate-300">
                Cette première phase pose la fondation sécurisée de votre compte. Les modules pratiques ci-dessous seront ouverts progressivement au cours des phases 2 et 3.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('niveaux')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F97316] hover:text-[#EA580C] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Voir le programme complet
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {/* Simulations */}
            <article className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800">
              <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <img
                  src={BRAND.simulationsPreviewUrl}
                  alt="Illustration d’une consultation médicale avec un patient haoussaophone"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Phase 3 · Pratique clinique
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#0B2559] dark:text-white">
                  Simulations cliniques interactives
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  Des dialogues audio réalistes avec des patients virtuels haoussaophones pour s’exercer à l’interrogatoire, à l’examen et au conseil médical.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('simulations')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                >
                  Découvrir l’aperçu
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>

            {/* Bibliothèque vidéo */}
            <article className="flex flex-col rounded-2xl overflow-hidden bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800">
              <div className="aspect-[16/9] bg-slate-100 dark:bg-slate-900 overflow-hidden">
                <img
                  src={BRAND.videosPreviewUrl}
                  alt="Illustration d’un médecin présentant des cours vidéo en haoussa médical"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col">
                <div className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Phase 3 · Ressources audiovisuelles
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#0B2559] dark:text-white">
                  Bibliothèque vidéo pédagogique
                </h3>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                  Vidéos explicatives et scènes de consultation réelles pour renforcer la prononciation, la compréhension orale et la posture relationnelle.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('bibliotheque')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
                >
                  Découvrir l’aperçu
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </article>

            {/* Évaluations et certification */}
            <article className="flex flex-col rounded-2xl overflow-hidden bg-[#0B2559] text-white p-7 justify-between">
              <div className="space-y-4">
                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Award className="h-6 w-6 text-[#EAB308]" />
                </div>
                <div className="text-xs font-semibold text-sky-200/90">
                  Phases 2 & 3 · Validation des acquis
                </div>
                <h3 className="text-xl font-bold leading-snug">
                  Évaluations progressives et examen clinique final
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Chaque niveau s’achèvera par une évaluation structurée. Une fois les 6 niveaux validés, l’apprenant accédera à l’examen clinique final ouvrant droit à une attestation officielle PDF vérifiable.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 flex items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 text-xs text-slate-200">
                  <PlayCircle className="h-4 w-4 text-[#F97316]" />
                  Parcours certifiant prévu
                </span>
                <button
                  type="button"
                  onClick={() => onNavigate('evaluations')}
                  className="text-sm font-semibold text-[#EAB308] hover:underline whitespace-nowrap cursor-pointer"
                >
                  En savoir plus
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Section Mission */}
      <section className="py-16 sm:py-20 bg-white/45 dark:bg-[#0B1B3B]/45 backdrop-blur-[2px] border-t border-amber-900/10 dark:border-sky-200/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[4/3] bg-white dark:bg-slate-900">
                <img
                  src={BRAND.aboutIllustrationUrl}
                  alt="Consultation chaleureuse entre un soignant et une patiente haoussaophone"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
                Notre mission : rapprocher soignants et patients au Niger
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                Dans de nombreux centres de santé, l’incompréhension linguistique freine le recueil des symptômes, l’adhésion au traitement et la relation de confiance. DR BALO HAOUSSA MÉDICAL donne aux étudiants en santé et aux professionnels en exercice un outil sérieux, accessible sur téléphone Android et ordinateur, pour maîtriser le haoussa nigérien de consultation.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
                <div>
                  <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">Écoute fidèle</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Mieux entendre la plainte du patient dans ses propres mots.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">Confiance partagée</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Instaurer un climat humain, respectueux de la culture locale.
                  </p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">Meilleurs soins</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    Clarifier chaque consigne médicale pour une meilleure observance.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate(user ? 'tableau-de-bord' : 'connexion')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B2559] text-white text-sm font-semibold hover:bg-[#103275] transition-colors cursor-pointer"
                >
                  {user ? 'Revenir à mon espace' : 'Créer mon compte gratuitement'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-[#0B2559] dark:text-slate-100 text-sm font-semibold hover:bg-white dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  À propos de la plateforme
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
