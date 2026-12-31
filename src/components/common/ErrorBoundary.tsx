import React from 'react';
import { AlertTriangle, RotateCcw } from 'lucide-react';

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Erreur applicative capturée:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#081226] p-6">
          <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-sm">
            <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h1 className="text-xl font-bold text-[#0B2559] dark:text-white">
              Une interruption est survenue
            </h1>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Veuillez actualiser la page pour reprendre votre navigation en toute sécurité.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B2559] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#103275] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Actualiser la page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
