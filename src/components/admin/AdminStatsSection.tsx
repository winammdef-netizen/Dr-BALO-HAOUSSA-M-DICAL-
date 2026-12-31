import React, { useEffect, useState } from 'react';
import {
  Award,
  BarChart3,
  BookOpen,
  Coins,
  PlaySquare,
  Stethoscope,
  Users,
} from 'lucide-react';
import {
  adminComputeRealStats,
  type RealPlatformStats,
  type StatsPeriod,
} from '../../services/adminService';

export const AdminStatsSection: React.FC = () => {
  const [period, setPeriod] = useState<StatsPeriod>('all');
  const [stats, setStats] = useState<RealPlatformStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    adminComputeRealStats(period)
      .then((res) => {
        if (active) setStats(res);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [period]);

  const metricLabel = (val: number | null, suffix = '') =>
    val === null ? 'Non disponible' : `${val.toLocaleString('fr-FR')}${suffix}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#F97316]" />
            Statistiques réelles (Firestore uniquement)
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Aucune donnée simulée : si une mesure n’existe pas encore, « Non disponible » s’affiche explicitement.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: 'Tout' },
              { id: '30d', label: '30 jours' },
              { id: '7d', label: '7 jours' },
              { id: 'today', label: '24 h' },
            ] as const
          ).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPeriod(p.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                period === p.id
                  ? 'bg-[#0B2559] text-white'
                  : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {loading || !stats ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-white dark:bg-[#0F1E3A] animate-pulse" />
          ))}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 tabular-nums">
            {[
              { icon: Users, label: 'Utilisateurs inscrits', val: metricLabel(stats.totalUsers) },
              { icon: Users, label: 'Utilisateurs actifs', val: metricLabel(stats.activeUsers) },
              { icon: BookOpen, label: 'Progression moyenne', val: metricLabel(stats.averageCourseProgressPercent, ' %') },
              { icon: BookOpen, label: 'Leçons terminées (total)', val: metricLabel(stats.totalCompletedLessons) },
              { icon: Award, label: 'Examens niveau réalisés', val: metricLabel(stats.totalLevelExamsTaken) },
              { icon: Award, label: 'Examens niveau réussis', val: metricLabel(stats.totalLevelExamsPassed) },
              { icon: Award, label: 'Moyenne examens /20', val: metricLabel(stats.averageExamScoreOutOf20, '/20') },
              { icon: Stethoscope, label: 'Simulations réalisées', val: metricLabel(stats.totalSimulationsTaken) },
              { icon: PlaySquare, label: 'Vidéos achetées', val: metricLabel(stats.totalVideosPurchased) },
              { icon: Coins, label: 'Pièces distribuées', val: metricLabel(stats.totalCoinsDistributed) },
              { icon: Coins, label: 'Transactions pièces', val: metricLabel(stats.totalTransactions) },
              { icon: Award, label: 'Réussites examen final', val: metricLabel(stats.totalFinalExamsPassed) },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.label}
                  className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <Icon className="h-4 w-4 text-[#F97316] shrink-0" />
                    <span>{card.label}</span>
                  </div>
                  <p className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                    {card.val}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Répartition réelle visuelle sans faux chiffres */}
          <div className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
            <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
              Distinctions et taux de réussite réels
            </h3>
            {[
              {
                label: 'Badges bleus actifs',
                num: stats.totalBlueBadges,
                den: stats.totalUsers,
                color: 'bg-sky-500',
              },
              {
                label: 'Badges d’honneur dorés',
                num: stats.totalHonorBadges,
                den: stats.totalUsers,
                color: 'bg-[#D99B26]',
              },
              {
                label: 'Examens de niveau réussis / tentés',
                num: stats.totalLevelExamsPassed,
                den: stats.totalLevelExamsTaken,
                color: 'bg-emerald-500',
              },
              {
                label: 'Simulations validées / tentées',
                num: stats.totalSimulationsPassed,
                den: stats.totalSimulationsTaken,
                color: 'bg-[#F97316]',
              },
            ].map((bar) => {
              const pct = bar.den > 0 ? Math.round((bar.num / bar.den) * 100) : null;
              return (
                <div key={bar.label} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold tabular-nums">
                    <span className="text-slate-700 dark:text-slate-200">{bar.label}</span>
                    <span className="text-[#0B2559] dark:text-white">
                      {pct === null ? 'Non disponible' : `${bar.num} / ${bar.den} (${pct}%)`}
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${bar.color}`}
                      style={{ width: `${pct ?? 0}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
