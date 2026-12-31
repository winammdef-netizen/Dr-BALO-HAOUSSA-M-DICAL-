import React from 'react';
import { AlertCircle, CheckCircle2, FileEdit, ShieldCheck } from 'lucide-react';
import { VALIDATION_STATUS_LABELS } from '../../constants/curriculum';
import type { ValidationMeta } from '../../types/models';

interface ValidationBadgeProps {
  validation: ValidationMeta;
  compact?: boolean;
}

export const ValidationBadge: React.FC<ValidationBadgeProps> = ({ validation, compact = false }) => {
  const meta = VALIDATION_STATUS_LABELS[validation.status] ?? VALIDATION_STATUS_LABELS.a_verifier;

  const toneClasses = {
    neutral:
      'bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700',
    amber:
      'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-200 dark:border-amber-900',
    blue: 'bg-sky-50 text-[#0B2559] border-sky-200 dark:bg-sky-950/50 dark:text-sky-200 dark:border-sky-900',
    green:
      'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-200 dark:border-emerald-900',
  }[meta.tone];

  const Icon =
    validation.status === 'publie'
      ? ShieldCheck
      : validation.status === 'valide'
        ? CheckCircle2
        : validation.status === 'brouillon'
          ? FileEdit
          : AlertCircle;

  const titleDetail =
    validation.validatorName && validation.validatedAt
      ? `${meta.description} Validé par ${validation.validatorName} le ${validation.validatedAt}.`
      : meta.description;

  if (compact) {
    return (
      <span
        title={titleDetail}
        className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${toneClasses}`}
      >
        <Icon className="h-3 w-3 shrink-0" />
        <span>
          {validation.status === 'a_verifier'
            ? 'À vérifier'
            : validation.status === 'brouillon'
              ? 'Brouillon'
              : validation.status === 'valide'
                ? 'Validé'
                : 'Publié'}
        </span>
      </span>
    );
  }

  return (
    <div
      className={`rounded-xl border px-3.5 py-2.5 text-xs flex items-start gap-2.5 ${toneClasses}`}
    >
      <Icon className="h-4 w-4 shrink-0 mt-0.5" />
      <div className="space-y-0.5">
        <p className="font-bold">{meta.label}</p>
        <p className="opacity-90 leading-relaxed">{meta.description}</p>
        {(validation.validatorName || validation.validatedAt) && (
          <p className="font-medium pt-0.5">
            Validateur : {validation.validatorName ?? 'Non renseigné'}
            {validation.validatedAt ? ` · Le ${validation.validatedAt}` : ''}
          </p>
        )}
      </div>
    </div>
  );
};
