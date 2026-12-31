import React, { useEffect, useState } from 'react';
import { ArrowLeft, Award, BookOpen, CheckCircle2, ClipboardCheck, RotateCcw, XCircle } from 'lucide-react';
import { CURRICULUM_LEVELS } from '../constants/curriculum';
import { useAuth } from '../context/AuthContext';
import { getLessonById } from '../data/lessons';
import {
  computeEmptySnapshot,
  loadUserPedagogicalSnapshot,
  type UserPedagogicalSnapshot,
} from '../services/courseService';
import type { AppRoute } from '../types/models';

interface EvaluationHistoryPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

function formatDateTime(value: unknown): string {
  if (!value) return 'À l’instant';
  if (typeof value === 'object' && value !== null && 'toDate' in value && typeof (value as { toDate: () => Date }).toDate === 'function') {
    return (value as { toDate: () => Date }).toDate().toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  if (value instanceof Date) {
    return value.toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return 'Enregistré';
}

export const EvaluationHistoryPage: React.FC<EvaluationHistoryPageProps> = ({ onNavigate }) => {
  const { user } = useAuth();
  const [snapshot, setSnapshot] = useState<UserPedagogicalSnapshot>(computeEmptySnapshot);
  const [levelFilter, setLevelFilter] = useState<number | 'all'>('all');
  const [loading, setLoading] = useState(true);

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

  const filteredExams = snapshot.examAttempts.filter(
    (a) => levelFilter === 'all' || a.levelNumber === levelFilter,
  );

  const quizRecords = Object.values(snapshot.lessonProgressMap)
    .filter((p) => p.bestQuizScoreOutOf20 > 0)
    .filter((p) => levelFilter === 'all' || p.levelNumber === levelFilter)
    .sort((a, b) => a.levelNumber - b.levelNumber || a.lessonOrder - b.lessonOrder);

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('mes-cours')}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour à Mes cours
        </button>

        <header className="space-y-2">
          <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
            Historique des évaluations
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Consultez vos résultats officiels d’examens de niveau (immuables) et vos meilleurs
            scores de quiz de leçons.
          </p>
        </header>

        {/* Synthèse réelle */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#0B2559]/10 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center shrink-0">
              <ClipboardCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Tentatives d’examens</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {snapshot.examAttempts.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
              <Award className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Examens réussis</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {snapshot.passedLevelExamsCount} / 6
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex items-center gap-4">
            <div className="h-11 w-11 rounded-xl bg-[#F97316]/12 text-[#F97316] flex items-center justify-center shrink-0">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Quiz de leçons validés</p>
              <p className="text-xl font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                {snapshot.completedLessonsCount} / 48
              </p>
            </div>
          </div>
        </section>

        {/* Filtre par niveau */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setLevelFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              levelFilter === 'all'
                ? 'bg-[#0B2559] text-white'
                : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
            }`}
          >
            Tous les niveaux
          </button>
          {CURRICULUM_LEVELS.map((lvl) => (
            <button
              key={lvl.number}
              type="button"
              onClick={() => setLevelFilter(lvl.number)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                levelFilter === lvl.number
                  ? 'bg-[#0B2559] text-white'
                  : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Niveau {lvl.number}
            </button>
          ))}
        </div>

        {/* Examens de niveau */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
            Examens de fin de niveau
          </h2>
          {loading ? (
            <div className="h-32 rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 animate-pulse" />
          ) : filteredExams.length === 0 ? (
            <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
                Aucune tentative d’examen enregistrée pour cette sélection.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('mes-cours')}
                className="px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] cursor-pointer"
              >
                Aller à Mes cours
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredExams.map((attempt) => (
                <article
                  key={attempt.id}
                  className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                        attempt.passed
                          ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                      }`}
                    >
                      {attempt.passed ? (
                        <CheckCircle2 className="h-5 w-5" />
                      ) : (
                        <XCircle className="h-5 w-5" />
                      )}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-sm sm:text-base font-bold text-[#0B2559] dark:text-white">
                        Examen Niveau {attempt.levelNumber} ·{' '}
                        <span className="tabular-nums">{attempt.scoreOutOf20}/20</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {attempt.passed ? 'Réussi' : 'À reprendre'} · Seuil :{' '}
                        <span className="tabular-nums">{attempt.passingThreshold}/20</span> ·{' '}
                        {attempt.correctCount}/{attempt.totalQuestions} bonnes réponses ·{' '}
                        {formatDateTime(attempt.submittedAt)}
                      </p>
                      {attempt.weakDomains.length > 0 && (
                        <p className="text-xs text-amber-700 dark:text-amber-300">
                          Axes à revoir : {attempt.weakDomains.join(', ')}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('examen-niveau', String(attempt.levelNumber))}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Repasser
                  </button>
                </article>
              ))}
            </div>
          )}
        </section>

        {/* Quiz de compréhension des leçons */}
        <section className="space-y-3">
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
            Meilleurs scores aux quiz de leçons
          </h2>
          {quizRecords.length === 0 ? (
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Aucun quiz de leçon terminé pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {quizRecords.map((rec) => {
                const lesson = getLessonById(rec.lessonId);
                return (
                  <button
                    key={rec.lessonId}
                    type="button"
                    onClick={() => onNavigate('lecon', rec.lessonId)}
                    className="text-left rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between gap-3 hover:border-[#0B2559]/40 transition-colors cursor-pointer"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#F97316]">
                        Niveau {rec.levelNumber} · Leçon {rec.lessonOrder}
                      </p>
                      <p className="text-sm font-bold text-[#0B2559] dark:text-white truncate">
                        {lesson?.title ?? rec.lessonId}
                      </p>
                    </div>
                    <span className="text-sm font-extrabold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
                      {rec.bestQuizScoreOutOf20}/20
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
