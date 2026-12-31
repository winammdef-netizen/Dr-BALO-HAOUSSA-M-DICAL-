import React, { useEffect, useRef, useState } from 'react';
import { Check, RotateCw, Upload, X, ZoomIn, ZoomOut } from 'lucide-react';

interface ImageCropperModalProps {
  isOpen: boolean;
  title: string;
  shape?: 'circle' | 'square';
  initialFile?: File | null;
  onCancel: () => void;
  onConfirm: (croppedDataUrl: string) => Promise<void> | void;
}

const PREVIEW_SIZE = 280;
const EXPORT_SIZE = 320;

export const ImageCropperModal: React.FC<ImageCropperModalProps> = ({
  isOpen,
  title,
  shape = 'circle',
  initialFile,
  onCancel,
  onConfirm,
}) => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [naturalSize, setNaturalSize] = useState<{ w: number; h: number }>({ w: 1, h: 1 });
  const [zoom, setZoom] = useState(1.1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [rotation, setRotation] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const dragStartRef = useRef({ x: 0, y: 0, ox: 0, oy: 0 });
  const imgRef = useRef<HTMLImageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadFile = (file: File) => {
    setError(null);
    if (!file.type.startsWith('image/')) {
      setError('Veuillez choisir un fichier image (JPG, PNG ou WebP).');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      setError('L’image dépasse 10 Mo. Veuillez sélectionner une photo plus légère.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : null;
      if (result) {
        setImageSrc(result);
        setZoom(1.05);
        setOffset({ x: 0, y: 0 });
        setRotation(0);
      }
    };
    reader.readAsDataURL(file);
  };

  useEffect(() => {
    if (isOpen && initialFile) {
      loadFile(initialFile);
    }
    if (!isOpen) {
      setImageSrc(null);
      setError(null);
      setSaving(false);
    }
  }, [isOpen, initialFile]);

  if (!isOpen) return null;

  const baseScale = Math.max(PREVIEW_SIZE / naturalSize.w, PREVIEW_SIZE / naturalSize.h);
  const displayScale = baseScale * zoom;

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!imageSrc) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY, ox: offset.x, oy: offset.y };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    const maxShift = PREVIEW_SIZE * 0.65;
    setOffset({
      x: Math.max(-maxShift, Math.min(maxShift, dragStartRef.current.ox + dx)),
      y: Math.max(-maxShift, Math.min(maxShift, dragStartRef.current.oy + dy)),
    });
  };

  const onPointerUp = () => setDragging(false);

  const handleConfirm = async () => {
    if (!imgRef.current || !imageSrc) return;
    setSaving(true);
    setError(null);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = EXPORT_SIZE;
      canvas.height = EXPORT_SIZE;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas indisponible.');

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, EXPORT_SIZE, EXPORT_SIZE);

      const ratio = EXPORT_SIZE / PREVIEW_SIZE;
      ctx.translate(EXPORT_SIZE / 2 + offset.x * ratio, EXPORT_SIZE / 2 + offset.y * ratio);
      ctx.rotate((rotation * Math.PI) / 180);
      const drawW = naturalSize.w * displayScale * ratio;
      const drawH = naturalSize.h * displayScale * ratio;
      ctx.drawImage(imgRef.current, -drawW / 2, -drawH / 2, drawW, drawH);

      // Compression adaptative pour connexions Internet lentes et limite base de données
      let quality = 0.82;
      let dataUrl = canvas.toDataURL('image/jpeg', quality);
      while (dataUrl.length > 260000 && quality > 0.4) {
        quality -= 0.1;
        dataUrl = canvas.toDataURL('image/jpeg', quality);
      }

      await onConfirm(dataUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible d’enregistrer cette image.');
      setSaving(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="w-full max-w-md rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-700 p-6 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-5">
          <h3 className="text-lg font-bold text-[#0B2559] dark:text-white">{title}</h3>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Fermer"
            className="h-9 w-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) loadFile(file);
            e.target.value = '';
          }}
        />

        {!imageSrc ? (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full h-64 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900/50 flex flex-col items-center justify-center gap-3 text-slate-600 dark:text-slate-300 hover:border-[#F97316] hover:text-[#0B2559] dark:hover:text-white transition-colors cursor-pointer"
          >
            <Upload className="h-8 w-8 text-[#F97316]" />
            <span className="text-sm font-semibold">Choisir une image</span>
            <span className="text-xs text-slate-500 dark:text-slate-400">JPG, PNG ou WebP · max 10 Mo</span>
          </button>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <div
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
                style={{ width: PREVIEW_SIZE, height: PREVIEW_SIZE }}
                className={`relative overflow-hidden bg-slate-900 touch-none select-none cursor-grab active:cursor-grabbing ring-2 ring-[#0B2559]/20 dark:ring-white/20 ${
                  shape === 'circle' ? 'rounded-full' : 'rounded-2xl'
                }`}
              >
                <img
                  ref={imgRef}
                  src={imageSrc}
                  alt="Aperçu du recadrage"
                  draggable={false}
                  onLoad={(e) => {
                    setNaturalSize({
                      w: e.currentTarget.naturalWidth || 1,
                      h: e.currentTarget.naturalHeight || 1,
                    });
                  }}
                  style={{
                    width: naturalSize.w * displayScale,
                    height: naturalSize.h * displayScale,
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px)) rotate(${rotation}deg)`,
                    left: '50%',
                    top: '50%',
                    position: 'absolute',
                    maxWidth: 'none',
                  }}
                />
              </div>
            </div>

            <p className="text-xs text-center text-slate-500 dark:text-slate-400">
              Glissez l’image pour ajuster le cadrage, puis utilisez le zoom.
            </p>

            <div className="flex items-center gap-3">
              <ZoomOut className="h-4 w-4 text-slate-500 shrink-0" />
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={zoom}
                onChange={(e) => setZoom(parseFloat(e.target.value))}
                aria-label="Niveau de zoom"
                className="flex-1 accent-[#F97316] cursor-pointer"
              />
              <ZoomIn className="h-4 w-4 text-slate-500 shrink-0" />
              <button
                type="button"
                onClick={() => setRotation((prev) => (prev + 90) % 360)}
                aria-label="Pivoter de 90 degrés"
                className="h-9 w-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-[#0B2559] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <RotateCw className="h-4 w-4" />
              </button>
            </div>

            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="text-xs font-medium text-[#0B2559] dark:text-sky-300 hover:underline cursor-pointer"
              >
                Choisir une autre photo
              </button>
            </div>
          </div>
        )}

        {error && (
          <p className="mt-3 text-xs font-medium text-red-600 dark:text-red-400 text-center">
            {error}
          </p>
        )}

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="button"
            disabled={!imageSrc || saving}
            onClick={handleConfirm}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#F97316] rounded-xl hover:bg-[#EA580C] disabled:opacity-50 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Check className="h-4 w-4" />
            {saving ? 'Enregistrement...' : 'Valider le cadrage'}
          </button>
        </div>
      </div>
    </div>
  );
};
