import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { CURRICULUM_LEVELS } from '../../constants/curriculum';
import { FINAL_EXAM_CASES } from '../../data/finalExam';
import { CLINICAL_SIMULATIONS } from '../../data/simulations';
import { adminSaveSimulationOverride } from '../../services/adminService';
import { adminSaveExamConfig } from '../../services/courseService';
import type {
  ExamConfigDoc,
  LinguisticValidationStatus,
  SimulationOverrideDoc,
} from '../../types/models';

interface AdminClinicalSectionProps {
  adminUid: string;
  mode: 'simulations' | 'cas' | 'examens';
  examConfigs: Record<number, ExamConfigDoc>;
  simOverrides: Record<string, SimulationOverrideDoc>;
  onRefresh: () => Promise<void>;
  onFeedback: (status: string | null, error: string | null) => void;
}

export const AdminClinicalSection: React.FC<AdminClinicalSectionProps> = ({
  adminUid,
  mode,
  examConfigs,
  simOverrides,
  onRefresh,
  onFeedback,
}) => {
  const [savingId, setSavingId] = useState<string | null>(null);
  const [localExams, setLocalExams] = useState<Record<number, { passing: number; reward: number }>>(() => {
    const init: Record<number, { passing: number; reward: number }> = {};
    CURRICULUM_LEVELS.forEach((l) => {
      init[l.number] = {
        passing: examConfigs[l.number]?.passingScore ?? l.passingScoreOutOf20,
        reward: examConfigs[l.number]?.coinReward ?? l.coinReward,
      };
    });
    return init;
  });

  if (mode === 'examens') {
    return (
      <div className="space-y-5">
        <div className="rounded-2xl bg-sky-50 dark:bg-sky-950/30 border border-sky-200 dark:border-sky-900 p-4 text-xs text-[#0B2559] dark:text-sky-100">
          <strong>Examen clinique final :</strong> seuil obligatoire fixé côté serveur à <strong>15/20</strong>, récompense unique de <strong>1 000 pièces</strong>, badge d’honneur doré et attestation PDF A4 paysage.
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {CURRICULUM_LEVELS.map((lvl) => {
            const draft = localExams[lvl.number] ?? {
              passing: lvl.passingScoreOutOf20,
              reward: lvl.coinReward,
            };
            return (
              <div
                key={lvl.number}
                className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-3"
              >
                <p className="text-xs font-bold uppercase text-[#F97316]">Niveau {lvl.number}</p>
                <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">{lvl.title}</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold mb-1">Seuil (/20)</label>
                    <input
                      type="number"
                      min={10}
                      max={20}
                      value={draft.passing}
                      onChange={(e) =>
                        setLocalExams((p) => ({
                          ...p,
                          [lvl.number]: { ...draft, passing: Number(e.target.value) || 14 },
                        }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold mb-1">Récompense (pièces)</label>
                    <input
                      type="number"
                      min={0}
                      max={5000}
                      value={draft.reward}
                      onChange={(e) =>
                        setLocalExams((p) => ({
                          ...p,
                          [lvl.number]: { ...draft, reward: Number(e.target.value) || 0 },
                        }))
                      }
                      className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs tabular-nums"
                    />
                  </div>
                </div>
                <button
                  type="button"
                  disabled={savingId === `ex_${lvl.number}`}
                  onClick={() => {
                    setSavingId(`ex_${lvl.number}`);
                    void adminSaveExamConfig({
                      adminUid,
                      levelNumber: lvl.number,
                      passingScore: draft.passing,
                      coinReward: draft.reward,
                    })
                      .then(onRefresh)
                      .then(() => onFeedback(`Seuil de l’examen Niveau ${lvl.number} mis à jour.`, null))
                      .catch(() => onFeedback(null, 'Impossible de sauvegarder le seuil.'))
                      .finally(() => setSavingId(null));
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  Enregistrer
                </button>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (mode === 'cas') {
    return (
      <div className="space-y-4">
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Les 3 cas cliniques inédits utilisés en rotation lors de l’Examen clinique final (seuil 15/20).
        </p>
        {FINAL_EXAM_CASES.map((c) => (
          <article
            key={c.id}
            className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-2"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">{c.title}</h3>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300 text-[11px] font-bold">
                {c.validation.status}
              </span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              <strong>Patient fictif :</strong> {c.patientName}, {c.patientAge} ans · {c.patientCity} — {c.chiefComplaint}
            </p>
            <p className="text-xs text-amber-800 dark:text-amber-300">{c.twistNote}</p>
            <p className="text-[11px] text-slate-500">{c.questions.length} questions cliniques.</p>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {CLINICAL_SIMULATIONS.map((sim) => {
        const ov = simOverrides[sim.id];
        const status: LinguisticValidationStatus = ov?.validationStatus ?? sim.validation.status;
        const published = ov?.published !== false;
        return (
          <article
            key={sim.id}
            className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 flex flex-wrap items-center justify-between gap-4"
          >
            <div className="space-y-1 min-w-0 flex-1">
              <p className="text-xs font-bold text-[#F97316]">
                Niveau {sim.levelNumber} · {sim.difficulty} {sim.mandatory ? '· Obligatoire' : ''}
              </p>
              <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">{sim.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Patient fictif : {sim.patientName} ({sim.patientCity}) · {sim.steps.length} étapes
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <select
                value={status}
                onChange={(e) => {
                  const nextStatus = e.target.value as LinguisticValidationStatus;
                  void adminSaveSimulationOverride(adminUid, {
                    simId: sim.id,
                    title: sim.title,
                    clinicalSummary: sim.clinicalSummary,
                    published,
                    validationStatus: nextStatus,
                    validatorName: ov?.validatorName ?? null,
                  })
                    .then(onRefresh)
                    .then(() => onFeedback(`Statut simulation « ${sim.title} » mis à jour.`, null));
                }}
                className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-bold"
              >
                <option value="brouillon">Brouillon</option>
                <option value="a_verifier">En attente</option>
                <option value="valide">Validé</option>
                <option value="publie">Publié</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  void adminSaveSimulationOverride(adminUid, {
                    simId: sim.id,
                    title: sim.title,
                    clinicalSummary: sim.clinicalSummary,
                    published: !published,
                    validationStatus: status,
                  })
                    .then(onRefresh)
                    .then(() =>
                      onFeedback(`Simulation « ${sim.title} » ${!published ? 'publiée' : 'masquée'}.`, null),
                    );
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  published
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                }`}
              >
                {published ? 'Publiée' : 'Masquée'}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
};
