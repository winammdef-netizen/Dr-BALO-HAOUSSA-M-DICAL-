import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Coins,
  Database,
  Download,
  Lock,
  Play,
  PlaySquare,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEFAULT_VIDEO_CATALOG } from '../data/videos';
import {
  adminSeedDefaultVideoCatalog,
  fetchVideoCatalog,
  loadUserPhase3Snapshot,
  purchaseVideoAtomic,
} from '../services/economyService';
import type { AppRoute, VideoCatalogItem, VideoCategory } from '../types/models';
import { ValidationBadge } from '../components/pedagogy/ValidationBadge';

interface VideoLibraryPageProps {
  onNavigate: (route: AppRoute, param?: string) => void;
}

export const VideoLibraryPage: React.FC<VideoLibraryPageProps> = ({ onNavigate }) => {
  const { user, profile, isAdmin, refreshProfile } = useAuth();

  const [categoryFilter, setCategoryFilter] = useState<'all' | VideoCategory>('all');
  const [videos, setVideos] = useState<VideoCatalogItem[]>(DEFAULT_VIDEO_CATALOG);
  const [ownedVideoIds, setOwnedVideoIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const [confirmVideo, setConfirmVideo] = useState<VideoCatalogItem | null>(null);
  const [buying, setBuying] = useState(false);
  const [playingVideo, setPlayingVideo] = useState<VideoCatalogItem | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [seeding, setSeeding] = useState(false);

  const reload = async () => {
    setLoading(true);
    try {
      const cat = await fetchVideoCatalog();
      setVideos(cat);
      if (user) {
        const snap = await loadUserPhase3Snapshot(user.uid);
        setOwnedVideoIds(new Set(snap.videoPurchases.map((p) => p.videoId)));
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void reload();
  }, [user]);

  const visibleVideos = useMemo(() => {
    if (isAdmin) return videos;
    return videos.filter((v) => v.published !== false);
  }, [videos, isAdmin]);

  const filteredVideos = useMemo(() => {
    if (categoryFilter === 'all') return visibleVideos;
    return visibleVideos.filter((v) => v.category === categoryFilter);
  }, [visibleVideos, categoryFilter]);

  const handleConfirmPurchase = async () => {
    if (!user || !confirmVideo) return;
    setBuying(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const res = await purchaseVideoAtomic({ userId: user.uid, video: confirmVideo });
      setOwnedVideoIds((prev) => new Set(prev).add(confirmVideo.id));
      await refreshProfile();
      setStatusMsg(
        res.alreadyOwned
          ? `Vous possédez déjà un accès permanent à « ${confirmVideo.title} ».`
          : `Achat confirmé ! Accès permanent débloqué pour « ${confirmVideo.title} ».`,
      );
      setPlayingVideo(confirmVideo);
      setConfirmVideo(null);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Échec de l’achat vidéo.');
    } finally {
      setBuying(false);
    }
  };

  const handleSeedCatalog = async () => {
    if (!user || !isAdmin) return;
    setSeeding(true);
    setErrorMsg(null);
    setStatusMsg(null);
    try {
      const count = await adminSeedDefaultVideoCatalog(user.uid);
      setStatusMsg(`${count} fiches vidéo synchronisées dans Firestore (catalogue officiel).`);
      await reload();
    } catch {
      setErrorMsg('Impossible de synchroniser le catalogue vidéo dans Firestore.');
    } finally {
      setSeeding(false);
    }
  };

  const balance = profile?.coins ?? 0;

  return (
    <div className="min-h-[calc(100vh-4rem)] py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#F97316]">
              Vidéothèque médicale · Haoussa nigérien
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
              Bibliothèque vidéo
            </h1>
            <div className="h-1 w-14 rounded-full bg-[#F97316]" aria-hidden="true" />
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Débloquez à vie nos vidéos pédagogiques animées et nos séances de formation réelles
              avec vos pièces. Aucun double paiement n’est possible.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {user && (
              <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 px-4 py-2.5 flex items-center gap-2.5">
                <Coins className="h-5 w-5 text-[#D99B26]" />
                <div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">Mon solde</p>
                  <p className="text-sm font-extrabold text-[#0B2559] dark:text-white tabular-nums">
                    {balance.toLocaleString('fr-FR')} pièces
                  </p>
                </div>
              </div>
            )}
            {isAdmin && (
              <button
                type="button"
                disabled={seeding}
                onClick={() => void handleSeedCatalog()}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] disabled:opacity-60 cursor-pointer"
              >
                <Database className="h-4 w-4 text-[#EAB308]" />
                {seeding ? 'Synchronisation...' : 'Initialiser catalogue'}
              </button>
            )}
          </div>
        </header>

        {statusMsg && (
          <div
            role="status"
            className="flex items-center gap-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-900 px-4 py-3 text-sm font-medium text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}
        {errorMsg && (
          <div
            role="alert"
            className="rounded-xl bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300"
          >
            {errorMsg}
          </div>
        )}

        {/* Onglets A. Vidéos pédagogiques animées / B. Vidéos de formation réelles */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: `Toutes les vidéos (${visibleVideos.length})` },
              {
                id: 'animee',
                label: `A. Vidéos pédagogiques animées (${visibleVideos.filter((v) => v.category === 'animee').length})`,
              },
              {
                id: 'reelle',
                label: `B. Vidéos de formation réelles (${visibleVideos.filter((v) => v.category === 'reelle').length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setCategoryFilter(tab.id)}
              className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                categoryFilter === tab.id
                  ? 'bg-[#0B2559] text-white'
                  : 'bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:border-[#0B2559]/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Catalogue */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-72 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 animate-pulse"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((vid) => {
              const owned = ownedVideoIds.has(vid.id);
              const canOpenDirect = owned || isAdmin;
              return (
                <article
                  key={vid.id}
                  className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col justify-between shadow-2xs hover:shadow-md transition-all"
                >
                  <div>
                    <div className="relative h-44 bg-slate-100 dark:bg-slate-900">
                      <img
                        src={vid.thumbnailUrl}
                        alt={vid.title}
                        className="w-full h-full object-cover"
                      />
                      <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-[#0B2559]/90 text-white text-[11px] font-bold">
                        {vid.category === 'animee' ? 'Animée' : 'Formation réelle'}
                      </span>
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/70 text-white text-[11px] font-semibold tabular-nums">
                        <Clock className="h-3 w-3" />
                        {vid.durationMinutes} min
                      </span>
                      {owned && (
                        <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white text-[11px] font-bold">
                          <CheckCircle2 className="h-3 w-3" />
                          Acquise
                        </span>
                      )}
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                        <span>Niveau {vid.levelNumber}</span>
                        <div className="flex items-center gap-1.5">
                          {isAdmin && vid.published === false && (
                            <span className="px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-[10px] font-bold">
                              Masquée
                            </span>
                          )}
                          {isAdmin && !owned && (
                            <span className="inline-flex items-center gap-1 text-[#0B2559] dark:text-sky-300 font-bold">
                              <ShieldCheck className="h-3.5 w-3.5" />
                              Accès admin
                            </span>
                          )}
                        </div>
                      </div>
                      <h2 className="text-base font-extrabold text-[#0B2559] dark:text-white leading-snug">
                        {vid.title}
                      </h2>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                        {vid.description}
                      </p>
                      <ValidationBadge validation={vid.validation} compact />
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1.5 text-sm font-extrabold text-[#D99B26] tabular-nums">
                      <Coins className="h-4 w-4" />
                      <span>{vid.priceCoins} pièces</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {!user ? (
                        <button
                          type="button"
                          onClick={() => onNavigate('connexion')}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold cursor-pointer"
                        >
                          <Lock className="h-3.5 w-3.5" />
                          Se connecter
                        </button>
                      ) : canOpenDirect ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setPlayingVideo(vid)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275] cursor-pointer"
                          >
                            <Play className="h-3.5 w-3.5" />
                            Regarder
                          </button>
                          {isAdmin && !owned && (
                            <button
                              type="button"
                              onClick={() => setConfirmVideo(vid)}
                              className="px-2.5 py-2 rounded-xl border border-[#D99B26]/60 text-[11px] font-bold text-[#D99B26] hover:bg-[#D99B26]/10 cursor-pointer"
                              title="Tester un achat avec votre solde admin"
                            >
                              Acheter
                            </button>
                          )}
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setErrorMsg(null);
                            setConfirmVideo(vid);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] cursor-pointer"
                        >
                          <PlaySquare className="h-3.5 w-3.5" />
                          Débloquer
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Modale de confirmation d'achat atomique */}
      {confirmVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-6 space-y-5 shadow-xl">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
                Confirmer l’achat vidéo
              </h2>
              <button
                type="button"
                onClick={() => setConfirmVideo(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <p className="font-bold text-[#0B2559] dark:text-white">{confirmVideo.title}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Accès permanent garanti. Aucun double paiement possible sur ce contenu.
              </p>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 p-4 space-y-1.5 text-xs tabular-nums">
                <div className="flex justify-between">
                  <span>Solde actuel</span>
                  <strong>{balance.toLocaleString('fr-FR')} pièces</strong>
                </div>
                <div className="flex justify-between text-[#F97316]">
                  <span>Prix de la vidéo</span>
                  <strong>− {confirmVideo.priceCoins.toLocaleString('fr-FR')} pièces</strong>
                </div>
                <div className="pt-1.5 border-t border-slate-200 dark:border-slate-700 flex justify-between text-sm font-extrabold text-[#0B2559] dark:text-white">
                  <span>Solde après achat</span>
                  <span>{(balance - confirmVideo.priceCoins).toLocaleString('fr-FR')} pièces</span>
                </div>
              </div>
              {balance < confirmVideo.priceCoins && (
                <p className="text-xs font-semibold text-red-600 dark:text-red-400">
                  Solde insuffisant. Terminez des leçons ou des simulations pour gagner davantage de pièces.
                </p>
              )}
              {!confirmVideo.videoUrl && (
                <p className="text-xs text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 rounded-lg p-2.5 border border-amber-200 dark:border-amber-800">
                  Information transparente : le fichier vidéo réel n’est pas encore importé dans Firebase Storage. Votre accès restera acquis définitivement dès sa mise en ligne.
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmVideo(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-600 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={buying || balance < confirmVideo.priceCoins}
                onClick={() => void handleConfirmPurchase()}
                className="px-5 py-2.5 rounded-xl bg-[#F97316] text-white text-xs font-bold hover:bg-[#EA580C] disabled:opacity-50 cursor-pointer"
              >
                {buying ? 'Transaction sécurisée...' : 'Confirmer et débloquer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modale lecteur vidéo */}
      {playingVideo && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-3xl rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800">
              <h2 className="text-base sm:text-lg font-extrabold text-[#0B2559] dark:text-white">
                {playingVideo.title}
              </h2>
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              {playingVideo.videoUrl ? (
                <>
                  <video
                    controls
                    className="w-full rounded-2xl bg-black aspect-video"
                    poster={playingVideo.thumbnailUrl}
                    src={playingVideo.videoUrl}
                  />
                  {playingVideo.allowDownload && (
                    <a
                      href={playingVideo.videoUrl}
                      download
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold hover:bg-[#103275]"
                    >
                      <Download className="h-4 w-4" />
                      Télécharger la vidéo
                    </a>
                  )}
                </>
              ) : (
                <div className="rounded-2xl bg-slate-50 dark:bg-slate-900/70 border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center space-y-3">
                  <div className="h-14 w-14 rounded-2xl bg-[#0B2559]/10 text-[#0B2559] dark:text-sky-300 flex items-center justify-center mx-auto">
                    <Video className="h-7 w-7" />
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B2559] dark:text-white">
                    Fichier vidéo en attente d’import
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                    Aucune vidéo fictive n’est diffusée. Importez le fichier vidéo réel dans{' '}
                    <strong>Firebase Storage</strong> (dossier <code>/videos/{playingVideo.id}/</code>), puis renseignez son URL depuis l’espace administrateur.
                  </p>
                </div>
              )}
              <p className="text-xs text-slate-600 dark:text-slate-300">{playingVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
