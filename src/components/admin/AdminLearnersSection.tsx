import React, { useMemo, useState } from 'react';
import {
  BadgeCheck,
  Ban,
  CheckCircle2,
  Coins,
  PlaySquare,
  Search,
  Send,
  UserCheck,
} from 'lucide-react';
import {
  adminFetchLearnerDetails,
  adminToggleUserSuspension,
  type LearnerInspectionData,
} from '../../services/adminService';
import {
  adminDistributeCoins,
  adminToggleBlueBadge,
  computeAssiduityLevel,
} from '../../services/economyService';
import type { UserProfile } from '../../types/models';
import { UserAvatar } from '../common/UserAvatar';
import { AdminConfirmModal } from './AdminConfirmModal';

interface AdminLearnersSectionProps {
  adminUid: string;
  learners: UserProfile[];
  onRefresh: () => Promise<void>;
  onFeedback: (status: string | null, error: string | null) => void;
}

export const AdminLearnersSection: React.FC<AdminLearnersSectionProps> = ({
  adminUid,
  learners,
  onRefresh,
  onFeedback,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedUid, setSelectedUid] = useState<string>('');
  const [details, setDetails] = useState<LearnerInspectionData | null>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const [amountInput, setAmountInput] = useState('');
  const [reasonInput, setReasonInput] = useState('');
  const [distributing, setDistributing] = useState(false);
  const [badgeBusy, setBadgeBusy] = useState(false);
  const [suspendTarget, setSuspendTarget] = useState<UserProfile | null>(null);
  const [suspendReason, setSuspendReason] = useState('');
  const [suspending, setSuspending] = useState(false);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return learners.filter((l) => {
      if (!q) return true;
      return (
        l.firstName.toLowerCase().includes(q) ||
        l.lastName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q)
      );
    });
  }, [learners, searchQuery]);

  const selected = useMemo(
    () => learners.find((l) => l.uid === selectedUid) ?? null,
    [learners, selectedUid],
  );

  const selectLearner = async (l: UserProfile) => {
    setSelectedUid(l.uid);
    setLoadingDetails(true);
    setDetails(null);
    onFeedback(null, null);
    try {
      const data = await adminFetchLearnerDetails(l.uid);
      setDetails(data);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleDistribute = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected) return;
    onFeedback(null, null);
    const amount = Number(amountInput);
    if (!Number.isInteger(amount) || amount <= 0) {
      onFeedback(null, 'Saisissez un montant entier strictement positif.');
      return;
    }
    if (!reasonInput.trim()) {
      onFeedback(null, 'Le motif de la récompense est obligatoire.');
      return;
    }
    setDistributing(true);
    try {
      const name = `${selected.firstName} ${selected.lastName}`.trim() || selected.email;
      const res = await adminDistributeCoins({
        adminUid,
        targetUid: selected.uid,
        targetName: name,
        amount,
        reason: reasonInput.trim(),
      });
      onFeedback(
        `+${amount.toLocaleString('fr-FR')} pièces attribuées à ${name}. Votre solde admin : ${res.adminBalanceAfter.toLocaleString('fr-FR')} pièces.`,
        null,
      );
      setAmountInput('');
      setReasonInput('');
      await onRefresh();
      const updated = await adminFetchLearnerDetails(selected.uid);
      setDetails(updated);
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Échec de la distribution.');
    } finally {
      setDistributing(false);
    }
  };

  const handleToggleBadge = async (target: UserProfile) => {
    setBadgeBusy(true);
    onFeedback(null, null);
    try {
      const next = !target.verified;
      const name = `${target.firstName} ${target.lastName}`.trim() || target.email;
      await adminToggleBlueBadge({
        adminUid,
        targetUid: target.uid,
        targetName: name,
        verified: next,
      });
      onFeedback(`Badge bleu ${next ? 'activé' : 'désactivé'} pour ${name}.`, null);
      await onRefresh();
    } catch {
      onFeedback(null, 'Impossible de modifier le badge bleu.');
    } finally {
      setBadgeBusy(false);
    }
  };

  const confirmSuspension = async () => {
    if (!suspendTarget) return;
    setSuspending(true);
    onFeedback(null, null);
    try {
      const next = !suspendTarget.suspended;
      const name = `${suspendTarget.firstName} ${suspendTarget.lastName}`.trim() || suspendTarget.email;
      await adminToggleUserSuspension({
        adminUid,
        targetUid: suspendTarget.uid,
        targetName: name,
        suspended: next,
        reason: suspendReason.trim() || undefined,
      });
      onFeedback(`Compte ${next ? 'suspendu' : 'réactivé'} : ${name}.`, null);
      setSuspendTarget(null);
      setSuspendReason('');
      await onRefresh();
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Action impossible.');
    } finally {
      setSuspending(false);
    }
  };

  const xp = selected
    ? computeAssiduityLevel({
        completedLessons: selected.completedLessonsCount,
        passedLevelExams: selected.passedLevelExamsCount,
        completedSimulations: selected.completedSimulationsCount,
        finalExamPassed: Boolean(selected.honorBadgeAwarded),
      })
    : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Liste des inscrits */}
      <section className="lg:col-span-5 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white">
            Utilisateurs inscrits ({learners.length})
          </h2>
        </div>

        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Nom, prénom ou e-mail..."
            className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 pl-10 pr-4 py-2 text-sm"
          />
        </div>

        <div className="max-h-[520px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-xs text-slate-500">Aucun utilisateur trouvé.</p>
          ) : (
            filtered.map((l) => {
              const active = selectedUid === l.uid;
              return (
                <button
                  key={l.uid}
                  type="button"
                  onClick={() => void selectLearner(l)}
                  className={`w-full text-left py-3 px-2.5 rounded-xl flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    active
                      ? 'bg-sky-50 dark:bg-sky-950/50'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <UserAvatar
                      src={null}
                      firstName={l.firstName}
                      lastName={l.lastName}
                      size="sm"
                      verified={l.verified}
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#0B2559] dark:text-white truncate">
                        {`${l.firstName} ${l.lastName}`.trim() || l.email}
                        {l.role === 'ADMINISTRATEUR' ? ' (Admin)' : ''}
                      </p>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        {l.email} · {l.suspended ? 'Suspendu' : `Niv. ${l.currentLevel}`}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-[#D99B26] tabular-nums shrink-0">
                    {(l.coins ?? 0).toLocaleString('fr-FR')}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </section>

      {/* Dossier apprenant complet */}
      <section className="lg:col-span-7 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-6">
        {!selected ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Sélectionnez un utilisateur dans la liste pour consulter son dossier complet (progression, examens, simulations, achats vidéo, badge bleu, distribution de pièces et suspension).
          </p>
        ) : (
          <>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-center gap-4">
                <UserAvatar
                  src={null}
                  firstName={selected.firstName}
                  lastName={selected.lastName}
                  size="lg"
                  verified={selected.verified}
                />
                <div>
                  <h2 className="text-xl font-extrabold text-[#0B2559] dark:text-white">
                    {`${selected.firstName} ${selected.lastName}`.trim() || selected.email}
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{selected.email}</p>
                  <div className="mt-1.5 flex flex-wrap gap-2 text-[11px] font-bold">
                    <span className="px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-[#0B2559] dark:text-sky-200">
                      {selected.role}
                    </span>
                    {selected.suspended && (
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300">
                        Compte suspendu
                      </span>
                    )}
                    {selected.honorBadgeAwarded && (
                      <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
                        Badge d’honneur doré
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={badgeBusy}
                  onClick={() => void handleToggleBadge(selected)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer disabled:opacity-50 ${
                    selected.verified
                      ? 'bg-sky-100 text-sky-900 dark:bg-sky-950/60 dark:text-sky-200'
                      : 'bg-[#0B2559] text-white'
                  }`}
                >
                  <BadgeCheck className="h-3.5 w-3.5" />
                  {selected.verified ? 'Retirer badge bleu' : 'Activer badge bleu'}
                </button>
                {selected.uid !== adminUid && (
                  <button
                    type="button"
                    onClick={() => {
                      setSuspendTarget(selected);
                      setSuspendReason('');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer ${
                      selected.suspended
                        ? 'bg-emerald-600 text-white'
                        : 'border border-red-300 text-red-600 hover:bg-red-50 dark:border-red-800 dark:text-red-400'
                    }`}
                  >
                    {selected.suspended ? (
                      <>
                        <UserCheck className="h-3.5 w-3.5" />
                        Réactiver
                      </>
                    ) : (
                      <>
                        <Ban className="h-3.5 w-3.5" />
                        Suspendre
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Indicateurs réels */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-[11px] text-slate-500">Solde</p>
                <p className="text-base font-extrabold text-[#D99B26] inline-flex items-center gap-1">
                  <Coins className="h-4 w-4" />
                  {(selected.coins ?? 0).toLocaleString('fr-FR')}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-[11px] text-slate-500">Assiduité</p>
                <p className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  Niv. {xp?.level ?? 1} ({xp?.totalXp ?? 0} XP)
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-[11px] text-slate-500">Leçons</p>
                <p className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  {selected.completedLessonsCount} / 48 ({selected.progressPercent}%)
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-3">
                <p className="text-[11px] text-slate-500">Examens / Sims</p>
                <p className="text-base font-extrabold text-[#0B2559] dark:text-white">
                  {selected.passedLevelExamsCount}/6 · {selected.completedSimulationsCount} sim
                </p>
              </div>
            </div>

            {/* Distribution de pièces */}
            {selected.uid !== adminUid && (
              <form
                onSubmit={(e) => void handleDistribute(e)}
                className="rounded-2xl border border-slate-200 dark:border-slate-700 p-4 space-y-3"
              >
                <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
                  Distribuer des pièces (débité de votre solde admin)
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="number"
                    min={1}
                    step={1}
                    required
                    value={amountInput}
                    onChange={(e) => setAmountInput(e.target.value)}
                    placeholder="Montant"
                    className="rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm tabular-nums"
                  />
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={reasonInput}
                    onChange={(e) => setReasonInput(e.target.value)}
                    placeholder="Motif obligatoire"
                    className="sm:col-span-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={distributing}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] disabled:opacity-50 cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                  {distributing ? 'Transfert...' : 'Distribuer des pièces'}
                </button>
              </form>
            )}

            {/* Détails Firestore */}
            {loadingDetails ? (
              <div className="h-24 rounded-xl bg-slate-100 dark:bg-slate-800 animate-pulse" />
            ) : details ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
                  <p className="font-extrabold text-[#0B2559] dark:text-white flex items-center gap-1.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    Examens & Simulations
                  </p>
                  <p>Tentatives examens niveau : <strong>{details.examAttempts.length}</strong></p>
                  <p>Tentatives simulations : <strong>{details.simulationAttempts.length}</strong></p>
                  <p>Tentatives examen final : <strong>{details.finalExamAttempts.length}</strong></p>
                  <p>Attestations délivrées : <strong>{details.certificates.length}</strong></p>
                </div>
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4 space-y-2">
                  <p className="font-extrabold text-[#0B2559] dark:text-white flex items-center gap-1.5">
                    <PlaySquare className="h-4 w-4 text-[#F97316]" />
                    Achats vidéo & Transactions
                  </p>
                  <p>Vidéos achetées : <strong>{details.videoPurchases.length}</strong></p>
                  <p>Transactions pièces : <strong>{details.transactions.length}</strong></p>
                  {details.videoPurchases.slice(0, 3).map((vp) => (
                    <p key={vp.id} className="truncate text-slate-600 dark:text-slate-300">
                      • {vp.videoTitle} ({vp.price} pièces)
                    </p>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        )}
      </section>

      <AdminConfirmModal
        isOpen={Boolean(suspendTarget)}
        title={
          suspendTarget?.suspended
            ? 'Réactiver ce compte apprenant ?'
            : 'Suspendre ce compte apprenant ?'
        }
        description={
          suspendTarget?.suspended
            ? `Le compte de ${suspendTarget.email} pourra de nouveau accéder à ses cours et récompenses.`
            : `Le compte de ${suspendTarget?.email ?? ''} sera temporairement bloqué côté serveur et interface. Indiquez un motif facultatif avant de confirmer.`
        }
        confirmLabel={suspendTarget?.suspended ? 'Réactiver' : 'Suspendre'}
        destructive={!suspendTarget?.suspended}
        busy={suspending}
        onCancel={() => setSuspendTarget(null)}
        onConfirm={() => void confirmSuspension()}
      />
    </div>
  );
};
