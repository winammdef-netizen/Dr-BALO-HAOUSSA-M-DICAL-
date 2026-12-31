import React, { useEffect, useState } from 'react';
import {
  Ambulance,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardList,
  Cross,
  History,
  Lock,
  MessageSquare,
  Stethoscope,
  Target,
} from 'lucide-react';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import { getLessonById, getLessonsByLevel, TOTAL_LESSONS_COUNT } from '../data/lessons';
import {
  computeEmptySnapshot,
  getEffectivePassingScore,
  loadUserPedagogicalSnapshot,
  type UserPedagogicalSnapshot,
} from '../services/courseService';
import type { AppRoute, CurriculumLevel } from '../types/models';

interface CoursesPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

function LevelIcon({ iconName }: { iconName: CurriculumLevel['iconName'] }) {
  const cls = 'h-7 w-7 text-[#0B2559] dark:text-sky-300';
  switch (iconName) {
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.6} />;
    case 'stethoscope':
      return <Stethoscope className={cls} strokeWidth={1.6} />;
    case 'message':
      return <MessageSquare className={cls} strokeWidth={1.6} />;
    case 'clipboard':
      return <ClipboardList className={cls} strokeWidth={1.6} />;
    case 'ambulance':
      return <Ambulance className={cls} strokeWidth={1.6} />;
    case 'hospital':
    default:
      return <Cross className={cls} strokeWidth={1.6} />;
  }
}

