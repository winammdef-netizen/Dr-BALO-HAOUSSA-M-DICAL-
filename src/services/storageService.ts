import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytesResumable,
} from 'firebase/storage';
import { addDoc, collection, deleteDoc, doc, getDocs, limit, query, serverTimestamp } from 'firebase/firestore';
import { db, storage } from '../lib/firebase';
import type { MediaAssetRecord } from '../types/models';

export interface UploadProgressCallback {
  (percent: number): void;
}

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]+/g, '_')
    .slice(0, 80);
}

/**
 * Importe réellement un fichier (audio, vidéo, illustration ou logo) dans Firebase Storage.
 * Retourne l'URL de téléchargement réelle et le chemin Storage pour remplacement ou suppression future.
 */
export async function uploadMediaToStorage(params: {
  file: File;
  kind: MediaAssetRecord['kind'];
  scope: string;
  refId: string;
  label: string;
  adminUid: string;
  onProgress?: UploadProgressCallback;
}): Promise<MediaAssetRecord> {
  const { file, kind, scope, refId, label, adminUid, onProgress } = params;

  const maxBytes =
    kind === 'video' ? 150 * 1024 * 1024 : kind === 'audio' ? 25 * 1024 * 1024 : 8 * 1024 * 1024;
  if (file.size > maxBytes) {
    const maxMb = Math.round(maxBytes / (1024 * 1024));
    throw new Error(`Fichier trop volumineux (maximum autorisé : ${maxMb} Mo pour ${kind}).`);
  }

  const folder =
    kind === 'video'
      ? `videos/${refId}`
      : kind === 'audio'
        ? `audios/${scope}/${refId}`
        : `illustrations/${scope}/${refId}`;

  const safeName = `${Date.now()}_${sanitizeFilename(file.name || `${kind}.bin`)}`;
  const storagePath = `${folder}/${safeName}`;
  const storageRef = ref(storage, storagePath);

  const downloadUrl = await new Promise<string>((resolve, reject) => {
    const task = uploadBytesResumable(storageRef, file, {
      contentType: file.type || undefined,
    });
    task.on(
      'state_changed',
      (snap) => {
        if (onProgress && snap.totalBytes > 0) {
          onProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100));
        }
      },
      (err) => {
        reject(
          new Error(
            err.message.includes('storage/unauthorized')
              ? 'Accès Firebase Storage refusé. Vérifiez que les règles /storage.rules sont déployées et que votre compte est bien administrateur.'
              : `Échec de l’import Firebase Storage : ${err.message}`,
          ),
        );
      },
      async () => {
        try {
          const url = await getDownloadURL(task.snapshot.ref);
          resolve(url);
        } catch (err) {
          reject(err);
        }
      },
    );
  });

  const payload = {
    kind,
    label: label.trim().slice(0, 160),
    scope,
    refId,
    storagePath,
    downloadUrl,
    contentType: file.type || 'application/octet-stream',
    sizeBytes: file.size,
    updatedBy: adminUid,
    updatedAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, 'mediaAssets'), payload);

  await addDoc(collection(db, 'adminAuditLogs'), {
    adminUid,
    targetUid: adminUid,
    action: 'media_upload',
    details: `Import ${kind} : ${label} (${storagePath})`,
    createdAt: serverTimestamp(),
  });

  return {
    id: docRef.id,
    ...payload,
    updatedAt: new Date(),
  };
}

export async function deleteMediaAsset(asset: MediaAssetRecord, adminUid: string): Promise<void> {
  if (asset.storagePath) {
    try {
      await deleteObject(ref(storage, asset.storagePath));
    } catch {
      // Ignore si le fichier distant a déjà été retiré dans la console Firebase
    }
  }
  if (asset.id) {
    await deleteDoc(doc(db, 'mediaAssets', asset.id));
  }
  await addDoc(collection(db, 'adminAuditLogs'), {
    adminUid,
    targetUid: adminUid,
    action: 'media_delete',
    details: `Suppression ${asset.kind} : ${asset.label} (${asset.storagePath})`,
    createdAt: serverTimestamp(),
  });
}

export async function fetchAllMediaAssets(): Promise<MediaAssetRecord[]> {
  try {
    const snap = await getDocs(query(collection(db, 'mediaAssets'), limit(200)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<MediaAssetRecord, 'id'>) }));
  } catch {
    return [];
  }
}
