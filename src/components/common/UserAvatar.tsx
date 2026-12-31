import React from 'react';
import { BadgeCheck } from 'lucide-react';

interface UserAvatarProps {
  src?: string | null;
  firstName?: string;
  lastName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  verified?: boolean;
  showVerifiedSlot?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { box: 'h-9 w-9 text-xs', badge: 'h-4 w-4 -bottom-0.5 -right-0.5', icon: 'h-3 w-3' },
  md: { box: 'h-10 w-10 text-sm', badge: 'h-4 w-4 -bottom-0.5 -right-0.5', icon: 'h-3 w-3' },
  lg: { box: 'h-20 w-20 text-xl', badge: 'h-6 w-6 bottom-0 right-0', icon: 'h-4 w-4' },
  xl: { box: 'h-28 w-28 sm:h-32 sm:w-32 text-3xl', badge: 'h-8 w-8 bottom-0.5 right-0.5', icon: 'h-5 w-5' },
};

export const UserAvatar: React.FC<UserAvatarProps> = ({
  src,
  firstName = '',
  lastName = '',
  size = 'md',
  verified = false,
  showVerifiedSlot = false,
  className = '',
}) => {
  const s = SIZE_MAP[size];
  const initials = `${firstName.trim().charAt(0)}${lastName.trim().charAt(0)}`.toUpperCase() || 'U';

  return (
    <span className={`relative inline-flex shrink-0 ${className}`}>
      <span
        className={`${s.box} rounded-full overflow-hidden flex items-center justify-center font-semibold bg-[#0B2559] text-white ring-2 ring-white dark:ring-slate-800 shadow-sm`}
      >
        {src ? (
          <img
            src={src}
            alt={`Photo de profil de ${firstName || 'l’utilisateur'}`}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </span>

      {/* Emplacement officiel du badge bleu de vérification en bas à droite */}
      {verified ? (
        <span
          title="Compte vérifié sur la plateforme (ne constitue pas une qualification médicale)"
          aria-label="Compte vérifié sur la plateforme"
          className={`absolute ${s.badge} rounded-full bg-sky-500 text-white ring-2 ring-white dark:ring-slate-900 flex items-center justify-center shadow-sm`}
        >
          <BadgeCheck className={s.icon} />
        </span>
      ) : showVerifiedSlot ? (
        <span
          title="Emplacement réservé au badge bleu de vérification de la plateforme"
          aria-label="Emplacement du badge de vérification"
          className={`absolute ${s.badge} rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 border border-dashed border-slate-300 dark:border-slate-600 ring-2 ring-white dark:ring-slate-900 flex items-center justify-center`}
        >
          <BadgeCheck className={s.icon} />
        </span>
      ) : null}
    </span>
  );
};