export const CoursesPage: React.FC<CoursesPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [snapshot, setSnapshot] = useState<UserPedagogicalSnapshot>(computeEmptySnapshot);
  const [loading, setLoading] = useState(Boolean(user));

  useEffect(() => {
    let active = true;
    if (!user) {
      setSnapshot(computeEmptySnapshot());
      setLoading(false);
      return;
    }
    setLoading(true);
    loadUserPedagogicalSnapshot(user.uid)
      .then((data) => {
        if (active) setSnapshot(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const resumeLesson = getLessonById(snapshot.lastResumeLessonId);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        {/* En-tête fidèle à la maquette « Mes cours » */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <div className="space-y-2">
            <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              Mes cours
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 max-w-2xl">
              Suivez les 6 niveaux de formation ({TOTAL_LESSONS_COUNT} leçons progressives) et
              maîtrisez le haoussa nigérien médical.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {user && resumeLesson && (
              <button
                type="button"
                onClick={() => onNavigate('lecon', resumeLesson.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                Reprendre : N{resumeLesson.levelNumber}·L{resumeLesson.order}
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            {user && (
              <button
                type="button"
                onClick={() => onNavigate('historique-evaluations')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1E3A] text-sm font-semibold text-[#0B2559] dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <History className="h-4 w-4 text-[#D99B26]" />
                Historique
              </button>
            )}
          </div>
        </header>

        {!user && (
          <div className="rounded-2xl border border-sky-200 dark:border-sky-900 bg-sky-50/80 dark:bg-sky-950/40 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#0B2559] dark:text-sky-100">
              Vous pouvez parcourir librement le programme des 6 niveaux. Connectez-vous pour
              sauvegarder votre progression, faire les exercices et passer les examens de niveau.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('connexion')}
              className="px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Se connecter
            </button>
          </div>
        )}

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CURRICULUM_LEVELS.map((lvl) => (
              <div
                key={lvl.number}
                className="h-80 rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1E3A] animate-pulse"
              />
            ))}
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CURRICULUM_LEVELS.map((level) => {
              const levelLessons = getLessonsByLevel(level.number);
              const completedInLevel = levelLessons.filter(
                (l) => snapshot.lessonProgressMap[l.id]?.completed,
              ).length;
              const pct = Math.round((completedInLevel / Math.max(1, levelLessons.length)) * 100);

              const unlocked = user ? snapshot.unlockedLevels.has(level.number) : level.number === 1;
              const examPassed = snapshot.examAttempts.some(
                (a) => a.type === 'niveau' && a.levelNumber === level.number && a.passed,
              );
              const examUnlocked = unlocked && completedInLevel === levelLessons.length;
              const passingScore = getEffectivePassingScore(level.number, snapshot.examConfigs);

              const statusLabel = examPassed
                ? 'Terminé'
                : !unlocked
                  ? 'Verrouillé'
                  : completedInLevel > 0
                    ? 'En cours'
                    : 'Disponible';

              const nextLesson =
                levelLessons.find((l) => !snapshot.lessonProgressMap[l.id]?.completed) ??
                levelLessons[0];

              return (
                <article
                  key={level.number}
                  className="group rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200/90 dark:border-slate-800 overflow-hidden shadow-xs hover:shadow-md hover:border-[#0B2559]/30 dark:hover:border-slate-600 transition-all flex flex-col"
                >
                  {/* Illustration africaine cohérente */}
                  <div className="relative h-36 w-full overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                      src={level.illustrationUrl}
                      alt={level.illustrationAlt}
                      className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                        !unlocked ? 'grayscale-[35%] opacity-85' : ''
                      }`}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B2559]/55 via-transparent to-transparent" />
                    <span
                      className={`absolute top-3 right-3 rounded-lg px-2.5 py-1 text-[11px] font-bold backdrop-blur-sm ${
                        examPassed
                          ? 'bg-emerald-600/90 text-white'
                          : !unlocked
                            ? 'bg-[#0B2559]/80 text-white'
                            : 'bg-white/95 text-[#0B2559]'
                      }`}
                    >
                      {statusLabel}
                    </span>
                  </div>

                  {/* Corps de carte fidèle à la maquette */}
                  <div className="p-5 flex-1 flex flex-col gap-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="h-11 w-11 rounded-full bg-[#0B2559] text-white font-extrabold text-lg flex items-center justify-center shrink-0 tabular-nums">
                          {level.number}
                        </span>
                        <div className="min-w-0">
                          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white leading-tight">
                            Niveau {level.number}
                          </h2>
                          <p className="text-xs font-medium text-slate-600 dark:text-slate-300 truncate">
                            {level.title}
                          </p>
                        </div>
                      </div>
                      <span className="shrink-0 mt-1">
                        <LevelIcon iconName={level.iconName} />
                      </span>
                    </div>

                    <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300">
                      {level.objectives.slice(0, 2).map((obj, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <span className="text-[#F97316] font-bold mt-0.5">•</span>
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Barre de progression réelle */}
                    <div className="space-y-1.5 mt-auto">
                      <div className="flex items-center justify-between text-xs tabular-nums">
                        <span className="text-slate-600 dark:text-slate-300 font-medium">
                          {completedInLevel} / {levelLessons.length} leçons terminées
                        </span>
                        <span className="font-bold text-[#0B2559] dark:text-white">{pct}%</span>
                      </div>
                      <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all ${
                            examPassed ? 'bg-emerald-500' : 'bg-[#F97316]'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {/* Pied de carte : statut examen + bouton d'action */}
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      <div className="text-[11px] font-semibold flex items-center gap-1 min-w-0">
                        {examPassed ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                            Examen réussi
                          </span>
                        ) : examUnlocked ? (
                          <button
                            type="button"
                            onClick={() => onNavigate('examen-niveau', String(level.number))}
                            className="inline-flex items-center gap-1 text-[#F97316] hover:underline cursor-pointer truncate"
                          >
                            Examen prêt ({passingScore}/20)
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[#D99B26] truncate">
                            <Lock className="h-3.5 w-3.5 shrink-0" />
                            Examen : Verrouillé
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onNavigate('niveau', String(level.number))}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          completedInLevel > 0 && !examPassed && unlocked
                            ? 'bg-[#F97316] text-white hover:bg-[#EA580C]'
                            : 'border border-slate-300 dark:border-slate-600 text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {unlocked
                          ? completedInLevel > 0 && !examPassed
                            ? 'Continuer'
                            : 'Ouvrir'
                          : 'Aperçu'}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {unlocked && user && nextLesson && completedInLevel > 0 && !examPassed && (
                      <button
                        type="button"
                        onClick={() => onNavigate('lecon', nextLesson.id)}
                        className="text-left text-[11px] font-medium text-slate-500 dark:text-slate-400 hover:text-[#F97316] transition-colors truncate cursor-pointer"
                      >
                        Reprendre la leçon {nextLesson.order} : {nextLesson.title}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* Bandeau objectif final fidèle à la maquette */}
        <section className="rounded-2xl bg-slate-100/90 dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 px-5 py-4 flex flex-col sm:flex-row items-center justify-center gap-3 text-center">
          <Target className="h-5 w-5 text-[#F97316] shrink-0" />
          <p className="text-sm font-semibold text-[#0B2559] dark:text-slate-100">
            Objectif : valider les 6 niveaux ({TOTAL_LESSONS_COUNT} leçons et 6 examens) pour
            préparer l’accès à l’examen clinique final (Phase 3).
          </p>
        </section>
      </div>
    </div>
  );
};
