import React, { useState } from 'react';
import { Coins, LogIn, Menu, Settings, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import type { AppRoute } from '../../types/models';
import { BrandLogo } from '../common/BrandLogo';
import { ThemeToggle } from '../common/ThemeToggle';
import { UserAvatar } from '../common/UserAvatar';

interface NavbarProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
}

const PUBLIC_LINKS: { route: AppRoute; label: string }[] = [
  { route: 'accueil', label: 'Accueil' },
  { route: 'niveaux', label: 'Niveaux' },
  { route: 'simulations', label: 'Simulations' },
  { route: 'bibliotheque', label: 'Bibliothèque' },
  { route: 'a-propos', label: 'À propos' },
];

const AUTH_LINKS: { route: AppRoute; label: string }[] = [
  { route: 'tableau-de-bord', label: 'Tableau de bord' },
  { route: 'mes-cours', label: 'Mes cours' },
  { route: 'simulations', label: 'Simulations' },
  { route: 'bibliotheque', label: 'Bibliothèque' },
  { route: 'historique-evaluations', label: 'Évaluations' },
  { route: 'a-propos', label: 'À propos' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute, onNavigate }) => {
  const { user, profile, avatarUrl } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = user ? AUTH_LINKS : PUBLIC_LINKS;

  const isRouteActive = (linkRoute: AppRoute) => {
    if (currentRoute === linkRoute) return true;
    if (
      (linkRoute === 'mes-cours' || linkRoute === 'niveaux') &&
      ['mes-cours', 'niveaux', 'niveau', 'lecon', 'examen-niveau'].includes(currentRoute)
    ) {
      return true;
    }
    if (
      linkRoute === 'historique-evaluations' &&
      (currentRoute === 'evaluations' || currentRoute === 'historique-evaluations')
    ) {
      return true;
    }
    return false;
  };

  const handleGo = (route: AppRoute) => {
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/75 dark:bg-[#061126]/72 backdrop-blur-xl border-b border-amber-900/10 dark:border-sky-200/10 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1 : Logo officiel */}
        <button
          type="button"
          onClick={() => handleGo(user ? 'tableau-de-bord' : 'accueil')}
          className="inline-flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] rounded-xl cursor-pointer"
          aria-label="DR BALO HAOUSSA MÉDICAL — Retour à l'accueil"
        >
          <BrandLogo variant="nav" />
        </button>

        {/* Zone 2 : Navigation principale */}
        <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6 lg:gap-7">
          {navLinks.map((item) => {
            const active = isRouteActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`relative py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'text-[#0B2559] dark:text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-[#0B2559] dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#F97316]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3 : Action principale ou accès direct au profil complet */}
        <div className="flex items-center gap-2 shrink-0">
          <ThemeToggle className="hidden lg:inline-flex" />
          <ThemeToggle compact className="lg:hidden" />
          {user ? (
            <>
              <button
                type="button"
                onClick={() => handleGo('recompenses')}
                title="Voir mes pièces et récompenses"
                aria-label="Voir mes pièces et récompenses"
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-extrabold tabular-nums transition-colors cursor-pointer ${
                  currentRoute === 'recompenses'
                    ? 'border-[#D99B26] bg-[#D99B26]/15 text-[#0B2559] dark:text-[#FBBF24]'
                    : 'border-[#D99B26]/50 bg-[#D99B26]/10 text-[#0B2559] dark:text-[#FBBF24] hover:bg-[#D99B26]/20'
                }`}
              >
                <Coins className="h-4 w-4 text-[#D99B26]" />
                <span>{(profile?.coins ?? 0).toLocaleString('fr-FR')}</span>
              </button>
              <button
                type="button"
                onClick={() => handleGo('parametres')}
                aria-label="Paramètres"
                title="Paramètres"
                className={`hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                  currentRoute === 'parametres'
                    ? 'bg-[#0B2559]/10 text-[#0B2559] dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Settings className="h-5 w-5" />
              </button>

              {/* Clic avatar => page complète « Mon profil » (pas un menu déroulant) */}
              <button
                type="button"
                onClick={() => handleGo('profil')}
                title="Accéder à Mon profil"
                aria-label="Accéder à Mon profil"
                className={`inline-flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316] transition-transform hover:scale-105 cursor-pointer ${
                  currentRoute === 'profil' ? 'ring-2 ring-[#F97316] ring-offset-2 dark:ring-offset-[#081226]' : ''
                }`}
              >
                <UserAvatar
                  src={avatarUrl}
                  firstName={profile?.firstName || ''}
                  lastName={profile?.lastName || ''}
                  size="md"
                  verified={Boolean(profile?.verified)}
                />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => handleGo('connexion')}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-[#0B2559]/25 dark:border-slate-600 text-sm font-semibold text-[#0B2559] dark:text-white hover:bg-[#0B2559] hover:text-white dark:hover:bg-white dark:hover:text-[#0B2559] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              Se connecter
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            className="md:hidden h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile Android */}
      {mobileOpen && (
        <div className="md:hidden border-t border-amber-900/10 dark:border-sky-200/10 bg-white/92 dark:bg-[#061126]/92 backdrop-blur-xl px-4 py-4 space-y-1">
          {navLinks.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleGo(item.route)}
                className={`w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B2559]/10 text-[#0B2559] dark:bg-slate-800 dark:text-white'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <div className="pt-2 mt-2 border-t border-slate-100 dark:border-slate-800 space-y-1">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => handleGo('recompenses')}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  <span>Mes récompenses</span>
                  <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#D99B26] tabular-nums">
                    <Coins className="h-3.5 w-3.5" />
                    {(profile?.coins ?? 0).toLocaleString('fr-FR')}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('profil')}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0B2559] dark:text-white hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  Mon profil
                </button>
                <button
                  type="button"
                  onClick={() => handleGo('parametres')}
                  className="w-full text-left px-3 py-2.5 rounded-xl text-sm font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60 cursor-pointer"
                >
                  Paramètres
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => handleGo('connexion')}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] cursor-pointer"
              >
                <LogIn className="h-4 w-4" />
                Se connecter
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
