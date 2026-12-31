import React, { useMemo, useState } from 'react';
import { CheckCircle2, Save, ShieldAlert } from 'lucide-react';
import {
  adminSaveTranslationValidationEntry,
  buildDefaultValidationRows,
} from '../../services/adminService';
import type {
  LinguisticValidationStatus,
  TranslationValidationEntry,
} from '../../types/models';

interface AdminValidationSectionProps {
  adminUid: string;
  entries: TranslationValidationEntry[];
  onRefresh: () => Promise<void>;
  onFeedback: (status: string | null, error: string | null) => void;
  mode: 'traductions' | 'validation';
}

export const AdminValidationSection: React.FC<AdminValidationSectionProps> = ({
  adminUid,
  entries,
  onRefresh,
  onFeedback,
  mode,
}) => {
  const [filterStatus, setFilterStatus] = useState<'all' | LinguisticValidationStatus>(
    mode === 'validation' ? 'a_verifier' : 'all',
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<TranslationValidationEntry | null>(null);
  const [saving, setSaving] = useState(false);

  const mergedRows = useMemo(() => {
    const byId = new Map<string, TranslationValidationEntry>();
    buildDefaultValidationRows().forEach((row) => byId.set(row.id, row));
    entries.forEach((e) => byId.set(e.id, e));
    return Array.from(byId.values());
  }, [entries]);

  const filtered = useMemo(() => {
    if (filterStatus === 'all') return mergedRows;
    return mergedRows.filter((r) => r.status === filterStatus);
  }, [mergedRows, filterStatus]);

  const startEdit = (row: TranslationValidationEntry) => {
    setEditingId(row.id);
    setDraft({ ...row });
    onFeedback(null, null);
  };

  const handleSave = async () => {
    if (!draft) return;
    if ((draft.status === 'valide' || draft.status === 'publie') && !draft.validatorName?.trim()) {
      onFeedback(
        null,
        'Indiquez le nom réel du locuteur natif du Niger avant de marquer ce contenu comme validé ou publié.',
      );
      return;
    }
    setSaving(true);
    try {
      await adminSaveTranslationValidationEntry(adminUid, draft);
      setEditingId(null);
      setDraft(null);
      await onRefresh();
      onFeedback('Statut et traduction enregistrés dans Firestore.', null);
    } catch {
      onFeedback(null, 'Impossible d’enregistrer la validation.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white flex items-center gap-2">
            {mode === 'validation' ? (
              <ShieldAlert className="h-5 w-5 text-[#F97316]" />
            ) : (
              <CheckCircle2 className="h-5 w-5 text-sky-600" />
            )}
            {mode === 'validation'
              ? 'Validation linguistique centralisée (haoussa nigérien)'
              : 'Gestion individuelle des traductions haoussa'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Aucun contenu ne peut être marqué « Validé » ou « Publié » sans le nom réel du validateur natif.
          </p>
        </div>

        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | LinguisticValidationStatus)}
          className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
        >
          <option value="all">Tous les statuts ({mergedRows.length})</option>
          <option value="brouillon">Brouillon</option>
          <option value="a_verifier">En attente de validation</option>
          <option value="valide">Validé (locuteur natif)</option>
          <option value="publie">Publié</option>
        </select>
      </div>

      <div className="space-y-3">
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-8 text-center text-sm text-slate-500">
            Aucun contenu dans cette file de validation.
          </div>
        ) : (
          filtered.map((row) => {
            const isEditing = editingId === row.id && draft;
            return (
              <article
                key={row.id}
                className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-[#F97316] uppercase">{row.scope}</p>
                    <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                      {row.label}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        row.status === 'valide' || row.status === 'publie'
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : row.status === 'a_verifier'
                            ? 'bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                      }`}
                    >
                      {row.status === 'a_verifier'
                        ? 'En attente'
                        : row.status === 'valide'
                          ? 'Validé'
                          : row.status === 'publie'
                            ? 'Publié'
                            : 'Brouillon'}
                    </span>
                    {!isEditing && (
                      <button
                        type="button"
                        onClick={() => startEdit(row)}
                        className="px-3 py-1.5 rounded-lg bg-[#0B2559] text-white text-xs font-bold cursor-pointer"
                      >
                        Examiner
                      </button>
                    )}
                  </div>
                </div>

                {!isEditing ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 dark:text-slate-300">
                    <p><strong>FR :</strong> {row.french}</p>
                    <p><strong>HA :</strong> {row.hausa}</p>
                    <p><strong>Phon. :</strong> <em>{row.phonetic}</em></p>
                  </div>
                ) : (
                  <div className="space-y-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <input
                        type="text"
                        placeholder="Français"
                        value={draft.french}
                        onChange={(e) => setDraft((p) => (p ? { ...p, french: e.target.value } : p))}
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Haoussa nigérien"
                        value={draft.hausa}
                        onChange={(e) => setDraft((p) => (p ? { ...p, hausa: e.target.value } : p))}
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Phonétique"
                        value={draft.phonetic}
                        onChange={(e) =>
                          setDraft((p) => (p ? { ...p, phonetic: e.target.value } : p))
                        }
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <select
                        value={draft.status}
                        onChange={(e) =>
                          setDraft((p) =>
                            p ? { ...p, status: e.target.value as LinguisticValidationStatus } : p,
                          )
                        }
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
                      >
                        <option value="brouillon">Brouillon</option>
                        <option value="a_verifier">En attente de validation</option>
                        <option value="valide">Validé (locuteur natif du Niger)</option>
                        <option value="publie">Publié</option>
                      </select>
                      <input
                        type="text"
                        placeholder="Nom du validateur natif (obligatoire si validé)"
                        value={draft.validatorName ?? ''}
                        onChange={(e) =>
                          setDraft((p) => (p ? { ...p, validatorName: e.target.value } : p))
                        }
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        placeholder="Observation / remarque"
                        value={draft.notes}
                        onChange={(e) => setDraft((p) => (p ? { ...p, notes: e.target.value } : p))}
                        className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setDraft(null);
                        }}
                        className="px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
                      >
                        Annuler
                      </button>
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => void handleSave()}
                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-[#F97316] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        <Save className="h-3.5 w-3.5" />
                        {saving ? 'Enregistrement...' : 'Enregistrer'}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })
        )}
      </div>
    </div>
  );
};
