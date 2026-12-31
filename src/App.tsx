import React, { useCallback, useEffect, useState } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { PlatformProvider, usePlatform } from './context/PlatformContext';
import type { AppRoute } from './types/models';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { OfflineIndicator } from './components/common/OfflineIndicator';
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { AboutPage } from './pages/AboutPage';
import { AdminConsolePage } from './pages/AdminConsolePage';
import { AuthPage } from './pages/AuthPage';
import { CoursesPage } from './pages/CoursesPage';
import { DashboardPage } from './pages/DashboardPage';
import { EvaluationHistoryPage } from './pages/EvaluationHistoryPage';
import { FinalExamPage } from './pages/FinalExamPage';
import { HomePage } from './pages/HomePage';
import { LessonDetailPage } from './pages/LessonDetailPage';
import { LevelDetailPage } from './pages/LevelDetailPage';
import { LevelExamPage } from './pages/LevelExamPage';
import { ProfilePage } from './pages/ProfilePage';
import { RewardsPage } from './pages/RewardsPage';
import { SettingsPage } from './pages/SettingsPage';
import { SimulationsPage } from './pages/SimulationsPage';
import { VideoLibraryPage } from './pages/VideoLibraryPage';

const VALID_ROUTES: AppRoute[] = [
  'accueil',
  'mes-cours',
  'niveaux',
  'niveau',
  'lecon',
  'examen-niveau',
  'historique-evaluations',
  'simulations',
  'bibliotheque',
  'evaluations',
  'recompenses',
  'examen-final',
  'a-propos',
  'connexion',
  'tableau-de-bord',
  'profil',
  'parametres',
  'admin',
];

interface ParsedRoute {
  route: AppRoute;
  param?: string;
}

function parseHashRoute(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (!raw) return { route: 'accueil' };
  const [segment, ...rest] = raw.split('/');
  const param = rest.length > 0 ? rest.join('/') : undefined;
  if (VALID_ROUTES.includes(segment as AppRoute)) {
    return { route: segment as AppRoute, param };
  }
  return { route: 'accueil' };
}

const AppContent: React.FC = () => {
  const { isAdmin } = useAuth();
  const { settings } = usePlatform();
  const [routeState, setRouteState] = useState<ParsedRoute>(() => parseHashRoute());
  const { route, param } = routeState;

  useEffect(() => {
    const handleHashChange = () => {
      setRouteState(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = useCallback((nextRoute: AppRoute, nextParam?: string) => {
    const targetHash = nextParam ? `#/${nextRoute}/${nextParam}` : `#/${nextRoute}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
    setRouteState({ route: nextRoute, param: nextParam });
  }, []);

  const renderPage = () => {
    switch (route) {
      case 'accueil':
        return <HomePage onNavigate={navigate} />;
      case 'a-propos':
        return <AboutPage />;
      case 'connexion':
        return <AuthPage onNavigate={navigate} />;
      case 'mes-cours':
      case 'niveaux':
        return <CoursesPage onNavigate={navigate} />;
      case 'niveau': {
        const levelNum = Math.min(6, Math.max(1, Number(param) || 1));
        return <LevelDetailPage levelNumber={levelNum} onNavigate={navigate} />;
      }
      case 'lecon':
        return <LessonDetailPage lessonId={param || 'n1-l1'} onNavigate={navigate} />;
      case 'examen-niveau': {
        const examLevel = Math.min(6, Math.max(1, Number(param) || 1));
        return (
          <ProtectedRoute onNavigate={navigate}>
            <LevelExamPage levelNumber={examLevel} onNavigate={navigate} />
          </ProtectedRoute>
        );
      }
      case 'historique-evaluations':
      case 'evaluations':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <EvaluationHistoryPage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'tableau-de-bord':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <DashboardPage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'profil':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <ProfilePage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'parametres':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <SettingsPage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'admin':
        return (
          <ProtectedRoute requireAdmin onNavigate={navigate}>
            <AdminConsolePage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'simulations':
        return <SimulationsPage onNavigate={navigate} />;
      case 'bibliotheque':
        return <VideoLibraryPage onNavigate={navigate} />;
      case 'recompenses':
        return (
          <ProtectedRoute onNavigate={navigate}>
            <RewardsPage onNavigate={navigate} />
          </ProtectedRoute>
        );
      case 'examen-final':
        return <FinalExamPage onNavigate={navigate} />;
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="relative isolate min-h-screen flex flex-col text-[#0B2559] dark:text-slate-100">
      <div className="ambient-backdrop" aria-hidden="true" />
      <Navbar currentRoute={route} onNavigate={navigate} />
      {settings.maintenanceMode && !isAdmin && (
        <div
          role="status"
          className="bg-amber-50/95 dark:bg-amber-950/75 backdrop-blur-sm border-b border-amber-200 dark:border-amber-800 px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200"
        >
          {settings.maintenanceMessage ||
            'La plateforme est momentanément en maintenance pour amélioration.'}
        </div>
      )}
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <OfflineIndicator />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PlatformProvider>
          <AppContent />
        </PlatformProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
}
