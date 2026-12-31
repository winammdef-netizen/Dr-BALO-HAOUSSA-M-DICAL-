import React from 'react';
import { Ban, Lock, LogOut, MessageCircle } from 'lucide-react';
import { BRAND } from '../../constants/brand';
import { useAuth } from '../../context/AuthContext';
import { usePlatform } from '../../context/PlatformContext';
import type { AppRoute } from '../../types/models';

interface ProtectedRouteProps {
  children: React.ReactNode;
  requireAdmin?: boolean;
  onNavigate: (route: AppRoute) => void;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requireAdmin = false,
  onNavigate,
}) => {
  const { authReady, user, profile, isAdmin, profileLoading, logout } = useAuth();
  const { settings } = usePlatform();

  if (!authReady || (user && profileLoading)) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 p-8">
        <div className="h-9 w-9 rounded-full border-3 border-slate-200 border-t-[#0B2559] dark:border-slate-700 dark:border-t-[#F97316] animate-spin" />
        <p className="text-sm text-slate-600 dark:text-slate-300">Vérification sécurisée de votre session...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-[#0B2559]/10 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
            Connexion requise
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Cette page est réservée aux utilisateurs connectés. Connectez-vous ou créez votre compte personnel pour y accéder.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <button
              type="button"
              onClick={() => onNavigate('connexion')}
              className="px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-semibold hover:bg-[#EA580C] transition-colors cursor-pointer"
            >
              Se connecter
            </button>
            <button
              type="button"
              onClick={() => onNavigate('accueil')}
              className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-sm font-semibold text-[#0B2559] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Retour à l’accueil
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (requireAdmin && !isAdmin) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
            <Lock className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
            Accès refusé
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Cet espace est strictement réservé à l’administrateur vérifié de la plateforme.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('tableau-de-bord')}
            className="mt-6 px-5 py-2.5 rounded-xl bg-[#0B2559] text-white text-sm font-semibold hover:bg-[#103275] transition-colors cursor-pointer"
          >
            Retour au tableau de bord
          </button>
        </div>
      </div>
    );
  }

  if (profile?.suspended && !isAdmin) {
    const cleanPhone = (settings.contactWhatsapp || BRAND.founder.whatsappNumber).replace(/[^0-9]/g, '');
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="max-w-md w-full rounded-2xl bg-white dark:bg-[#0F1E3A] border border-red-200 dark:border-red-900 p-8 text-center shadow-sm space-y-4">
          <div className="mx-auto h-12 w-12 rounded-xl bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 flex items-center justify-center">
            <Ban className="h-6 w-6" />
          </div>
          <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
            Compte temporairement suspendu
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            L’accès à votre espace apprenant a été suspendu par l’administration. Contactez {settings.contactName || BRAND.founder.fullName} sur WhatsApp pour demander la réactivation.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href={`https://wa.me/${cleanPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              Contacter sur WhatsApp
            </a>
            <button
              type="button"
              onClick={() => {
                void logout().then(() => onNavigate('accueil'));
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold text-[#0B2559] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <LogOut className="h-4 w-4" />
              Se déconnecter
            </button>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
};
