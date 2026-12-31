import React, { useEffect, useState } from 'react';
import { Camera, Save, Trash2, Upload } from 'lucide-react';
import { BRAND } from '../../constants/brand';
import { usePlatform } from '../../context/PlatformContext';
import {
  adminSavePlatformSettings,
  DEFAULT_PLATFORM_SETTINGS,
  fetchPlatformSettings,
} from '../../services/adminService';
import {
  deleteFounderPhoto,
  getFounderPhoto,
  saveFounderPhoto,
} from '../../services/profileService';
import { uploadMediaToStorage } from '../../services/storageService';
import type { PlatformSettingsDoc } from '../../types/models';
import { ImageCropperModal } from '../common/ImageCropperModal';
import { AdminConfirmModal } from './AdminConfirmModal';

interface AdminSettingsSectionProps {
  adminUid: string;
  onFeedback: (status: string | null, error: string | null) => void;
}

export const AdminSettingsSection: React.FC<AdminSettingsSectionProps> = ({
  adminUid,
  onFeedback,
}) => {
  const { refreshPlatformSettings } = usePlatform();
  const [form, setForm] = useState<PlatformSettingsDoc>(DEFAULT_PLATFORM_SETTINGS);
  const [founderPhoto, setFounderPhoto] = useState<string | null>(null);
  const [cropperOpen, setCropperOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);

  useEffect(() => {
    void Promise.all([fetchPlatformSettings(), getFounderPhoto()]).then(([s, p]) => {
      setForm(s);
      setFounderPhoto(p);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    onFeedback(null, null);
    try {
      await adminSavePlatformSettings(adminUid, {
        platformName: form.platformName,
        slogan: form.slogan,
        logoUrl: form.logoUrl,
        logoStoragePath: form.logoStoragePath,
        contactName: form.contactName,
        contactTitle: form.contactTitle,
        contactWhatsapp: form.contactWhatsapp,
        contactEmail: form.contactEmail,
        publishNewByDefault: form.publishNewByDefault,
        notificationsEnabled: form.notificationsEnabled,
        maintenanceMode: form.maintenanceMode,
        maintenanceMessage: form.maintenanceMessage,
      });
      await refreshPlatformSettings();
      setConfirmOpen(false);
      onFeedback('Paramètres généraux de la plateforme enregistrés.', null);
    } catch {
      onFeedback(null, 'Impossible d’enregistrer les paramètres généraux.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingLogo(true);
    onFeedback(null, null);
    try {
      const asset = await uploadMediaToStorage({
        file,
        kind: 'logo',
        scope: 'brand',
        refId: 'official_logo',
        label: 'Logo officiel de la plateforme',
        adminUid,
      });
      setForm((prev) => ({
        ...prev,
        logoUrl: asset.downloadUrl,
        logoStoragePath: asset.storagePath,
      }));
      onFeedback('Logo importé dans Firebase Storage. Cliquez sur Enregistrer pour publier.', null);
    } catch (err) {
      onFeedback(null, err instanceof Error ? err.message : 'Échec import logo.');
    } finally {
      setUploadingLogo(false);
      e.target.value = '';
    }
  };

  const handleFounderCropSave = async (dataUrl: string) => {
    await saveFounderPhoto(adminUid, dataUrl);
    setFounderPhoto(dataUrl);
    setCropperOpen(false);
    onFeedback('Photo officielle du fondateur mise à jour.', null);
  };

  const handleFounderDelete = async () => {
    try {
      await deleteFounderPhoto();
      setFounderPhoto(null);
      onFeedback('Photo du fondateur supprimée.', null);
    } catch {
      onFeedback(null, 'Impossible de supprimer la photo du fondateur.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Paramètres généraux */}
        <section className="lg:col-span-8 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-5">
          <h2 className="text-lg font-extrabold text-[#0B2559] dark:text-white">
            Paramètres généraux de la plateforme
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1">Nom de la plateforme</label>
              <input
                type="text"
                value={form.platformName}
                onChange={(e) => setForm((p) => ({ ...p, platformName: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Slogan officiel</label>
              <input
                type="text"
                value={form.slogan}
                onChange={(e) => setForm((p) => ({ ...p, slogan: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Nom du fondateur / contact</label>
              <input
                type="text"
                value={form.contactName}
                onChange={(e) => setForm((p) => ({ ...p, contactName: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Titre du fondateur</label>
              <input
                type="text"
                value={form.contactTitle}
                onChange={(e) => setForm((p) => ({ ...p, contactTitle: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">Numéro WhatsApp</label>
              <input
                type="text"
                value={form.contactWhatsapp}
                onChange={(e) => setForm((p) => ({ ...p, contactWhatsapp: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1">E-mail de contact</label>
              <input
                type="email"
                value={form.contactEmail}
                onChange={(e) => setForm((p) => ({ ...p, contactEmail: e.target.value }))}
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-sm">
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.publishNewByDefault}
                onChange={(e) => setForm((p) => ({ ...p, publishNewByDefault: e.target.checked }))}
              />
              <span>Publier automatiquement les nouveaux contenus validés</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={form.notificationsEnabled}
                onChange={(e) => setForm((p) => ({ ...p, notificationsEnabled: e.target.checked }))}
              />
              <span>Activer les notifications de la plateforme</span>
            </label>
            <label className="flex items-center gap-2.5 cursor-pointer text-amber-800 dark:text-amber-300 font-semibold">
              <input
                type="checkbox"
                checked={form.maintenanceMode}
                onChange={(e) => setForm((p) => ({ ...p, maintenanceMode: e.target.checked }))}
              />
              <span>Activer le mode maintenance (affiche une bannière à tous les apprenants)</span>
            </label>
          </div>

          {form.maintenanceMode && (
            <div>
              <label className="block text-xs font-bold mb-1">Message de maintenance</label>
              <textarea
                rows={2}
                value={form.maintenanceMessage}
                onChange={(e) => setForm((p) => ({ ...p, maintenanceMessage: e.target.value }))}
                className="w-full rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/50 dark:bg-slate-900 px-3 py-2 text-sm"
              />
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800">
              <Upload className="h-4 w-4 text-[#F97316]" />
              {uploadingLogo ? 'Import...' : 'Remplacer le logo'}
              <input type="file" accept="image/*" className="hidden" onChange={(e) => void handleLogoFile(e)} />
            </label>

            <button
              type="button"
              onClick={() => setConfirmOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#F97316] text-white text-sm font-bold hover:bg-[#EA580C] cursor-pointer"
            >
              <Save className="h-4 w-4" />
              Enregistrer les paramètres
            </button>
          </div>
        </section>

        {/* Photo du fondateur */}
        <section className="lg:col-span-4 rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-6 space-y-4 text-center">
          <h3 className="text-base font-extrabold text-[#0B2559] dark:text-white">
            Photo du fondateur
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            {BRAND.founder.fullName} — affichée sur la page « À propos » sans modifier le code.
          </p>
          <div className="mx-auto h-36 w-36 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center">
            {founderPhoto ? (
              <img src={founderPhoto} alt={BRAND.founder.fullName} className="h-full w-full object-cover" />
            ) : (
              <span className="text-xs text-slate-400 px-3">Aucune photo importée</span>
            )}
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setCropperOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2559] text-white text-xs font-bold cursor-pointer"
            >
              <Camera className="h-4 w-4" />
              {founderPhoto ? 'Remplacer / recadrer' : 'Importer'}
            </button>
            {founderPhoto && (
              <button
                type="button"
                onClick={() => void handleFounderDelete()}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-xl border border-red-300 text-red-600 text-xs font-bold cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Supprimer
              </button>
            )}
          </div>
        </section>
      </div>

      <AdminConfirmModal
        isOpen={confirmOpen}
        title="Confirmer la mise à jour des paramètres critiques ?"
        description={
          form.maintenanceMode
            ? 'Le mode maintenance va être activé pour les apprenants. Confirmez-vous ces modifications ?'
            : 'Ces paramètres affectent l’identité et la configuration globale de la plateforme. Confirmez-vous leur enregistrement ?'
        }
        confirmLabel="Enregistrer"
        destructive={form.maintenanceMode}
        busy={saving}
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => void handleSave()}
      />

      <ImageCropperModal
        isOpen={cropperOpen}
        title="Photo officielle du fondateur"
        shape="square"
        onCancel={() => setCropperOpen(false)}
        onConfirm={handleFounderCropSave}
      />
    </div>
  );
};
