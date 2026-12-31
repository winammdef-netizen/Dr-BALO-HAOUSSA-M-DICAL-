import React, { useEffect, useState } from 'react';
import {
  Camera,
  Eye,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
  Target,
  Trash2,
  User,
} from 'lucide-react';
import { BRAND } from '../constants/brand';
import { useAuth } from '../context/AuthContext';
import { usePlatform } from '../context/PlatformContext';
import {
  deleteFounderPhoto,
  getFounderPhoto,
  saveFounderPhoto,
} from '../services/profileService';
import { BrandLogo } from '../components/common/BrandLogo';
import { ImageCropperModal } from '../components/common/ImageCropperModal';

export const AboutPage: React.FC = () => {
  const { user, isAdmin } = useAuth();
  const { settings } = usePlatform();
  const founderName = settings.contactName || BRAND.founder.fullName;
  const founderTitle = settings.contactTitle || BRAND.founder.title;
  const whatsappDisplay = settings.contactWhatsapp || BRAND.founder.whatsappDisplay;
  const whatsappDigits = whatsappDisplay.replace(/[^0-9]/g, '') || BRAND.founder.whatsappNumber;
  const platformName = settings.platformName || BRAND.name;
  const [founderPhoto, setFounderPhoto] = useState<string | null>(null);
  const [loadingPhoto, setLoadingPhoto] = useState(true);
  const [cropperOpen, setCropperOpen] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const photo = await getFounderPhoto();
        if (active) setFounderPhoto(photo);
      } finally {
        if (active) setLoadingPhoto(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, []);

  const handleSaveFounderPhoto = async (dataUrl: string) => {
    if (!user || !isAdmin) return;
    await saveFounderPhoto(user.uid, dataUrl);
    setFounderPhoto(dataUrl);
    setCropperOpen(false);
    setFeedback('La photographie du fondateur a été enregistrée.');
  };

  const handleDeleteFounderPhoto = async () => {
    if (!isAdmin) return;
    try {
      await deleteFounderPhoto();
      setFounderPhoto(null);
      setFeedback('La photographie du fondateur a été retirée.');
    } catch {
      setFeedback('Impossible de supprimer cette photo pour le moment.');
    }
  };

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-14">
        {/* En-tête */}
        <header className="space-y-4 max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D99B26]">
            À propos
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-[#0B2559] dark:text-white tracking-tight">
            À propos de {platformName}
          </h1>
          <div className="h-1 w-16 rounded-full bg-[#F97316]" aria-hidden="true" />
          <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
            Une plateforme éducative pensée pour rapprocher soignants et patients haoussaophones du Niger, grâce à l’apprentissage rigoureux de la langue haoussa nigérienne.
          </p>
        </header>

        {/* Illustration + Vision */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7">
            <div className="h-full rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-sm aspect-[4/3] lg:aspect-auto">
              <img
                src={BRAND.aboutIllustrationUrl}
                alt="Médecin africain à l’écoute d’une patiente haoussaophone lors d’une consultation"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-3xl bg-slate-50 dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="h-11 w-11 rounded-xl bg-[#F97316]/12 text-[#F97316] flex items-center justify-center">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-bold text-[#0B2559] dark:text-white">
                Notre vision
              </h2>
              <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed">
                Faciliter une communication fluide, digne et précise entre les professionnels de santé et les <strong className="font-bold text-[#0B2559] dark:text-white">patients haoussaophones au Niger</strong>, afin que la barrière de la langue ne soit plus jamais un obstacle aux soins.
              </p>
            </div>

            <div className="pt-5 border-t border-slate-200 dark:border-slate-700 grid grid-cols-3 gap-3 text-center text-xs font-semibold text-[#0B2559] dark:text-slate-200">
              <span>Écoute</span>
              <span>Confiance</span>
              <span>Meilleurs soins</span>
            </div>
          </div>
        </section>

        {/* Slogan officiel mis en valeur */}
        <section className="rounded-3xl bg-[#F0F4FA] dark:bg-[#0F1E3A] border border-slate-200/80 dark:border-slate-800 px-6 sm:px-12 py-10 text-center">
          <blockquote className="max-w-3xl mx-auto">
            <p
              className="text-2xl sm:text-3xl font-bold italic text-[#0B2559] dark:text-white leading-snug"
              style={{ textWrap: 'balance' }}
            >
              {settings.slogan && settings.slogan !== BRAND.slogan ? (
                <>« {settings.slogan} »</>
              ) : (
                <>
                  « Parler sa langue, comprendre le patient,{' '}
                  <span className="text-[#D99B26]">mieux le soigner.</span> »
                </>
              )}
            </p>
          </blockquote>
        </section>

        {/* Mission & objectifs pédagogiques */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-7 space-y-4">
            <div className="h-11 w-11 rounded-xl bg-[#0B2559]/10 dark:bg-sky-900/30 text-[#0B2559] dark:text-sky-300 flex items-center justify-center">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
              Notre mission et l’importance du dialogue
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Comprendre un patient dans sa langue maternelle permet de recueillir une histoire clinique plus fiable, d’éviter les erreurs d’interprétation, de rassurer les familles et d’améliorer concrètement l’observance des traitements prescrits.
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Cette plateforme se concentre exclusivement sur le <strong>haoussa nigérien</strong>, tel qu’il est parlé dans les structures de soins au Niger, avec une interface entièrement rédigée en français.
            </p>
          </div>

          <div className="rounded-2xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-7 space-y-4">
            <div className="h-11 w-11 rounded-xl bg-[#F97316]/12 text-[#F97316] flex items-center justify-center">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-[#0B2559] dark:text-white">
              Objectifs pédagogiques
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300 list-disc pl-5 leading-relaxed">
              <li>Acquérir progressivement le vocabulaire médical courant en haoussa nigérien.</li>
              <li>Maîtriser les formules de politesse adaptées à l’âge et au contexte culturel.</li>
              <li>Conduire un interrogatoire clinique clair, structuré et respectueux.</li>
              <li>Expliquer simplement un diagnostic, une posologie et les signes d’alerte.</li>
              <li>S’entraîner à travers des simulations audio et valider ses acquis par des examens.</li>
            </ul>
          </div>
        </section>

        {/* Section Fondateur + WhatsApp */}
        <section className="rounded-3xl bg-white dark:bg-[#0F1E3A] border border-slate-200 dark:border-slate-800 p-7 sm:p-9 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8">
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
              <div className="relative shrink-0">
                <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden border-4 border-slate-100 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                  {loadingPhoto ? (
                    <span className="h-6 w-6 rounded-full border-2 border-slate-300 border-t-[#0B2559] animate-spin" />
                  ) : founderPhoto ? (
                    <img
                      src={founderPhoto}
                      alt={`Photographie de ${founderName}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center gap-1 text-slate-400 dark:text-slate-500 px-2 text-center">
                      <User className="h-10 w-10" strokeWidth={1.5} />
                      <span className="text-[10px] leading-tight">
                        Espace photo du fondateur
                      </span>
                    </div>
                  )}
                </div>

                {isAdmin && (
                  <div className="mt-3 flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setCropperOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2559] text-white text-xs font-semibold hover:bg-[#103275] transition-colors cursor-pointer"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      {founderPhoto ? 'Remplacer' : 'Importer'}
                    </button>
                    {founderPhoto && (
                      <button
                        type="button"
                        onClick={() => void handleDeleteFounderPhoto()}
                        aria-label="Supprimer la photo du fondateur"
                        className="inline-flex items-center justify-center h-7 w-7 rounded-lg border border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-2 max-w-xl">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Le fondateur
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2559] dark:text-white">
                  {founderName}
                </h2>
                <p className="text-sm font-semibold text-[#D99B26]">
                  {founderTitle}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed pt-1">
                  {BRAND.founder.bio}
                </p>
                {feedback && (
                  <p className="text-xs font-medium text-[#16A34A] dark:text-emerald-400 pt-1">
                    {feedback}
                  </p>
                )}
                {isAdmin && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 pt-1">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#0B2559] dark:text-sky-300" />
                    Espace photo administrable : importez, recadrez, remplacez ou supprimez la photo.
                  </p>
                )}
              </div>
            </div>

            <div className="shrink-0 w-full lg:w-auto flex flex-col items-stretch lg:items-end gap-2">
              <a
                href={`https://wa.me/${whatsappDigits}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-2xl bg-[#16A34A] text-white font-bold hover:bg-[#15803D] transition-colors shadow-sm"
              >
                <MessageCircle className="h-6 w-6 shrink-0" />
                <span className="text-left leading-tight">
                  <span className="block text-sm">Nous contacter sur WhatsApp</span>
                  <span className="block text-xs font-medium text-emerald-50 tabular-nums">
                    {whatsappDisplay}
                  </span>
                </span>
              </a>
            </div>
          </div>
        </section>

        {/* Identité, version et copyright */}
        <section className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <BrandLogo variant="footer" />
            <div className="text-sm">
              <p className="font-bold text-[#0B2559] dark:text-white">{platformName}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Version {BRAND.version} · Phase 4/4
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 text-center sm:text-right">
            {BRAND.copyright}
          </p>
        </section>
      </div>

      <ImageCropperModal
        isOpen={cropperOpen}
        title="Photographie du fondateur"
        shape="circle"
        onCancel={() => setCropperOpen(false)}
        onConfirm={handleSaveFounderPhoto}
      />
    </div>
  );
};
