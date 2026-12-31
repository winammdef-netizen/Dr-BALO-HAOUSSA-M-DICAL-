import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface ThemeToggleProps {
  compact?: boolean;
  className?: string;
}

/**
 * Sélecteur rapide entre la version Ensoleillée (jour) et la version Nocturne (nuit).
 * Fonctionne instantanément connecté ou déconnecté, avec sauvegarde locale et Firestore.
 */
export const ThemeToggle: React.FC<ThemeToggleProps> = ({ compact = false, className = '' }) => {
  const { theme, toggleTheme } = useAuth();
  const isDark = theme === 'dark';

  if (compact) {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        aria-label={
          isDark
            ? 'Passer en version ensoleillée (jour)'
            : 'Passer en version nocturne (nuit)'
        }
        title={isDark ? 'Version ensoleillée' : 'Version nocturne'}
        className={`h-9 w-9 rounded-xl border flex items-center justify-center transition-all cursor-pointer shrink-0 ${
          isDark
            ? 'border-amber-400/30 bg-slate-800/80 text-amber-300 hover:bg-slate-700'
            : 'border-amber-300/70 bg-amber-50/90 text-amber-600 hover:bg-amber-100'
        } ${className}`}
      >
        {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={
        isDark
          ? 'Activer la version ensoleillée (mode clair)'
          : 'Activer la version nocturne (mode sombre)'
      }
      title={isDark ? 'Basculer vers Ensoleillée' : 'Basculer vers Nocturne'}
      className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-bold transition-all cursor-pointer whitespace-nowrap shrink-0 ${
        isDark
          ? 'border-sky-300/20 bg-slate-900/70 text-sky-100 hover:border-amber-400/40 hover:text-amber-200'
          : 'border-amber-200 bg-white/80 text-[#0B2559] hover:border-amber-400 hover:bg-amber-50/70 shadow-2xs'
      } ${className}`}
    >
      {isDark ? (
        <>
          <Moon className="h-3.5 w-3.5 text-sky-300" />
          <span>Nocturne</span>
        </>
      ) : (
        <>
          <Sun className="h-3.5 w-3.5 text-amber-500" />
          <span>Ensoleillée</span>
        </>
      )}
    </button>
  );
};
