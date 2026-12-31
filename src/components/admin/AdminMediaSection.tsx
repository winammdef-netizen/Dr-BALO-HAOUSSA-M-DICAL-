import React, { useState } from 'react';
import {
  Database,
  Plus,
  Save,
  Trash2,
  Upload,
} from 'lucide-react';
import { adminDeleteVideoCatalogItem } from '../../services/adminService';
import {
  adminSaveVideoCatalogItem,
  adminSeedDefaultVideoCatalog,
} from '../../services/economyService';
import {
  deleteMediaAsset,
  uploadMediaToStorage,
} from '../../services/storageService';
import type {
  MediaAssetRecord,
  VideoCatalogItem,
  VideoPurchaseRecord,
} from '../../types/models';
import { AdminConfirmModal } from './AdminConfirmModal';

interface AdminMediaSectionProps {
  adminUid: string;
  mode: 'illustrations' | 'audios' | 'videos' | 'prix';
  videos: VideoCatalogItem[];
  purchases: VideoPurchaseRecord[];
  mediaAssets: MediaAssetRecord[];
  onRefresh: () => Promise<void>;
  onFeedback: (status: string | null, error: string | null) => void;
}

export const AdminMediaSection: React.FC<AdminMediaSectionProps> = ({
  adminUid,
  mode,
  videos,
  purchases,
  mediaAssets,
  onRefresh,
  onFeedback,
}) => {
  const [localVideos, setLocalVideos] = useState<VideoCatalogItem[]>(videos);
  const [uploadLabel, setUploadLabel] = useState('');
  const [uploadRefId, setUploadRefId] = useState('n1-l1');
  const [uploadPct, setUploadPct] = useState<number | null>(null);
  const [savingVidId, setSavingVidId] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);
  const [deleteMediaTarget, setDeleteMediaTarget] = useState<MediaAssetRecord | null>(null);
  const [deleteVideoTarget, setDeleteVideoTarget] = useState<VideoCatalogItem | null>(null);

  React.useEffect(() => {
    setLocalVideos(videos);
  }, [videos]);

  const handleGenericUpload = async (
    kind: 'audio' | 'illustration',
    file: File,
  ) => {
    setUploadPct(0);
    onFeedback(null, null);
    try {
      await uploadMediaToStorage({
        file,
        kind,
        scope: 'admin_library',
        refId: uploadRefId.trim() || 'general',
        label: uploadLabel.trim() || file.name,
        adminUid,
        onProgress: setUploadPct,
      });
      setUploadLabel('');
      await onRefresh();
      onFeedback(`Fichier ${kind} importé dans Firebase Storage.`, null);
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Échec import Storage.');
    } finally {
      setUploadPct(null);
    }
  };

  const handleVideoFileUpload = async (vid: VideoCatalogItem, file: File) => {
    setUploadPct(0);
    setSavingVidId(vid.id);
    onFeedback(null, null);
    try {
      const asset = await uploadMediaToStorage({
        file,
        kind: 'video',
        scope: 'catalog',
        refId: vid.id,
        label: vid.title,
        adminUid,
        onProgress: setUploadPct,
      });
      const updated: VideoCatalogItem = {
        ...vid,
        videoUrl: asset.downloadUrl,
        storagePath: asset.storagePath,
      };
      await adminSaveVideoCatalogItem(adminUid, updated);
      await onRefresh();
      onFeedback(`Vidéo « ${vid.title} » importée et liée dans Firestore.`, null);
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Échec import vidéo.');
    } finally {
      setUploadPct(null);
      setSavingVidId(null);
    }
  };

  const handleSaveVideo = async (vid: VideoCatalogItem) => {
    setSavingVidId(vid.id);
    onFeedback(null, null);
    try {
      await adminSaveVideoCatalogItem(adminUid, vid);
      await onRefresh();
      onFeedback(`Vidéo « ${vid.title} » enregistrée (${vid.priceCoins} pièces).`, null);
    } catch {
      onFeedback(null, 'Impossible d’enregistrer la vidéo.');
    } finally {
      setSavingVidId(null);
    }
  };

  const handleAddBlankVideo = () => {
    const newVid: VideoCatalogItem = {
      id: `vid_custom_${Date.now()}`,
      title: 'Nouvelle vidéo de formation',
      description: 'Description pédagogique de la vidéo.',
      category: 'reelle',
      levelNumber: 1,
      durationMinutes: 8,
      priceCoins: 50,
      thumbnailUrl: '/src/assets/images/video_real_training_1798689382563.jpg',
      videoUrl: null,
      allowDownload: false,
      published: false,
      validation: { status: 'a_verifier', validatorName: null, validatedAt: null },
    };
    setLocalVideos((prev) => [newVid, ...prev]);
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      const count = await adminSeedDefaultVideoCatalog(adminUid);
      await onRefresh();
      onFeedback(`${count} fiches vidéo initialisées dans Firestore.`, null);
    } catch {
      onFeedback(null, 'Impossible d’initialiser le catalogue vidéo.');
    } finally {
      setSeeding(false);
    }
  };

  if (mode === 'illustrations' || mode === 'audios') {
    const kind = mode === 'audios' ? 'audio' : 'illustration';
    const filtered = mediaAssets.filter((m) => m.kind === kind);
    return (
      <div className="space-y-6">
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4">
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
            {mode === 'audios'
              ? 'Importer un fichier audio (Firebase Storage)'
              : 'Importer une illustration (Firebase Storage)'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
            <div>
              <label className="block text-xs font-bold mb-1">Libellé</label>
              <input
                type="text"
                placeholder={mode === 'audios' ? 'Ex : Salutation matin — Voix F' : 'Ex : Couverture Niveau 2'}
                value={uploadLabel}
                onChange={(e) => setUploadLabel(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Référence (leçon/cas)</label>
              <input
                type="text"
                value={uploadRefId}
                onChange={(e) => setUploadRefId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
              />
            </div>
            <label className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold cursor-pointer">
              <Upload className="h-4 w-4" />
              {uploadPct !== null ? `Import ${uploadPct}%...` : 'Choisir un fichier'}
              <input
                type="file"
                accept={mode === 'audios' ? 'audio/*' : 'image/*'}
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) void handleGenericUpload(kind, f);
                  e.target.value = '';
                }}
              />
            </label>
          </div>
          {uploadPct !== null && (
            <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <div className="h-full bg-[#F97316] transition-all" style={{ width: `${uploadPct}%` }} />
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
            Fichiers enregistrés ({filtered.length})
          </h3>
          {filtered.length === 0 ? (
            <p className="text-xs text-slate-500">
              Aucun fichier {kind} importé dans Firebase Storage pour le moment.
            </p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800">
              {filtered.map((m) => (
                <div key={m.id} className="py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="min-w-0">
                    <p className="font-bold text-[#0B2559] dark:text-white truncate">{m.label}</p>
                    <p className="text-slate-500 truncate">
                      {m.refId} · {Math.round(m.sizeBytes / 1024)} Ko
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <a
                      href={m.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0B2559] dark:text-sky-300 font-bold hover:underline"
                    >
                      Ouvrir
                    </a>
                    <button
                      type="button"
                      onClick={() => setDeleteMediaTarget(m)}
                      className="h-8 w-8 rounded-lg border border-red-200 text-red-600 flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <AdminConfirmModal
          isOpen={Boolean(deleteMediaTarget)}
          title="Supprimer définitivement ce fichier ?"
          description={`Le fichier « ${deleteMediaTarget?.label ?? ''} » sera retiré de Firebase Storage et du registre.`}
          confirmLabel="Supprimer"
          destructive
          onCancel={() => setDeleteMediaTarget(null)}
          onConfirm={() => {
            if (!deleteMediaTarget) return;
            void deleteMediaAsset(deleteMediaTarget, adminUid)
              .then(onRefresh)
              .then(() => {
                setDeleteMediaTarget(null);
                onFeedback('Fichier supprimé de Firebase Storage.', null);
              })
              .catch(() => onFeedback(null, 'Impossible de supprimer le fichier.'));
          }}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
          {mode === 'prix'
            ? 'Gestion des tarifs en pièces'
            : 'Gestion des vidéos (Firebase Storage & achats)'}
        </h2>
        <div className="flex flex-wrap gap-2">
          {mode === 'videos' && (
            <button
              type="button"
              onClick={handleAddBlankVideo}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Ajouter une vidéo
            </button>
          )}
          <button
            type="button"
            disabled={seeding}
            onClick={() => void handleSeed()}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            <Database className="h-4 w-4 text-[#FBBF24]" />
            {seeding ? 'Synchronisation...' : 'Initialiser catalogue'}
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {localVideos.map((vid, idx) => (
          <div
            key={vid.id}
            className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-4 space-y-3"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 items-end">
              <div className="lg:col-span-4">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Titre</label>
                <input
                  type="text"
                  value={vid.title}
                  onChange={(e) =>
                    setLocalVideos((prev) =>
                      prev.map((x, i) => (i === idx ? { ...x, title: e.target.value } : x)),
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs font-bold"
                />
              </div>
              <div className="lg:col-span-2">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">Prix (pièces)</label>
                <input
                  type="number"
                  min={0}
                  max={50000}
                  value={vid.priceCoins}
                  onChange={(e) =>
                    setLocalVideos((prev) =>
                      prev.map((x, i) =>
                        i === idx ? { ...x, priceCoins: Number(e.target.value) || 0 } : x,
                      ),
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs tabular-nums"
                />
              </div>
              <div className="lg:col-span-3">
                <label className="block text-[11px] font-bold text-slate-500 mb-1">URL vidéo Storage</label>
                <input
                  type="url"
                  placeholder="Aucune vidéo importée"
                  value={vid.videoUrl ?? ''}
                  onChange={(e) =>
                    setLocalVideos((prev) =>
                      prev.map((x, i) =>
                        i === idx ? { ...x, videoUrl: e.target.value.trim() || null } : x,
                      ),
                    )
                  }
                  className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs"
                />
              </div>
              <div className="lg:col-span-3 flex flex-wrap items-center justify-end gap-1.5">
                {mode === 'videos' && (
                  <label className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-bold cursor-pointer">
                    <Upload className="h-3.5 w-3.5" />
                    MP4
                    <input
                      type="file"
                      accept="video/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleVideoFileUpload(vid, f);
                        e.target.value = '';
                      }}
                    />
                  </label>
                )}
                <button
                  type="button"
                  disabled={savingVidId === vid.id}
                  onClick={() => void handleSaveVideo(vid)}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
                >
                  <Save className="h-3.5 w-3.5" />
                  Enregistrer
                </button>
                {mode === 'videos' && (
                  <button
                    type="button"
                    onClick={() => setDeleteVideoTarget(vid)}
                    className="h-8 w-8 rounded-lg border border-red-200 text-red-600 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            {mode === 'videos' && (
              <div className="flex flex-wrap items-center gap-4 text-xs">
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vid.allowDownload}
                    onChange={(e) =>
                      setLocalVideos((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, allowDownload: e.target.checked } : x)),
                      )
                    }
                  />
                  <span>Téléchargement autorisé</span>
                </label>
                <label className="inline-flex items-center gap-1.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={vid.published !== false}
                    onChange={(e) =>
                      setLocalVideos((prev) =>
                        prev.map((x, i) => (i === idx ? { ...x, published: e.target.checked } : x)),
                      )
                    }
                  />
                  <span>Publiée</span>
                </label>
              </div>
            )}
          </div>
        ))}
      </div>

      {mode === 'videos' && (
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-3">
          <h3 className="text-sm font-extrabold text-[#0B2559] dark:text-white">
            Historique des achats vidéo ({purchases.length})
          </h3>
          {purchases.length === 0 ? (
            <p className="text-xs text-slate-500">Aucun achat vidéo enregistré pour le moment.</p>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
              {purchases.slice(0, 30).map((p, i) => (
                <div key={p.id ?? i} className="py-2.5 flex justify-between gap-3">
                  <span className="font-bold text-[#0B2559] dark:text-white">
                    {p.videoTitle || p.videoId}
                  </span>
                  <span className="tabular-nums text-[#D99B26] font-extrabold">
                    {p.price} pièces
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <AdminConfirmModal
        isOpen={Boolean(deleteVideoTarget)}
        title="Supprimer cette vidéo du catalogue ?"
        description={`La vidéo « ${deleteVideoTarget?.title ?? ''} » sera retirée du catalogue. Les achats déjà effectués restent archivés dans Firestore.`}
        confirmLabel="Supprimer"
        destructive
        onCancel={() => setDeleteVideoTarget(null)}
        onConfirm={() => {
          if (!deleteVideoTarget) return;
          void adminDeleteVideoCatalogItem(adminUid, deleteVideoTarget)
            .then(onRefresh)
            .then(() => {
              setDeleteVideoTarget(null);
              onFeedback('Vidéo retirée du catalogue.', null);
            })
            .catch(() => onFeedback(null, 'Impossible de supprimer la vidéo.'));
        }}
      />
    </div>
  );
};
