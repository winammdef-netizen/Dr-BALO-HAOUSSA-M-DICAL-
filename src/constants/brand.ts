export const BRAND = {
  name: 'Dr BALO HAOUSSA MÉDICAL',
  shortName: 'Dr BALO',
  slogan: 'Parler sa langue, comprendre le patient, mieux le soigner.',
  taughtLanguage: 'Haoussa nigérien',
  interfaceLanguage: 'Français',
  version: '1.0',
  copyright: '© 2026 Mathieu DOVONOU. Tous droits réservés.',
  officialLogoUrl: '/assets/aistudio/IMG-20261231-WA0847_23ca78bf.jpg',
  heroIllustrationUrl: '/src/assets/images/hero_doctor_patient_1798687323673.jpg',
  aboutIllustrationUrl: '/src/assets/images/about_consultation_1798687324237.jpg',
  simulationsPreviewUrl: '/src/assets/images/preview_simulations_1798687323939.jpg',
  videosPreviewUrl: '/src/assets/images/preview_videos_1798687324553.jpg',
  founder: {
    fullName: 'Mathieu DOVONOU',
    title: 'Étudiant en médecine et écrivain-poète',
    whatsappNumber: '+2290159669946',
    whatsappDisplay: '+229 01 59 66 99 46',
    whatsappUrl: 'https://wa.me/2290159669946',
    bio: "Porté par la conviction que la qualité d'un soin commence par la qualité de l'écoute, Mathieu DOVONOU conçoit DR BALO HAOUSSA MÉDICAL pour réduire la barrière linguistique entre les soignants et les patients haoussaophones du Niger.",
  },
  // L'autorisation réelle administrateur est exclusivement contrôlée côté serveur
  // dans les règles de sécurité Firestore (email vérifié + registre /admins).
  officialAdminHintEmail: 'winammdef@gmail.com',
} as const;

export const NIGER_CITIES = [
  'Niamey',
  'Zinder',
  'Maradi',
  'Tahoua',
  'Agadez',
  'Dosso',
  'Diffa',
  'Tillabéri',
  'Autre ville',
] as const;

export const HEALTH_PROFESSIONS = [
  'Étudiant(e) en médecine',
  'Médecin',
  'Infirmier / Infirmière',
  'Sage-femme',
  'Pharmacien(ne)',
  'Technicien(ne) de laboratoire',
  'Aide-soignant(e)',
  'Agent de santé communautaire',
  'Autre professionnel de santé',
] as const;
