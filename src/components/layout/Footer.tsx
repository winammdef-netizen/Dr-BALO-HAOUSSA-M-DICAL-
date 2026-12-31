import React from 'react';
import { MessageCircle } from 'lucide-react';
import { BRAND } from '../../constants/brand';
import { usePlatform } from '../../context/PlatformContext';
import type { AppRoute } from '../../types/models';
import { BrandLogo } from '../common/BrandLogo';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface FooterProps {
  onNavigate: (route: AppRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { settings } = usePlatform();
  const whatsappDisplay = settings.contactWhatsapp || BRAND.founder.whatsappDisplay;
  const whatsappDigits = whatsappDisplay.replace(/[^0-9]/g, '') || BRAND.founder.whatsappNumber;
  return (
    <footer className="bg-white/60 dark:bg-[#050C1C]/72 backdrop-blur-md border-t border-amber-900/10 dark:border-sky-200/10 transition-colors">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => onNavigate('accueil')}
              className="inline-flex cursor-pointer"
            >
              <BrandLogo variant="footer" />
            </button>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-sm leading-relaxed">
              {settings.slogan || BRAND.slogan}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Langue enseignée : {BRAND.taughtLanguage} · Interface : {BRAND.interfaceLanguage}
            </p>
            <div className="pt-1">
              <PWAInstallButton compact />
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">Plateforme</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('accueil')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('niveaux')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Les 6 niveaux
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('simulations')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Simulations cliniques
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bibliotheque')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Bibliothèque vidéo
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-[#0B2559] dark:text-white">Informations & contact</h3>
            <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('a-propos')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  À propos & fondateur
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('connexion')}
                  className="hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
                >
                  Connexion / Inscription
                </button>
              </li>
            </ul>
            <a
              href={`https://wa.me/${whatsappDigits}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp · {whatsappDisplay}
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span>
            {settings.platformName || BRAND.name} · Version {BRAND.version}
          </span>
          <span>{BRAND.copyright}</span>
        </div>
      </div>
    </footer>
  );
};
