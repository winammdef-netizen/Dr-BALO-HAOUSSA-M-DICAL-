import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { ALL_LESSONS } from '../../data/lessons';
import {
  adminDeleteLessonOverride,
  adminReorderLessons,
  adminSaveFullLessonOverride,
} from '../../services/adminService';
import { uploadMediaToStorage } from '../../services/storageService';
import type {
  CurriculumLessonOverrideDoc,
  LinguisticValidationStatus,
  VocabularyEntry,
} from '../../types/models';
import { AdminConfirmModal } from './AdminConfirmModal';

interface AdminCoursesSectionProps {
  adminUid: string;
  overrides: Record<string, CurriculumLessonOverrideDoc>;
  onRefresh: () => Promise<void>;
  onFeedback: (status: string | null, error: string | null) => void;
}

interface LessonRow {
  lessonId: string;
  levelNumber: number;
  order: number;
  title: string;
  published: boolean;
  validationStatus: LinguisticValidationStatus;
  isCustom: boolean;
}

export const AdminCoursesSection: React.FC<AdminCoursesSectionProps> = ({
  adminUid,
  overrides,
  onRefresh,
  onFeedback,
}) => {
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [editing, setEditing] = useState<CurriculumLessonOverrideDoc | null>(null);
  const [objectivesText, setObjectivesText] = useState('');
  const [explanationsText, setExplanationsText] = useState('');
  const [summaryText, setSummaryText] = useState('');
  const [vocabJson, setVocabJson] = useState<VocabularyEntry[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<LessonRow | null>(null);
  const [deleting, setDeleting] = useState(false);

  const levelRows = useMemo<LessonRow[]>(() => {
    const rows: LessonRow[] = [];
    ALL_LESSONS.filter((l) => l.levelNumber === selectedLevel).forEach((l) => {
      const ov = overrides[l.id];
      if (ov?.deleted) return;
      rows.push({
        lessonId: l.id,
        levelNumber: ov?.levelNumber ?? l.levelNumber,
        order: ov?.order ?? l.order,
        title: ov?.title ?? l.title,
        published: ov?.published !== false,
        validationStatus: ov?.validationStatus ?? l.validation.status,
        isCustom: false,
      });
    });

    Object.values(overrides).forEach((ov) => {
      if (ov.isCustom && !ov.deleted && ov.levelNumber === selectedLevel) {
        rows.push({
          lessonId: ov.lessonId,
          levelNumber: ov.levelNumber,
          order: ov.order,
          title: ov.title,
          published: ov.published !== false,
          validationStatus: ov.validationStatus ?? 'brouillon',
          isCustom: true,
        });
      }
    });

    return rows.sort((a, b) => a.order - b.order);
  }, [selectedLevel, overrides]);

  const openEditor = (row: LessonRow) => {
    const base = ALL_LESSONS.find((l) => l.id === row.lessonId);
    const ov = overrides[row.lessonId];

    const draft: CurriculumLessonOverrideDoc = {
      lessonId: row.lessonId,
      levelNumber: row.levelNumber,
      order: row.order,
      title: row.title,
      validationStatus: ov?.validationStatus ?? base?.validation.status ?? 'a_verifier',
      validatorName: ov?.validatorName ?? base?.validation.validatorName ?? null,
      validatorNotes: ov?.validatorNotes ?? null,
      validatedAt: ov?.validatedAt ?? base?.validation.validatedAt ?? null,
      published: ov?.published !== false,
      isCustom: row.isCustom,
      estimatedMinutes: ov?.estimatedMinutes ?? base?.estimatedMinutes ?? 15,
      introduction: ov?.introduction ?? base?.introduction ?? '',
      objectives: ov?.objectives ?? base?.objectives ?? [],
      explanations: ov?.explanations ?? base?.explanations ?? [],
      summary: ov?.summary ?? base?.summary ?? [],
      usageContext: ov?.usageContext ?? base?.usageContext ?? '',
      illustrationUrl: ov?.illustrationUrl ?? base?.illustrationUrl ?? null,
      audioMaleUrl: ov?.audioMaleUrl ?? null,
      audioFemaleUrl: ov?.audioFemaleUrl ?? null,
      vocabulary: ov?.vocabulary ?? base?.vocabulary ?? [],
      examples: ov?.examples ?? base?.examples ?? [],
      dialogues: ov?.dialogues ?? base?.dialogues ?? [],
      exercises: ov?.exercises ?? base?.exercises ?? [],
      quiz: ov?.quiz ?? base?.quiz ?? [],
    };
    setEditing(draft);
    setObjectivesText((draft.objectives ?? []).join('\n'));
    setExplanationsText((draft.explanations ?? []).join('\n\n'));
    setSummaryText((draft.summary ?? []).join('\n'));
    setVocabJson(draft.vocabulary ?? []);
    onFeedback(null, null);
  };

  const openCreateNew = () => {
    const nextOrder = levelRows.length + 1;
    const newId = `custom_n${selectedLevel}_${Date.now()}`;
    const draft: CurriculumLessonOverrideDoc = {
      lessonId: newId,
      levelNumber: selectedLevel,
      order: nextOrder,
      title: 'Nouvelle leçon',
      validationStatus: 'brouillon',
      published: false,
      isCustom: true,
      estimatedMinutes: 15,
      introduction: '',
      objectives: [],
      explanations: [],
      summary: [],
      usageContext: '',
      illustrationUrl: null,
      audioMaleUrl: null,
      audioFemaleUrl: null,
      vocabulary: [],
    };
    setEditing(draft);
    setObjectivesText('');
    setExplanationsText('');
    setSummaryText('');
    setVocabJson([]);
  };

  const handleSave = async () => {
    if (!editing) return;
    if (!editing.title.trim()) {
      onFeedback(null, 'Le titre de la leçon est obligatoire.');
      return;
    }
    setSaving(true);
    onFeedback(null, null);
    try {
      await adminSaveFullLessonOverride(adminUid, {
        ...editing,
        title: editing.title.trim(),
        objectives: objectivesText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        explanations: explanationsText
          .split(/\n{2,}/)
          .map((s) => s.trim())
          .filter(Boolean),
        summary: summaryText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        vocabulary: vocabJson,
      });
      setEditing(null);
      await onRefresh();
      onFeedback('Leçon enregistrée dans Firestore.', null);
    } catch {
      onFeedback(null, 'Impossible d’enregistrer la leçon.');
    } finally {
      setSaving(false);
    }
  };

  const handleUploadAsset = async (
    field: 'illustrationUrl' | 'audioMaleUrl' | 'audioFemaleUrl',
    file: File,
  ) => {
    if (!editing) return;
    setUploadingField(field);
    onFeedback(null, null);
    try {
      const kind = field === 'illustrationUrl' ? 'illustration' : 'audio';
      const asset = await uploadMediaToStorage({
        file,
        kind,
        scope: `lesson_${editing.lessonId}`,
        refId: field,
        label: `${editing.title} — ${field}`,
        adminUid,
      });
      setEditing((prev) => (prev ? { ...prev, [field]: asset.downloadUrl } : prev));
      onFeedback(`Fichier importé dans Firebase Storage pour « ${editing.title} ».`, null);
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Échec import média.');
    } finally {
      setUploadingField(null);
    }
  };

  const handleTogglePublish = async (row: LessonRow) => {
    const ov = overrides[row.lessonId];
    const base = ALL_LESSONS.find((l) => l.id === row.lessonId);
    try {
      await adminSaveFullLessonOverride(adminUid, {
        ...(ov ?? {
          lessonId: row.lessonId,
          levelNumber: row.levelNumber,
          order: row.order,
          title: row.title,
          validationStatus: base?.validation.status ?? 'a_verifier',
        }),
        published: !row.published,
      });
      await onRefresh();
      onFeedback(`Leçon « ${row.title} » ${!row.published ? 'publiée' : 'dépubliée'}.`, null);
    } catch {
      onFeedback(null, 'Impossible de modifier le statut de publication.');
    }
  };

  const handleMove = async (idx: number, dir: -1 | 1) => {
    const target = levelRows[idx + dir];
    const current = levelRows[idx];
    if (!target || !current) return;
    try {
      await adminReorderLessons(adminUid, current, target);
      await onRefresh();
      onFeedback('Ordre des leçons mis à jour.', null);
    } catch {
      onFeedback(null, 'Échec de la réorganisation.');
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await adminDeleteLessonOverride(
        adminUid,
        deleteTarget.lessonId,
        deleteTarget.title,
        deleteTarget.isCustom,
      );
      setDeleteTarget(null);
      await onRefresh();
      onFeedback(`Leçon « ${deleteTarget.title} » supprimée/masquée.`, null);
    } catch {
      onFeedback(null, 'Impossible de supprimer cette leçon.');
    } finally {
      setDeleting(false);
    }
  };

  if (editing) {
    return (
      <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
            Édition de leçon · {editing.lessonId}
          </h2>
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="text-xs font-bold text-slate-500 hover:underline cursor-pointer"
          >
            ← Retour à la liste
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-xs font-bold mb-1">Titre</label>
            <input
              type="text"
              value={editing.title}
              onChange={(e) => setEditing((p) => (p ? { ...p, title: e.target.value } : p))}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Niveau</label>
            <select
              value={editing.levelNumber}
              onChange={(e) =>
                setEditing((p) => (p ? { ...p, levelNumber: Number(e.target.value) } : p))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  Niveau {n}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Statut linguistique</label>
            <select
              value={editing.validationStatus}
              onChange={(e) =>
                setEditing((p) =>
                  p
                    ? { ...p, validationStatus: e.target.value as LinguisticValidationStatus }
                    : p,
                )
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
            >
              <option value="brouillon">Brouillon</option>
              <option value="a_verifier">En attente de validation</option>
              <option value="valide">Validé (locuteur natif)</option>
              <option value="publie">Publié</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold mb-1">Objectifs (1 par ligne)</label>
            <textarea
              rows={3}
              value={objectivesText}
              onChange={(e) => setObjectivesText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Synthèse / À retenir (1 par ligne)</label>
            <textarea
              rows={3}
              value={summaryText}
              onChange={(e) => setSummaryText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Introduction pédagogique</label>
          <textarea
            rows={2}
            value={editing.introduction ?? ''}
            onChange={(e) => setEditing((p) => (p ? { ...p, introduction: e.target.value } : p))}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Explications détaillées (séparez les paragraphes par une ligne vide)</label>
          <textarea
            rows={4}
            value={explanationsText}
            onChange={(e) => setExplanationsText(e.target.value)}
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
          />
        </div>

        {/* Médias de la leçon (Firebase Storage) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
          {(
            [
              { field: 'illustrationUrl', label: 'Illustration', accept: 'image/*' },
              { field: 'audioMaleUrl', label: 'Audio voix masculine', accept: 'audio/*' },
              { field: 'audioFemaleUrl', label: 'Audio voix féminine', accept: 'audio/*' },
            ] as const
          ).map((m) => (
            <div key={m.field} className="space-y-2">
              <label className="block text-xs font-bold">{m.label}</label>
              <input
                type="url"
                value={editing[m.field] ?? ''}
                placeholder="URL Firebase Storage"
                onChange={(e) =>
                  setEditing((p) => (p ? { ...p, [m.field]: e.target.value.trim() || null } : p))
                }
                className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-[11px]"
              />
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2559] text-white text-[11px] font-bold cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                {uploadingField === m.field ? 'Import...' : 'Importer'}
                <input
                  type="file"
                  accept={m.accept}
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) void handleUploadAsset(m.field, f);
                    e.target.value = '';
                  }}
                />
              </label>
            </div>
          ))}
        </div>

        {/* Vocabulaire français-haoussa + phonétique */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
              Vocabulaire français–haoussa ({vocabJson.length})
            </h3>
            <button
              type="button"
              onClick={() =>
                setVocabJson((prev) => [
                  ...prev,
                  {
                    id: `v_${Date.now()}`,
                    french: '',
                    hausa: '',
                    phonetic: '',
                    validation: { status: 'a_verifier', validatorName: null, validatedAt: null },
                    audio: { maleUrl: null, femaleUrl: null, allowDownload: false },
                  },
                ])
              }
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer"
            >
              <Plus className="h-3.5 w-3.5" />
              Ajouter un mot
            </button>
          </div>
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {vocabJson.map((v, i) => (
              <div key={v.id} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  placeholder="Français"
                  value={v.french}
                  onChange={(e) =>
                    setVocabJson((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, french: e.target.value } : item)),
                    )
                  }
                  className="sm:col-span-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Haoussa nigérien"
                  value={v.hausa}
                  onChange={(e) =>
                    setVocabJson((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, hausa: e.target.value } : item)),
                    )
                  }
                  className="sm:col-span-4 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  placeholder="Phonétique"
                  value={v.phonetic}
                  onChange={(e) =>
                    setVocabJson((prev) =>
                      prev.map((item, idx) => (idx === i ? { ...item, phonetic: e.target.value } : item)),
                    )
                  }
                  className="sm:col-span-3 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-2.5 py-1.5 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setVocabJson((prev) => prev.filter((_, idx) => idx !== i))}
                  className="sm:col-span-1 text-red-500 flex justify-center cursor-pointer"
                  aria-label="Retirer"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <label className="inline-flex items-center gap-2 text-sm font-semibold cursor-pointer">
          <input
            type="checkbox"
            checked={editing.published !== false}
            onChange={(e) => setEditing((p) => (p ? { ...p, published: e.target.checked } : p))}
          />
          <span>Leçon publiée et visible par les apprenants</span>
        </label>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => setEditing(null)}
            className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="button"
            disabled={saving}
            onClick={() => void handleSave()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] disabled:opacity-50 cursor-pointer"
          >
            <Save className="h-4 w-4" />
            {saving ? 'Enregistrement...' : 'Enregistrer la leçon'}
          </button>
        </div>
      </section>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => setSelectedLevel(n)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                selectedLevel === n
                  ? 'bg-[#0B2559] text-white'
                  : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
              }`}
            >
              Niveau {n}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={openCreateNew}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          Nouvelle leçon
        </button>
      </div>

      <div className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800">
        {levelRows.map((row, idx) => (
          <div
            key={row.lessonId}
            className="p-4 flex flex-wrap items-center justify-between gap-3"
          >
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs font-bold text-[#F97316]">
                <span className="tabular-nums">Leçon {row.order}</span>
                <span className="text-slate-400">·</span>
                <span className="text-slate-500 dark:text-slate-400">{row.validationStatus}</span>
                {!row.published && (
                  <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px]">
                    Masquée
                  </span>
                )}
              </div>
              <p className="text-sm font-extrabold text-[#0B2559] dark:text-white truncate">
                {row.title}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => void handleMove(idx, -1)}
                title="Monter"
                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === levelRows.length - 1}
                onClick={() => void handleMove(idx, 1)}
                title="Descendre"
                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center disabled:opacity-30 cursor-pointer"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => void handleTogglePublish(row)}
                title={row.published ? 'Dépublier' : 'Publier'}
                className="h-8 w-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center cursor-pointer"
              >
                {row.published ? (
                  <Eye className="h-3.5 w-3.5 text-emerald-600" />
                ) : (
                  <EyeOff className="h-3.5 w-3.5 text-slate-400" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openEditor(row)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0B2559] text-white text-xs font-bold cursor-pointer"
              >
                <Edit3 className="h-3.5 w-3.5" />
                Modifier
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(row)}
                title="Supprimer"
                className="h-8 w-8 rounded-lg border border-red-200 dark:border-red-900 text-red-600 flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <AdminConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Supprimer cette leçon ?"
        description={`La leçon « ${deleteTarget?.title ?? ''} » sera supprimée (ou masquée s’il s’agit d’une leçon intégrée du programme officiel).`}
        confirmLabel="Supprimer"
        destructive
        busy={deleting}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => void confirmDelete()}
      />
    </div>
  );
};
