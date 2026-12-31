import React from 'react';
import { BRAND } from '../../constants/brand';
import { usePlatform } from '../../context/PlatformContext';

interface BrandLogoProps {
  variant?: 'nav' | 'card' | 'footer';
  className?: string;
}

/**
 * Affiche le logo officiel DR BALO HAOUSSA MÉDICAL sans jamais le déformer,
 * le recadrer ni altérer ses proportions d'origine.
 */
export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'nav', className = '' }) => {
  const { settings } = usePlatform();
  const heightClass =
    variant === 'nav' ? 'h-11 sm:h-12' : variant === 'footer' ? 'h-12' : 'h-24 sm:h-28';
  const logoSrc = settings.logoUrl || BRAND.officialLogoUrl;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-xl bg-white p-1 shrink-0 ${
        variant === 'card' ? 'p-2 shadow-sm border border-slate-100' : ''
      } ${className}`}
    >
      <img
        src={logoSrc}
        alt={`Logo officiel ${settings.platformName || BRAND.name}`}
        referrerPolicy="no-referrer"
        className={`${heightClass} w-auto object-contain select-none`}
      />
    </span>
  );
};
