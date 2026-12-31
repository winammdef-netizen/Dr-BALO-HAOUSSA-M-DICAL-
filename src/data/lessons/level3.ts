import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson } from './helpers';

const IMG = LEVEL_ILLUSTRATIONS[3];
const IMG_ALT = 'Médecin conduisant un interrogatoire médical en haoussa nigérien';

export const LEVEL_3_LESSONS: LessonContent[] = [
  buildLesson({
    level: 3,
    order: 1,
    title: 'Accueil et identification du patient',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Recueillir nom, âge, profession et provenance avec tact',
      'Vérifier l’identité complète du dossier patient',
      'Installer une relation de confiance dès la première minute',
    ],
    intro:
      'L’interrogatoire médical commence bien avant les questions techniques : un accueil chaleureux et une identification fiable évitent toute erreur de dossier.',
    explanations: [
      'Demander l’âge avec respect : « Shekarunka nawa? » (homme) ou « Shekarunki nawa? » (femme).',
      'En cas d’âge approximatif, invitez poliment la personne ou son accompagnant à donner une estimation.',
    ],
    vocab: [
      { fr: 'Quel âge avez-vous ? (H/F)', ha: 'Shekarunka nawa? / Shekarunki nawa?', ph: 'ché-ka-roun-ka / ki na-wa' },
      { fr: 'Où habitez-vous ?', ha: 'A ina kake zama?', ph: 'a i-na ka-ké za-ma' },
      { fr: 'Quelle est votre profession ?', ha: 'Wane irin aiki kake yi?', ph: 'wa-né i-rin aï-ki ka-ké yi' },
      { fr: 'Êtes-vous marié(e) ?', ha: 'Kana da aure? / Kina da aure?', ph: 'ka-na / ki-na da aou-ré' },
      { fr: 'Carte / Carnet de santé', ha: 'Katin asibiti', ph: 'ka-tin a-si-bi-ti' },
    ],
    examples: [
      { fr: 'Donnez-moi votre carnet de santé, s’il vous plaît.', ha: 'Ba ni katin asibitinka, don Allah.', ph: 'ba ni ka-tin a-si-bi-tin-ka, don al-la', ctx: 'Début de consultation' },
      { fr: 'Quel travail faites-vous ?', ha: 'Wane irin aiki kake yi?', ph: 'wa-né i-rin aï-ki ka-ké yi', ctx: 'Identification sociale' },
    ],
    dialogueTitle: 'Vérifier l’identité au bureau',
    dialogueSetting: 'Consultation externe — ouverture du dossier.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Bonjour, quel est votre nom complet ?', ha: 'Sannu, yaya cikakken sunanki?', ph: 'sàn-nou, ya-ya tchi-kak-kén sou-nan-ki' },
      { role: 'Patient', label: 'Patiente', fr: 'Je m’appelle Mariama.', ha: 'Sunana Mariama.', ph: 'sou-na-na ma-ri-a-ma' },
      { role: 'Soignant', label: 'Médecin', fr: 'Quel âge avez-vous ?', ha: 'Shekarunki nawa?', ph: 'ché-ka-roun-ki na-wa' },
      { role: 'Patient', label: 'Patiente', fr: 'J’ai trente-deux ans.', ha: 'Shekaruna talatin da biyu.', ph: 'ché-ka-rou-na ta-la-tin da bi-you' },
    ],
    usageContext: 'Vérifiez calmement la concordance entre le nom annoncé et le carnet de santé.',
    summary: ['Recueillir nom, âge (« shekaru »), ville et profession dès l’accueil.'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Shekarunki nawa? » ?', options: ['Quel âge avez-vous ? (femme)', 'Où habitez-vous ?', 'Avez-vous mal ?', 'Depuis quand ?'], correctIndex: 0, explanation: '« Shekaru » = années/âge.' },
      { domain: 'vocabulaire', prompt: 'Comment appelle-t-on le carnet de santé ?', options: ['Katin asibiti', 'Takardar magani', 'Gidan magani', 'Gwajin jini'], correctIndex: 0, explanation: '« Katin asibiti » = carte/carnet de l’hôpital.' },
      { domain: 'traduction', prompt: 'Que veut dire « Wane irin aiki kake yi? » ?', options: ['Quel travail faites-vous ?', 'Où allez-vous ?', 'Comment dormez-vous ?', 'Qui vous accompagne ?'], correctIndex: 0, explanation: '« Aiki » = travail/profession.' },
      { domain: 'situation_pratique', prompt: 'Pourquoi valider l’identité dès l’accueil ?', options: ['Éviter toute erreur de dossier', 'Raccourcir la consultation', 'Remplacer l’examen', 'Éviter de saluer'], correctIndex: 0, explanation: 'L’identitovigilance est une base de sécurité des soins.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 2,
    title: 'Motif de consultation',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Poser une question ouverte pour recueillir le motif principal',
      'Laisser le patient s’exprimer sans interrompre prématurément',
      'Reformuler brièvement la plainte principale',
    ],
    intro:
      'Le motif de consultation répond à une question simple mais décisive : qu’est-ce qui a amené le patient aujourd’hui au centre de santé ?',
    explanations: [
      'Privilégiez des questions ouvertes (« Me ya kawo ku yau? ») plutôt que des hypothèses fermées.',
      'Reformulez en une phrase courte pour vérifier que vous avez bien saisi la préoccupation prioritaire.',
    ],
    vocab: [
      { fr: 'Qu’est-ce qui vous amène aujourd’hui ?', ha: 'Me ya kawo ku asibiti yau?', ph: 'mé ya ka-wo kou a-si-bi-ti yaou' },
      { fr: 'Problème / Plainte principale', ha: 'Matsala', ph: 'mat-sa-la' },
      { fr: 'Ce qui vous dérange le plus', ha: 'Abin da ya fi damunka', ph: 'a-bin da ya fi da-moun-ka' },
      { fr: 'Expliquez-moi', ha: 'Yi min bayani', ph: 'yi min ba-ya-ni' },
    ],
    examples: [
      { fr: 'Expliquez-moi ce qui vous amène aujourd’hui.', ha: 'Yi min bayanin abin da ya kawo ka yau.', ph: 'yi min ba-ya-nin a-bin da ya ka-wo ka yaou', ctx: 'Question ouverte' },
    ],
    dialogueTitle: 'Recueillir le motif principal',
    dialogueSetting: 'Bureau de consultation.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Qu’est-ce qui vous amène aujourd’hui ?', ha: 'Me ya kawo ka asibiti yau?', ph: 'mé ya ka-wo ka a-si-bi-ti yaou' },
      { role: 'Patient', label: 'Patient', fr: 'C’est une toux qui ne passe pas.', ha: 'Tari ne da ya ƙi dainawa.', ph: 'ta-ri né da ya ki daï-na-wa' },
      { role: 'Soignant', label: 'Médecin', fr: 'Y a-t-il un autre problème ?', ha: 'Akwai wata matsala kuma?', ph: 'ak-waï wa-ta mat-sa-la kou-ma' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, je me sens très fatigué.', ha: 'Eh, ina jin gajiya sosai.', ph: 'éh, i-na djin ga-dji-ya so-saï' },
    ],
    usageContext: 'Une écoute patiente évite de passer à côté du vrai motif d’inquiétude du patient.',
    summary: ['Ouvrez par « Me ya kawo ka yau? » puis vérifiez s’il existe une autre plainte (« wata matsala »).'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Matsala » ?', options: ['Problème / difficulté', 'Médicament', 'Ordonnance', 'Analyse'], correctIndex: 0, explanation: '« Matsala » désigne le problème ou motif.' },
      { domain: 'traduction', prompt: 'Comment demander « Expliquez-moi » ?', options: ['Yi min bayani', 'Jira kaɗan', 'Ba komai', 'Sai gobe'], correctIndex: 0, explanation: '« Bayani » = explication.' },
      { domain: 'dialogue', prompt: 'Que signifie « Me ya kawo ka yau? » ?', options: ['Qu’est-ce qui vous amène aujourd’hui ?', 'Où habitez-vous ?', 'Quelle heure est-il ?', 'Qui est-ce ?'], correctIndex: 0, explanation: 'C’est la question ouverte de référence.' },
      { domain: 'situation_pratique', prompt: 'Quel type de question privilégier au tout début ?', options: ['Une question ouverte', 'Une accusation', 'Un diagnostic immédiat', 'Une ordonnance'], correctIndex: 0, explanation: 'La question ouverte laisse le patient décrire son ressenti.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 3,
    title: 'Histoire de la maladie',
    minutes: 17,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Recueillir les circonstances de survenue et les facteurs déclenchants',
      'Demander ce qui calme ou aggrave les symptômes',
      'Vérifier les traitements déjà essayés avant la venue',
    ],
    intro:
      'Comprendre comment tout a commencé oriente directement le raisonnement clinique. Il faut explorer les facteurs déclenchants, aggravants et les soins déjà reçus.',
    explanations: [
      'Demandez toujours si le patient a déjà pris des remèdes modernes ou traditionnels avant la consultation.',
    ],
    vocab: [
      { fr: 'Comment cela a-t-il commencé ?', ha: 'Yaya abin ya fara?', ph: 'ya-ya a-bin ya fa-ra' },
      { fr: 'Qu’est-ce qui l’aggrave ?', ha: 'Me yake ƙara shi?', ph: 'mé ya-ké ka-ra chi' },
      { fr: 'Qu’est-ce qui le calme ?', ha: 'Me yake rage shi?', ph: 'mé ya-ké ra-gué chi' },
      { fr: 'Avez-vous déjà pris un médicament ?', ha: 'Ka sha wani magani tun kafin yanzu?', ph: 'ka cha wa-ni ma-ga-ni toun ka-fin yan-zou' },
    ],
    examples: [
      { fr: 'Quand vous marchez, est-ce plus fort ?', ha: 'Idan ka yi tafiya yana ƙaruwa?', ph: 'i-dan ka yi ta-fi-ya ya-na ka-rou-wa', ctx: 'Facteur aggravant' },
    ],
    dialogueTitle: 'Reconstituer le scénario clinique',
    dialogueSetting: 'Consultation médicale.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Comment la douleur a-t-elle commencé ?', ha: 'Yaya ciwon ya fara?', ph: 'ya-ya tchi-won ya fa-ra' },
      { role: 'Patient', label: 'Patient', fr: 'D’un coup après avoir mangé.', ha: 'Kwatsam bayan na ci abinci.', ph: 'kwat-sam ba-yan na tchi a-bin-tchi' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous pris quelque chose ?', ha: 'Ka sha wani magani?', ph: 'ka cha wa-ni ma-ga-ni' },
      { role: 'Patient', label: 'Patient', fr: 'Non, rien encore.', ha: 'A’a, ban sha komai ba.', ph: 'a-a, ban cha ko-maï ba' },
    ],
    usageContext: 'Poser la question des traitements préalables sans jugement permet d’obtenir une réponse honnête.',
    summary: ['Explorez : début (« ya fara »), facteur aggravant (« ƙara »), facteur calmant (« rage »), automédication.'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « rage » dans ce contexte ?', options: ['Diminuer / calmer', 'Augmenter', 'Arrêter brutalement', 'Compter'], correctIndex: 0, explanation: '« Rage » signifie réduire, atténuer.' },
      { domain: 'vocabulaire', prompt: 'Que signifie « ƙara » ?', options: ['Augmenter / aggraver', 'Diminuer', 'Soigner', 'Dormir'], correctIndex: 0, explanation: '« Ƙara » exprime l’augmentation.' },
      { domain: 'traduction', prompt: 'Que veut dire « Ban sha komai ba » ?', options: ['Je n’ai rien pris', 'J’ai pris beaucoup', 'J’ai mangé ce matin', 'Je suis guéri'], correctIndex: 0, explanation: 'Négation complète d’une prise orale.' },
      { domain: 'situation_pratique', prompt: 'Pourquoi demander les remèdes déjà pris ?', options: ['Éviter les interactions et adapter le diagnostic', 'Faire payer plus cher', 'Terminer plus vite', 'Remplacer la pesée'], correctIndex: 0, explanation: 'Les prises antérieures modifient souvent le tableau clinique.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 4,
    title: 'Début et évolution des symptômes',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Préciser l’ancienneté exacte en heures, jours ou semaines',
      'Distinguer un début brutal d’un début progressif',
      'Évaluer si l’état s’améliore, stagne ou s’aggrave',
    ],
    intro:
      'La chronologie d’un symptôme distingue souvent une urgence aiguë d’une pathologie chronique évoluant depuis plusieurs mois.',
    explanations: [
      'Utilisez les repères appris au Niveau 1 : « tun jiya » (depuis hier), « tun kwana uku » (depuis trois jours), « tun wata guda » (depuis un mois).',
    ],
    vocab: [
      { fr: 'Depuis trois jours', ha: 'Tun kwana uku', ph: 'toun kwa-na ou-kou' },
      { fr: 'Depuis une semaine', ha: 'Tun mako guda', ph: 'toun ma-ko gou-da' },
      { fr: 'Brutalement / D’un coup', ha: 'Kwatsam', ph: 'kwat-sam' },
      { fr: 'Progressivement', ha: 'A hankali a hankali', ph: 'a han-ka-li a han-ka-li' },
      { fr: 'Est-ce que ça empire ?', ha: 'Yana ƙara muni?', ph: 'ya-na ka-ra mou-ni' },
    ],
    examples: [
      { fr: 'Est-ce arrivé brutalement ou petit à petit ?', ha: 'Kwatsam ya fara ko a hankali?', ph: 'kwat-sam ya fa-ra ko a han-ka-li', ctx: 'Mode d’installation' },
    ],
    dialogueTitle: 'Préciser la chronologie',
    dialogueSetting: 'Entretien clinique structuré.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Depuis quand avez-vous cette fièvre ?', ha: 'Tun yaushe kake wannan zazzabi?', ph: 'toun yaou-ché ka-ké wan-nan zaz-za-bi' },
      { role: 'Patient', label: 'Patient', fr: 'Depuis quatre jours.', ha: 'Tun kwana huɗu.', ph: 'toun kwa-na hou-dou' },
      { role: 'Soignant', label: 'Médecin', fr: 'Est-ce que cela s’aggrave ?', ha: 'Yana ƙara muni ne?', ph: 'ya-na ka-ra mou-ni né' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, surtout la nuit.', ha: 'Eh, musamman da dare.', ph: 'éh, mou-sam-man da da-ré' },
    ],
    usageContext: 'Les repères de jours et de moments (« da dare » = la nuit) clarifient les fièvres cycliques ou toux nocturnes.',
    summary: ['Associez toujours « tun » (depuis) à une durée chiffrée et précisez l’évolution.'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Kwatsam » ?', options: ['Brutalement / soudainement', 'Lentement', 'Toujours', 'Jamais'], correctIndex: 0, explanation: '« Kwatsam » indique un début brusque.' },
      { domain: 'traduction', prompt: 'Comment dire « depuis une semaine » ?', options: ['Tun mako guda', 'Tun jiya', 'Tun safe', 'Tun gobe'], correctIndex: 0, explanation: '« Mako guda » = une semaine.' },
      { domain: 'dialogue', prompt: 'Que signifie « musamman da dare » ?', options: ['Surtout la nuit', 'Uniquement le matin', 'Hier après-midi', 'Toute la semaine'], correctIndex: 0, explanation: '« Musamman » = surtout.' },
      { domain: 'situation_pratique', prompt: 'Quelle question évalue l’aggravation ?', options: ['Yana ƙara muni?', 'Yaya sunanka?', 'Ina gidan magani?', 'Lafiya lau?'], correctIndex: 0, explanation: '« Ƙara muni » = devenir plus grave.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 5,
    title: 'Antécédents médicaux et chirurgicaux',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Rechercher les maladies antérieures et hospitalisations',
      'Demander les antécédents d’opérations chirurgicales',
      'Vérifier systématiquement les allergies médicamenteuses',
    ],
    intro:
      'Connaître les antécédents évite de répéter des erreurs thérapeutiques et protège le patient, notamment contre les allergies graves.',
    explanations: [
      '« An taɓa yi maka tiyata? » demande si le patient a déjà subi une opération chirurgicale.',
      'Ne quittez jamais l’interrogatoire sans vérifier les réactions allergiques aux médicaments.',
    ],
    vocab: [
      { fr: 'Avez-vous déjà été hospitalisé ?', ha: 'An taɓa kwantar da kai a asibiti?', ph: 'an ta-ba kwan-tar da kaï a a-si-bi-ti' },
      { fr: 'Opération chirurgicale', ha: 'Tiyata', ph: 'ti-ya-ta' },
      { fr: 'Allergie (réaction au médicament)', ha: 'Matsalar magani / Rashin jituwa da magani', ph: 'mat-sa-lar ma-ga-ni' },
      { fr: 'Traitement habituel', ha: 'Maganin da kake sha kullum', ph: 'ma-ga-nin da ka-ké cha koul-loum' },
    ],
    examples: [
      { fr: 'Y a-t-il un médicament qui vous provoque une réaction ?', ha: 'Akwai maganin da baya dacewa da kai?', ph: 'ak-waï ma-ga-nin da ba-ya da-tché-wa da kaï', ctx: 'Dépistage allergie' },
    ],
    dialogueTitle: 'Vérifier les antécédents et allergies',
    dialogueSetting: 'Consultation pré-thérapeutique.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous déjà été opéré ?', ha: 'An taɓa yi maka tiyata?', ph: 'an ta-ba yi ma-ka ti-ya-ta' },
      { role: 'Patient', label: 'Patient', fr: 'Non, jamais.', ha: 'A’a, ba a taɓa ba.', ph: 'a-a, ba a ta-ba ba' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous une allergie à un médicament ?', ha: 'Kana da matsala da wani magani?', ph: 'ka-na da mat-sa-la da wa-ni ma-ga-ni' },
      { role: 'Patient', label: 'Patient', fr: 'Pas que je sache.', ha: 'Babu wanda na sani.', ph: 'ba-bou wan-da na sa-ni' },
    ],
    usageContext: 'Formulez la question sur les allergies en termes concrets (démangeaisons, boutons, gonflement après médicament).',
    summary: ['Tiyata (chirurgie), kwantar da kai (hospitalisation), vérification systématique des allergies.'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Tiyata » ?', options: ['Opération chirurgicale', 'Analyse de sang', 'Repos au lit', 'Ordonnance'], correctIndex: 0, explanation: '« Tiyata » désigne la chirurgie.' },
      { domain: 'traduction', prompt: 'Que veut dire « A’a, ba a taɓa ba » ?', options: ['Non, jamais', 'Oui, souvent', 'Peut-être demain', 'Seulement une fois'], correctIndex: 0, explanation: 'Négation d’expérience antérieure.' },
      { domain: 'dialogue', prompt: 'Comment demander s’il existe un traitement quotidien ?', options: ['Maganin da kake sha kullum', 'Katin asibiti', 'Tun jiya', 'Zazzabi kaɗan'], correctIndex: 0, explanation: '« Kullum » = chaque jour / toujours.' },
      { domain: 'situation_pratique', prompt: 'Quel élément est prioritaire avant de prescrire ?', options: ['Vérifier les allergies', 'Demander le métier du voisin', 'Omettre les antécédents', 'Prescrire d’emblée'], correctIndex: 0, explanation: 'La sécurité médicamenteuse exige ce contrôle.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 6,
    title: 'Antécédents familiaux',
    minutes: 14,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Nommer père, mère, frère, sœur et enfant',
      'Interroger sur les maladies connues dans la famille',
      'Aborder les sujets familiaux avec respect',
    ],
    intro:
      'Les antécédents familiaux éclairent les prédispositions héréditaires (hypertension, diabète, drépanocytose, asthme) et les contagions possibles.',
    explanations: [
      'Posez une question collective puis affinez si nécessaire sur le père (« uba »), la mère (« uwa ») ou les enfants (« ’ya’ya »).',
    ],
    vocab: [
      { fr: 'Famille', ha: 'Iyali / Gida', ph: 'i-ya-li / gui-da' },
      { fr: 'Père / Mère', ha: 'Uba / Uwa', ph: 'ou-ba / ou-wa' },
      { fr: 'Enfant(s)', ha: 'Yaro / ’Ya’ya', ph: 'ya-ro / ya-ya' },
      { fr: 'Y a-t-il cette maladie dans votre famille ?', ha: 'Akwai wannan ciwo a gidan ku?', ph: 'ak-waï wan-nan tchi-wo a gui-dan kou' },
    ],
    examples: [
      { fr: 'Votre mère a-t-elle du diabète ?', ha: 'Uwarka tana da ciwon suga?', ph: 'ou-war-ka ta-na da tchi-won sou-ga', ctx: 'Recherche familiale' },
    ],
    dialogueTitle: 'Rechercher une prédisposition familiale',
    dialogueSetting: 'Consultation de médecine générale.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Y a-t-il de l’hypertension dans votre famille ?', ha: 'Akwai hawan jini a cikin iyalinku?', ph: 'ak-waï ha-wan dji-ni a tchi-kin i-ya-lin-kou' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, mon père en a.', ha: 'Eh, uba na yana da shi.', ph: 'éh, ou-ba na ya-na da chi' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et vos frères et sœurs ?', ha: '’Yan uwanka fa?', ph: 'yan ou-wan-ka fa' },
      { role: 'Patient', label: 'Patient', fr: 'Ils vont bien.', ha: 'Suna lafiya.', ph: 'sou-na la-fi-ya' },
    ],
    usageContext: 'Dans le contexte familial nigérien, « ’yan uwa » regroupe frères, sœurs et proches parents.',
    summary: ['Iyali (famille), uba (père), uwa (mère), ’yan uwa (frères et sœurs).'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Uwa » ?', options: ['La mère', 'Le père', 'La sœur', 'Le voisin'], correctIndex: 0, explanation: '« Uwa » = mère ; « uba » = père.' },
      { domain: 'vocabulaire', prompt: 'Que signifie « Iyali » ?', options: ['La famille', 'L’hôpital', 'Le travail', 'La rue'], correctIndex: 0, explanation: '« Iyali » désigne le foyer/la famille.' },
      { domain: 'traduction', prompt: 'Que veut dire « Suna lafiya » ?', options: ['Ils vont bien', 'Ils sont partis', 'Ils ont de la fièvre', 'Ils attendent'], correctIndex: 0, explanation: '« Suna » = ils/elles (présent).' },
      { domain: 'situation_pratique', prompt: 'Pourquoi explorer les antécédents familiaux ?', options: ['Repérer des risques héréditaires ou contagieux', 'Connaître le quartier', 'Tester la mémoire du patient', 'Allonger le dossier'], correctIndex: 0, explanation: 'Essentiel pour la prévention et le diagnostic.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 7,
    title: 'Habitudes de vie et facteurs de risque',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Questionner avec neutralité sur le tabac, l’alimentation, le sommeil et l’activité',
      'Comprendre les réponses sans jugement moral',
      'Encourager des habitudes protectrices',
    ],
    intro:
      'Aborder les habitudes de vie demande beaucoup de bienveillance afin que le patient réponde en toute confiance.',
    explanations: [
      'Utilisez un ton neutre et respectueux : « Kana shan taba? » (fumez-vous ?), « Kana samun barci? » (dormez-vous bien ?).',
    ],
    vocab: [
      { fr: 'Alimentation / Nourriture', ha: 'Abinci', ph: 'a-bin-tchi' },
      { fr: 'Sommeil', ha: 'Barci', ph: 'bar-tchi' },
      { fr: 'Tabac / Cigarette', ha: 'Taba / Sigari', ph: 'ta-ba / si-ga-ri' },
      { fr: 'Sport / Activité physique', ha: 'Motsa jiki', ph: 'mo-tsa dji-ki' },
      { fr: 'Eau potable', ha: 'Ruwa mai tsafta', ph: 'rou-wa maï tsa-fta' },
    ],
    examples: [
      { fr: 'Dormez-vous bien la nuit ?', ha: 'Kana samun barci mai kyau da dare?', ph: 'ka-na sa-moun bar-tchi maï kyaou da da-ré', ctx: 'Hygiène de vie' },
    ],
    dialogueTitle: 'Évaluer le mode de vie sans juger',
    dialogueSetting: 'Entretien de prévention.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Fumez-vous du tabac ?', ha: 'Kana shan sigari?', ph: 'ka-na chan si-ga-ri' },
      { role: 'Patient', label: 'Patient', fr: 'Non, je ne fume pas.', ha: 'A’a, ba na sha.', ph: 'a-a, ba na cha' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et votre sommeil ?', ha: 'Barcinka fa?', ph: 'bar-tchin-ka fa' },
      { role: 'Patient', label: 'Patient', fr: 'Je dors bien.', ha: 'Ina barci sosai.', ph: 'i-na bar-tchi so-saï' },
    ],
    usageContext: 'Une attitude non jugeante encourage le patient à partager honnêtement ses habitudes.',
    summary: ['Abinci (nourriture), barci (sommeil), motsa jiki (activité physique), ruwa mai tsafta (eau propre).'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Barci » ?', options: ['Le sommeil', 'L’eau', 'La marche', 'Le sel'], correctIndex: 0, explanation: '« Barci » = sommeil.' },
      { domain: 'vocabulaire', prompt: 'Comment dit-on « eau propre » ?', options: ['Ruwa mai tsafta', 'Ruwa kaɗan', 'Abinci mai zafi', 'Motsa jiki'], correctIndex: 0, explanation: '« Tsafta » = propreté.' },
      { domain: 'traduction', prompt: 'Que signifie « Motsa jiki » ?', options: ['Activité physique / sport', 'Dormir tôt', 'Prendre un comprimé', 'S’asseoir'], correctIndex: 0, explanation: 'Littéralement « bouger le corps ».' },
      { domain: 'situation_pratique', prompt: 'Quelle attitude adopter pour questionner sur le tabac ?', options: ['Un ton neutre et respectueux', 'Un ton accusateur', 'Ignorer le sujet', 'Rire'], correctIndex: 0, explanation: 'Le respect garantit la sincérité.' },
    ],
  }),

  buildLesson({
    level: 3,
    order: 8,
    title: 'Synthèse et conduite d’un interrogatoire complet',
    minutes: 18,
    image: SHARED_ILLUSTRATIONS.consultation,
    imageAlt: 'Synthèse complète de l’interrogatoire médical',
    objectives: [
      'Enchaîner logiquement accueil, motif, histoire, chronologie et antécédents',
      'Résumer les points clés au patient avant de passer à l’examen clinique',
      'Préparer l’examen de validation du Niveau 3',
    ],
    intro:
      'Une bonne synthèse sécurise la compréhension mutuelle : vous récapitulez ce que le patient vous a confié avant de débuter l’examen physique.',
    explanations: [
      'Formule charnière idéale : « Idan na fahimce ka da kyau… » (Si je vous ai bien compris…) suivie de la transition : « Yanzu zan duba ka. » (Maintenant je vais vous examiner.).',
    ],
    vocab: [
      { fr: 'Si je vous ai bien compris…', ha: 'Idan na fahimce ka da kyau…', ph: 'i-dan na fa-him-tsé ka da kyaou' },
      { fr: 'Est-ce bien exact ?', ha: 'Haka ne ko?', ph: 'ha-ka né ko' },
      { fr: 'Maintenant je vais vous examiner', ha: 'Yanzu zan duba ka', ph: 'yan-zou zan dou-ba ka' },
      { fr: 'Avez-vous autre chose à ajouter ?', ha: 'Akwai wani abu kuma?', ph: 'ak-waï wa-ni a-bou kou-ma' },
    ],
    examples: [
      { fr: 'Si j’ai bien compris, vous avez de la fièvre depuis trois jours.', ha: 'Idan na fahimce ka, kana zazzabi tun kwana uku.', ph: 'i-dan na fa-him-tsé ka, ka-na zaz-za-bi toun kwa-na ou-kou', ctx: 'Reformulation médicale' },
    ],
    dialogueTitle: 'Transition vers l’examen clinique',
    dialogueSetting: 'Fin d’interrogatoire complet.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Si je comprends bien, fièvre depuis trois jours ?', ha: 'Idan na fahimce ka, zazzabi tun kwana uku?', ph: 'i-dan na fa-him-tsé ka, zaz-za-bi toun kwa-na ou-kou' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, c’est exactement ça.', ha: 'Eh, haka ne.', ph: 'éh, ha-ka né' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous autre chose à ajouter ?', ha: 'Akwai wani abu kuma?', ph: 'ak-waï wa-ni a-bou kou-ma' },
      { role: 'Patient', label: 'Patient', fr: 'Non, docteur. Merci.', ha: 'A’a likita, na gode.', ph: 'a-a li-ki-ta, na go-dé' },
    ],
    usageContext: 'Cette validation croisée réduit les malentendus avant d’aborder le Niveau 4 (Examen clinique).',
    summary: ['Reformulez toujours avant d’examiner (« Idan na fahimce ka da kyau… » → « Haka ne ko? »).'],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Haka ne ko? » ?', options: ['C’est bien cela, n’est-ce pas ?', 'Quelle heure est-il ?', 'Merci beaucoup', 'À demain'], correctIndex: 0, explanation: 'Permet de valider votre reformulation.' },
      { domain: 'traduction', prompt: 'Que veut dire « Yanzu zan duba ka » ?', options: ['Maintenant je vais vous examiner', 'Allez à la pharmacie', 'Rentrez chez vous', 'Dormez bien'], correctIndex: 0, explanation: '« Duba » signifie regarder / examiner.' },
      { domain: 'dialogue', prompt: 'Comment demander « Avez-vous autre chose à ajouter ? » ?', options: ['Akwai wani abu kuma?', 'Ina kwana?', 'Ban sani ba', 'Daga ina?'], correctIndex: 0, explanation: '« Wani abu kuma » = quelque chose d’autre.' },
      { domain: 'situation_pratique', prompt: 'Quel est le rôle d’une synthèse avant l’examen ?', options: ['Vérifier qu’aucun élément n’a été mal compris', 'Éviter de prendre la tension', 'Clore la consultation', 'Remplacer le carnet'], correctIndex: 0, explanation: 'La reformulation sécurise le diagnostic.' },
    ],
  }),
];
