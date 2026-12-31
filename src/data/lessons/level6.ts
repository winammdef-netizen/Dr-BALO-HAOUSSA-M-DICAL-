import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson } from './helpers';

const IMG6 = LEVEL_ILLUSTRATIONS[6];
const IMG_CONSULT = SHARED_ILLUSTRATIONS.consultation;

export const LEVEL_6_LESSONS: LessonContent[] = [
  buildLesson({
    level: 6,
    order: 1,
    title: 'Consultation complète : accueil et interrogatoire',
    minutes: 22,
    image: IMG6,
    imageAlt: 'Médecin conduisant l’accueil et l’interrogatoire complet en haoussa nigérien',
    objectives: [
      'Enchaîner salutations, installation, identité et motif en totale autonomie',
      'Adapter immédiatement le registre au profil du patient',
      'Conduire la première phase d’une consultation sans rupture de communication',
    ],
    intro:
      'Le niveau 6 intègre l’ensemble de vos acquis. Ici, vous mobilisez salutations, vocabulaire médical et interrogatoire dans un enchaînement clinique réaliste au Niger.',
    explanations: [
      'Structurez vos 2 premières minutes : accueil chaleureux → invitation à s’asseoir → identité (nom, âge, provenance) → motif principal.',
      'En haoussa nigérien, prendre quelques secondes pour demander « ina gajiya? » (comment va la fatigue ?) crée une alliance immédiate.',
      'Écoutez le motif jusqu’au bout avant de poser la première question ciblée.',
    ],
    vocab: [
      { fr: 'Soyez le/la bienvenu(e), entrez', ha: 'Maraba, shigo', ph: 'ma-ra-ba, shi-go' },
      { fr: 'Qu’est-ce qui vous amène aujourd’hui ?', ha: 'Me ya kawo ka / ki yau?', ph: 'mé ya ka-wo ka / ki yao' },
      { fr: 'Où habitez-vous ?', ha: 'Ina kake / kike zaune?', ph: 'i-na ka-ké / ki-ké zao-né' },
      { fr: 'Quel est votre âge ?', ha: 'Shekarunka / ki nawa?', ph: 'shé-ka-rounn-ka / ki na-wa' },
      { fr: 'Quel est le problème principal ?', ha: 'Menene babbar matsalar?', ph: 'mé-né-né bab-bar ma-tsa-lar' },
      { fr: 'Je vous écoute attentivement', ha: 'Ina sauraranka da kyau', ph: 'i-na sao-ra-rann-ka da kyao' },
    ],
    examples: [
      { fr: 'Bienvenue, entrez et asseyez-vous. Comment allez-vous ?', ha: 'Maraba, shigo ka zauna. Yaya lafiya?', ph: 'ma-ra-ba, shi-go ka zao-na. ya-ya la-fi-ya', ctx: 'Ouverture' },
      { fr: 'Dites-moi votre nom complet et votre âge.', ha: 'Gaya mini cikakken sunanka da shekarunka.', ph: 'ga-ya mi-ni tchi-kak-kenn sou-nann-ka da shé-ka-rounn-ka', ctx: 'Identification' },
      { fr: 'Qu’est-ce qui vous inquiète le plus aujourd’hui ?', ha: 'Me ya fi damun ka yau?', ph: 'mé ya fi da-mounn ka yao', ctx: 'Priorisation du motif' },
    ],
    dialogueTitle: 'Ouverture complète d’une consultation adulte',
    dialogueSetting: 'Cabinet de médecine générale, Niger',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Bienvenue, asseyez-vous. Quel est votre nom ?', ha: 'Maraba, zauna. Yaya sunanka?', ph: 'ma-ra-ba, zao-na. ya-ya sou-nann-ka' },
      { role: 'Patient', label: 'Patient', fr: 'Je m’appelle Moussa, j’ai trente-cinq ans.', ha: 'Sunana Musa, ina da shekara talatin da biyar.', ph: 'sou-na-na mou-sa, i-na da shé-ka-ra ta-la-tinn da bi-yar' },
      { role: 'Soignant', label: 'Médecin', fr: 'Qu’est-ce qui vous amène aujourd’hui, Moussa ?', ha: 'Me ya kawo ka yau Musa?', ph: 'mé ya ka-wo ka yao mou-sa' },
      { role: 'Patient', label: 'Patient', fr: 'J’ai de la fièvre et mal à la tête depuis trois jours.', ha: 'Ina da zazzabi da ciwon kai tun kwana uku.', ph: 'i-na da zaz-za-bi da tchi-wonn kaï tounn kwa-na ou-kou' },
    ],
    usageContext:
      'Cette fluidité d’entrée met le patient à l’aise et garantit un recueil d’information exact dès les premières secondes.',
    summary: [
      'Accueil chaleureux + identification complète + motif ouvert.',
      '« Me ya fi damun ka yau? » : qu’est-ce qui vous gêne le plus aujourd’hui ?',
      'Respecter la pause d’écoute initiale.',
    ],
    quiz: [
      { id: 'n6-l1-q1', domain: 'dialogue', prompt: 'Que demande « Me ya fi damun ka yau? » ?', options: ['Qu’est-ce qui vous dérange le plus aujourd’hui ?', 'Où travaillez-vous ?', 'Quand êtes-vous né ?', 'Avez-vous mangé ?'], correctIndex: 0, explanation: 'Permet de prioriser le motif principal.' },
      { id: 'n6-l1-q2', domain: 'vocabulaire', prompt: 'Que signifie « cikakken suna » ?', options: ['Le nom complet', 'Le prénom seul', 'L’adresse', 'Le quartier'], correctIndex: 0, explanation: '« Cikakke » = complet.' },
      { id: 'n6-l1-q3', domain: 'traduction', prompt: 'Comment dire « Bienvenue, entrez » ?', options: ['Maraba, shigo', 'Koma gida', 'Yi shiru', 'Tashi tsaye'], correctIndex: 0, explanation: 'Formule naturelle et accueillante.' },
      { id: 'n6-l1-q4', domain: 'situation_pratique', prompt: 'Quel ordre suivre en début de consultation ?', options: ['Saluer → Installer → Identifier → Motif', 'Prescrire → Saluer', 'Examiner → Demander le nom', 'Fermer la porte → Ne rien demander'], correctIndex: 0, explanation: 'Structure clinique logique et respectueuse.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 2,
    title: 'Consultation complète : histoire de la maladie',
    minutes: 22,
    image: IMG_CONSULT,
    imageAlt: 'Médecin reconstituant la chronologie précise des symptômes',
    objectives: [
      'Reconstruire la chronologie exacte du début à ce jour',
      'Explorer l’intensité, les facteurs aggravants et soulageants',
      'Vérifier les traitements déjà pris avant la consultation',
    ],
    intro:
      'L’histoire de la maladie repose sur la précision chronologique : quand, comment, évolution, intensité, signes associés et automédication éventuelle.',
    explanations: [
      'Combinez « tun yaushe? » (depuis quand ?) et « ta yaya ya fara? » (comment cela a-t-il commencé ?).',
      'Demandez systématiquement ce qui a déjà été tenté : médicaments de pharmacie, comprimés du marché ou remèdes traditionnels (« maganin gargajiya »).',
      'Terminez cette partie par une reformulation courte pour valider la chronologie.',
    ],
    vocab: [
      { fr: 'Comment cela a-t-il commencé ?', ha: 'Ta yaya abin ya fara?', ph: 'ta ya-ya a-binn ya fa-ra' },
      { fr: 'Est-ce que ça s’aggrave ou ça diminue ?', ha: 'Yana karuwa ne ko yana raguwa?', ph: 'ya-na ka-rou-wa né ko ya-na ra-gou-wa' },
      { fr: 'Avez-vous déjà pris un traitement ?', ha: 'Ka / Kin sha wani magani tuni?', ph: 'ka / kinn sha wa-ni ma-ga-ni tou-ni' },
      { fr: 'Des remèdes traditionnels ?', ha: 'Maganin gargajiya', ph: 'ma-ga-ninn gar-ga-dji-ya' },
      { fr: 'Qu’est-ce qui soulage la douleur ?', ha: 'Me yake rage zafin?', ph: 'mé ya-ké ra-gé za-finn' },
      { fr: 'Avez-vous vomi ou eu la diarrhée ?', ha: 'Ka / Kin yi amai ko zawo?', ph: 'ka / kinn yi a-maï ko za-wo' },
    ],
    examples: [
      { fr: 'Depuis le début, la fièvre augmente-t-elle le soir ?', ha: 'Tun farko, zazzabin yana karuwa da yamma ne?', ph: 'tounn far-ko, zaz-za-binn ya-na ka-rou-wa da yam-ma né', ctx: 'Rythme fébrile' },
      { fr: 'Avez-vous pris quelque chose avant de venir ici ?', ha: 'Ka sha wani abu kafin ka zo nan?', ph: 'ka sha wa-ni a-bou ka-finn ka zo nann', ctx: 'Automédication' },
      { fr: 'Est-ce qu’il y a eu un changement depuis hier ?', ha: 'An samu wani canji tun jiya?', ph: 'ann sa-mou wa-ni tchann-dji tounn dji-ya', ctx: 'Évolution récente' },
    ],
    dialogueTitle: 'Chronologie complète d’un épisode fébrile',
    dialogueSetting: 'Salle de consultation',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Comment la fièvre a-t-elle commencé ?', ha: 'Ta yaya zazzabin ya fara?', ph: 'ta ya-ya zaz-za-binn ya fa-ra' },
      { role: 'Patient', label: 'Patient', fr: 'D’abord des frissons la nuit, puis la fièvre a augmenté.', ha: 'Da farko sanyi da daddare, sannan zazzabin ya karu.', ph: 'da far-ko san-yi da dad-da-ré, san-nann zaz-za-binn ya ka-rou' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous pris un médicament avant de venir ?', ha: 'Ka sha wani magani kafin ka zo?', ph: 'ka sha wa-ni ma-ga-ni ka-finn ka zo' },
      { role: 'Patient', label: 'Patient', fr: 'J’ai pris deux comprimés hier soir.', ha: 'Na sha kwaya biyu jiya da daddare.', ph: 'na sha kwa-ya bi-you dji-ya da dad-da-ré' },
    ],
    usageContext:
      'Interroger sans jugement sur l’automédication ou les remèdes traditionnels permet au patient d’être totalement honnête sur ce qu’il a réellement pris.',
    summary: [
      '« Ta yaya ya fara? » : comment cela a-t-il commencé ?',
      '« Karuwa / raguwa » : augmenter / diminuer.',
      'Demander sans jugement les traitements déjà pris (modernes et traditionnels).',
    ],
    quiz: [
      { id: 'n6-l2-q1', domain: 'vocabulaire', prompt: 'Que signifie « yana raguwa » ?', options: ['Il diminue', 'Il augmente', 'Il reste pareil', 'Il commence'], correctIndex: 0, explanation: '« Raguwa » = diminution / amélioration.' },
      { id: 'n6-l2-q2', domain: 'vocabulaire', prompt: 'Que désigne « maganin gargajiya » ?', options: ['Remède traditionnel', 'Comprimé effervescent', 'Injection', 'Analyse de sang'], correctIndex: 0, explanation: '« Gargajiya » = traditionnel.' },
      { id: 'n6-l2-q3', domain: 'dialogue', prompt: '« Ka sha wani abu kafin ka zo nan? » explore…', options: ['L’automédication antérieure', 'L’adresse du patient', 'La profession', 'Le poids'], correctIndex: 0, explanation: 'Vérifie tout produit pris avant la consultation.' },
      { id: 'n6-l2-q4', domain: 'situation_pratique', prompt: 'Quelle attitude adopter quand le patient évoque un remède traditionnel ?', options: ['Écouter sans juger et noter', 'Le gronder', 'Quitter la pièce', 'Ignorer l’information'], correctIndex: 0, explanation: 'Le non-jugement est indispensable pour éviter les interactions.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 3,
    title: 'Consultation complète : antécédents',
    minutes: 20,
    image: IMG_CONSULT,
    imageAlt: 'Médecin recueillant les antécédents médicaux, chirurgicaux et familiaux',
    objectives: [
      'Rechercher les maladies chroniques, allergies et chirurgies antérieures',
      'Interroger sur les antécédents familiaux et les habitudes de vie',
      'Assurer la confidentialité pendant le recueil des informations personnelles',
    ],
    intro:
      'Des antécédents complets évitent les erreurs de prescription (allergies, diabète, hypertension, grossesse) et orientent le raisonnement diagnostique.',
    explanations: [
      'Enchaînez simplement : maladies connues → opérations → allergies → famille → habitudes de vie (tabac, alimentation, sommeil).',
      'Pour une femme en âge de procréer, posez la question de la grossesse avec respect et confidentialité.',
      'Demandez à voir les ordonnances ou carnets anciens (« tsofaffin takardu ») si disponibles.',
    ],
    vocab: [
      { fr: 'Avez-vous une maladie chronique ?', ha: 'Kana / Kina da wata cuta ta dindindin?', ph: 'ka-na / ki-na da wa-ta tchou-ta ta dinn-dinn-dinn' },
      { fr: 'Avez-vous déjà été opéré(e) ?', ha: 'An taba yi maka / miki tiyata?', ph: 'ann ta-ba yi ma-ka / mi-ki ti-ya-ta' },
      { fr: 'Êtes-vous allergique à un médicament ?', ha: 'Akwai maganin da ba ya yi maka / miki dadi?', ph: 'a-kwaï ma-ga-ninn da ba ya yi ma-ka / mi-ki da-di' },
      { fr: 'Dans votre famille ?', ha: 'A cikin iyalinku?', ph: 'a tchi-kinn i-ya-linn-kou' },
      { fr: 'Fumez-vous ?', ha: 'Kana shan taba?', ph: 'ka-na shann ta-ba' },
      { fr: 'Avez-vous d’anciennes ordonnances ?', ha: 'Kana da tsofaffin takardun magani?', ph: 'ka-na da tso-faf-finn ta-kar-dounn ma-ga-ni' },
    ],
    examples: [
      { fr: 'Est-ce qu’il y a un médicament qui vous provoque une réaction ?', ha: 'Akwai maganin da yake sa maka rashin lafiya idan ka sha?', ph: 'a-kwaï ma-ga-ninn da ya-ké sa ma-ka ra-shinn la-fi-ya i-dann ka sha', ctx: 'Recherche d’allergie' },
      { fr: 'Quelqu’un dans votre famille a-t-il la tension ou le diabète ?', ha: 'Akwai mai ciwon suga ko hawan jini a iyalinku?', ph: 'a-kwaï maï tchi-wonn sou-ga ko ha-wann dji-ni a i-ya-linn-kou', ctx: 'Antécédents familiaux' },
      { fr: 'Avez-vous été hospitalisé(e) par le passé ?', ha: 'An taba kwantar da kai a asibiti?', ph: 'ann ta-ba kwan-tar da kaï a a-si-bi-ti', ctx: 'Hospitalisations' },
    ],
    dialogueTitle: 'Vérification des antécédents avant prescription',
    dialogueSetting: 'Cabinet médical',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous déjà eu une opération ?', ha: 'An taba yi maka tiyata?', ph: 'ann ta-ba yi ma-ka ti-ya-ta' },
      { role: 'Patient', label: 'Patient', fr: 'Non docteur, jamais.', ha: 'A’a likita, ba a taba yi ba.', ph: 'a-a li-ki-ta, ba a ta-ba yi ba' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et avez-vous des allergies médicamenteuses ?', ha: 'Kuma akwai maganin da yake ba ka matsala?', ph: 'kou-ma a-kwaï ma-ga-ninn da ya-ké ba ka ma-tsa-la' },
      { role: 'Patient', label: 'Patient', fr: 'Non, je n’en connais pas.', ha: 'A’a, ban sani ba.', ph: 'a-a, bann sa-ni ba' },
    ],
    usageContext:
      'La notion d’allergie n’étant pas toujours exprimée par un seul mot technique, décrire l’effet indésirable (boutons, démangeaisons, malaise) garantit une meilleure réponse.',
    summary: [
      '« Tiyata » : intervention chirurgicale / opération.',
      '« Ciwon suga » : diabète.',
      '« Tsofaffin takardun magani » : anciennes ordonnances.',
      'Décrire concrètement une allergie plutôt que d’employer uniquement un mot savant.',
    ],
    quiz: [
      { id: 'n6-l3-q1', domain: 'vocabulaire', prompt: 'Que signifie « tiyata » ?', options: ['Opération chirurgicale', 'Vaccin', 'Fièvre', 'Tension'], correctIndex: 0, explanation: '« An taba yi maka tiyata? » = avez-vous déjà été opéré ?' },
      { id: 'n6-l3-q2', domain: 'vocabulaire', prompt: 'Que désigne « ciwon suga » ?', options: ['Le diabète', 'Le paludisme', 'La toux', 'La migraine'], correctIndex: 0, explanation: 'Littéralement « la maladie du sucre ».' },
      { id: 'n6-l3-q3', domain: 'traduction', prompt: 'Que veut dire « A cikin iyalinku » ?', options: ['Dans votre famille', 'Dans votre ville', 'Dans votre maison', 'Dans votre travail'], correctIndex: 0, explanation: '« Iyali » = famille.' },
      { id: 'n6-l3-q4', domain: 'situation_pratique', prompt: 'Comment mieux dépister une allergie médicamenteuse ?', options: ['Décrire concrètement les réactions après prise', 'Ne poser aucune question', 'Exiger le nom latin', 'Supposer qu’il n’y en a pas'], correctIndex: 0, explanation: 'Évite les oublis ou incompréhensions.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 4,
    title: 'Consultation complète : examen clinique',
    minutes: 20,
    image: IMG6,
    imageAlt: 'Médecin expliquant clairement ses gestes pendant l’examen clinique complet',
    objectives: [
      'Exécuter l’examen clinique complet en annonçant chaque étape en haoussa',
      'Adapter les consignes et le confort sans hésitation',
      'Restituer simplement les constatations normales ou à explorer',
    ],
    intro:
      'Vous conduisez ici l’examen clinique en intégrant annonce, installation, constantes, inspection, palpation, auscultation et restitution finale.',
    explanations: [
      'Maintenez le fil verbal tout au long de l’examen pour que le patient sache exactement où vous en êtes.',
      'Vérifiez régulièrement la douleur (« ya yi zafi a nan? ») et le confort.',
      'Concluez par un résumé rassurant et les prochaines étapes concrètes.',
    ],
    vocab: [
      { fr: 'Je vais d’abord prendre vos constantes', ha: 'Zan fara auna zafin jiki da jininka', ph: 'zann fa-ra a-ou-na za-finn dji-ki da dji-ninn-ka' },
      { fr: 'Respirez normalement maintenant', ha: 'Yi numfashi kamar yadda ka saba yanzu', ph: 'yi noum-fa-shi ka-mar yad-da ka sa-ba yan-zou' },
      { fr: 'Tout semble normal de ce côté', ha: 'Komai yana da kyau a wannan bangare', ph: 'ko-maï ya-na da kyao a wan-nann ban-ga-ré' },
      { fr: 'Je sens une petite sensibilité ici', ha: 'Na ga akwai dan zafi a nan', ph: 'na ga a-kwaï dann za-fi a nann' },
      { fr: 'Nous allons compléter par un test rapide', ha: 'Za mu kara da gwaji mai sauri', ph: 'za mou ka-ra da gwa-dji maï sao-ri' },
      { fr: 'Vous pouvez vous rhabiller calmement', ha: 'Za ka iya sanya tufafinka a hankali', ph: 'za ka i-ya san-ya tou-fa-finn-ka a hann-ka-li' },
    ],
    examples: [
      { fr: 'J’écoute maintenant votre cœur et vos poumons.', ha: 'Yanzu zan saurari zuciyarka da huhunka.', ph: 'yan-zou zann sao-ra-ri zou-tchi-yar-ka da hou-hounn-ka', ctx: 'Auscultation' },
      { fr: 'Dites-moi si je presse trop fort.', ha: 'Gaya mini idan na matsa da karfi sosai.', ph: 'ga-ya mi-ni i-dann na ma-tsa da kar-fi so-saï', ctx: 'Palpation douce' },
      { fr: 'Les résultats de l’examen sont rassurants.', ha: 'Sakamakon dubawar yana da kyau.', ph: 'sa-ka-ma-konn dou-ba-war ya-na da kyao', ctx: 'Restitution' },
    ],
    dialogueTitle: 'Examen complet et restitution immédiate',
    dialogueSetting: 'Salle d’examen',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Je vais commencer par la température et la tension, puis j’écoute la poitrine.', ha: 'Zan fara da zafin jiki da jininka, sannan in saurari kirji.', ph: 'zann fa-ra da za-finn dji-ki da dji-ninn-ka, san-nann inn sao-ra-ri kir-dji' },
      { role: 'Soignant', label: 'Médecin', fr: 'Respirez profondément… parfait. Avez-vous mal ici au ventre ?', ha: 'Ja numfashi sosai… madalla. Ya yi zafi a nan ciki?', ph: 'dja noum-fa-shi so-saï… ma-dal-la. ya yi za-fi a nann tchi-ki' },
      { role: 'Patient', label: 'Patient', fr: 'Non, seulement un petit inconfort.', ha: 'A’a, dan rashin jin dadi ne kawai.', ph: 'a-a, dann ra-shinn djinn da-di né ka-waï' },
      { role: 'Soignant', label: 'Médecin', fr: 'J’ai terminé. Nous allons faire un test rapide pour confirmer.', ha: 'Na gama dubawa. Za mu yi gwaji mai sauri don tabbatarwa.', ph: 'na ga-ma dou-ba-wa. za mou yi gwa-dji maï sao-ri donn tab-ba-tar-wa' },
    ],
    usageContext:
      'La fluidité verbale pendant l’examen réduit fortement l’angoisse et vous fait gagner un temps précieux en consultation chargée.',
    summary: [
      '« Huhunka » : vos poumons.',
      '« Sakamakon dubawa » : le résultat de l’examen.',
      'Toujours annoncer le test ou l’étape suivante.',
    ],
    quiz: [
      { id: 'n6-l4-q1', domain: 'vocabulaire', prompt: 'Que signifie « huhu » ?', options: ['Le poumon', 'Le cœur', 'L’estomac', 'Le rein'], correctIndex: 0, explanation: '« Huhu » désigne les poumons.' },
      { id: 'n6-l4-q2', domain: 'vocabulaire', prompt: 'Que veut dire « sakamako » ?', options: ['Résultat / issue', 'Douleur', 'Poids', 'Ordonnance'], correctIndex: 0, explanation: '« Sakamakon gwaji » = résultat d’examen.' },
      { id: 'n6-l4-q3', domain: 'traduction', prompt: 'Comment dire « Tout semble normal ici » ?', options: ['Komai yana da kyau a nan', 'Komai ya baci', 'Babu lokaci', 'Zafi sosai'], correctIndex: 0, explanation: 'Permet de rassurer le patient.' },
      { id: 'n6-l4-q4', domain: 'dialogue', prompt: 'Dans « gwaji mai sauri », que propose-t-on ?', options: ['Un test rapide (ex. TDR)', 'Une hospitalisation', 'Un régime', 'Une radiographie'], correctIndex: 0, explanation: '« Sauri » = rapide.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 5,
    title: 'Compréhension spontanée des réponses',
    minutes: 20,
    image: IMG6,
    imageAlt: 'Médecin comprenant immédiatement le récit spontané d’un patient',
    objectives: [
      'Repérer instantanément les mots-clés (temps, localisation, intensité, alarme)',
      'Saisir le sens global d’une phrase naturelle sans traduction mot à mot',
      'Rebondir immédiatement par la question clinique pertinente',
    ],
    intro:
      'En situation réelle, les patients ne suivent pas de script. Cette leçon vous entraîne à repérer l’information médicale essentielle au fil de la parole naturelle.',
    explanations: [
      'Entraînez votre oreille sur 4 repères : QUI (sujet), OÙ (organe), QUAND (durée), COMBIEN/COMMENT (intensité et signes associés).',
      'Acceptez de ne pas connaître chaque mot accessoire tant que le message clinique est compris et vérifié.',
      'Reformulez en une phrase courte (« in ji ka, … » — si je vous comprends bien…) pour confirmer.',
    ],
    vocab: [
      { fr: 'Si je vous comprends bien…', ha: 'Idan na fahimce ka daidai…', ph: 'i-dann na fa-him-tché ka daï-daï' },
      { fr: 'Cela dure depuis hier matin', ha: 'Tun jiya da safe yake yi', ph: 'tounn dji-ya da sa-fé ya-ké yi' },
      { fr: 'Je n’arrive pas à dormir à cause de ça', ha: 'Ba na iya bacci saboda wannan', ph: 'ba na i-ya ba-tchi sa-bo-da wan-nann' },
      { fr: 'C’est venu brusquement', ha: 'Ya zo farat daya', ph: 'ya zo fa-rat da-ya' },
      { fr: 'Je me sens faible', ha: 'Jikina yana da rauni', ph: 'dji-ki-na ya-na da rao-ni' },
      { fr: 'Ça me lance / ça pulse', ha: 'Yana harbawa', ph: 'ya-na har-ba-wa' },
    ],
    examples: [
      { fr: 'Si je vous comprends bien, vous vomissez depuis hier soir ?', ha: 'Idan na fahimce ka daidai, kana amai tun jiya da daddare?', ph: 'i-dann na fa-him-tché ka daï-daï, ka-na a-maï tounn dji-ya da dad-da-ré', ctx: 'Reformulation clinique' },
      { fr: 'La douleur est apparue d’un seul coup ce matin.', ha: 'Ciwo ya zo farat daya yau da safe.', ph: 'tchi-wo ya zo fa-rat da-ya yao da sa-fé', ctx: 'Début brutal' },
      { fr: 'Il se sent très faible depuis trois jours.', ha: 'Yana jin raunin jiki sosai tun kwana uku.', ph: 'ya-na djinn rao-ninn dji-ki so-saï tounn kwa-na ou-kou', ctx: 'Asthénie' },
    ],
    dialogueTitle: 'Rebondir sur un récit spontané',
    dialogueSetting: 'Consultation rapide',
    turns: [
      { role: 'Patient', label: 'Patient', fr: 'Depuis hier soir, mon ventre me lance et je n’ai pas fermé l’œil.', ha: 'Tun jiya da daddare cikina yana harbawa, ban yi bacci ba.', ph: 'tounn dji-ya da dad-da-ré tchi-ki-na ya-na har-ba-wa, bann yi ba-tchi ba' },
      { role: 'Soignant', label: 'Médecin', fr: 'Si je comprends bien, douleur au ventre brutale toute la nuit. Avez-vous vomi ?', ha: 'Idan na fahimta daidai, ciwon ciki duk dare. Ka yi amai?', ph: 'i-dann na fa-him-ta daï-daï, tchi-wonn tchi-ki douk da-ré. ka yi a-maï' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, deux fois ce matin.', ha: 'Eh, sau biyu yau da safe.', ph: 'é, sao bi-you yao da sa-fé' },
      { role: 'Soignant', label: 'Médecin', fr: 'Très bien, je vais examiner votre ventre tout de suite.', ha: 'To, zan duba cikinka nan take.', ph: 'to, zann dou-ba tchi-kinn-ka nann ta-ké' },
    ],
    usageContext:
      'Repérer « tun » (depuis), « sau » (fois) et « saboda » (à cause de) débloque immédiatement la compréhension de la majorité des réponses spontanées.',
    summary: [
      'Repérer QUI / OÙ / QUAND / INTENSITÉ.',
      '« Farat daya » : brusquement / soudainement.',
      '« Rauni » : faiblesse (ou blessure selon le contexte).',
      'Toujours reformuler avec « Idan na fahimce ka daidai… ».',
    ],
    quiz: [
      { id: 'n6-l5-q1', domain: 'comprehension_orale', prompt: 'Que signifie « Ya zo farat daya » ?', options: ['C’est arrivé brusquement', 'C’est arrivé lentement', 'C’est passé hier', 'Ça va revenir demain'], correctIndex: 0, explanation: '« Farat daya » signale un début brutal.' },
      { id: 'n6-l5-q2', domain: 'comprehension_orale', prompt: 'Que veut dire « sau biyu yau da safe » ?', options: ['Deux fois ce matin', 'Deux comprimés le soir', 'Deux jours de fièvre', 'Deux enfants'], correctIndex: 0, explanation: '« Sau » indique le nombre de fois.' },
      { id: 'n6-l5-q3', domain: 'vocabulaire', prompt: 'Dans « ban yi bacci ba », quel symptôme est évoqué ?', options: ['L’insomnie / manque de sommeil', 'La fièvre', 'La toux', 'La douleur thoracique'], correctIndex: 0, explanation: 'Négation « ba… ba » autour de « yi bacci ».' },
      { id: 'n6-l5-q4', domain: 'situation_pratique', prompt: 'Comment confirmer une réponse spontanée ?', options: ['Reformuler brièvement', 'Ne rien dire', 'Passer au patient suivant', 'Changer de sujet'], correctIndex: 0, explanation: 'La reformulation évite toute erreur d’interprétation.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 6,
    title: 'Dialogue médical sans réponses suggérées',
    minutes: 22,
    image: IMG6,
    imageAlt: 'Médecin dialoguant spontanément sans aide-mémoire avec une patiente',
    objectives: [
      'Construire vos propres réponses cliniques sans choix multiples',
      'Passer fluidement d’une question d’interrogatoire à une consigne d’ordonnance',
      'Expliquer posologie, durée et précautions en phrases naturelles',
    ],
    intro:
      'Ici, l’objectif est l’autonomie : formuler vous-même des questions pertinentes, des explications thérapeutiques et des conseils hygiéno-diététiques en haoussa nigérien.',
    explanations: [
      'Travaillez vos phrases à voix haute avant d’ouvrir la correction : c’est ainsi que se crée le réflexe linguistique en consultation réelle.',
      'Pour l’ordonnance, respectez toujours les 4 repères : QUOI (médicament), COMBIEN (dose), QUAND (matin/midi/soir), COMBIEN DE TEMPS (nombre de jours).',
      'Demandez toujours au patient de répéter la prise avec ses propres mots (« don Allah ka maimaita mini yadda za ka sha »).',
    ],
    vocab: [
      { fr: 'Prenez un comprimé matin et soir', ha: 'Ka sha kwaya daya safe da yamma', ph: 'ka sha kwa-ya da-ya sa-fé da yam-ma' },
      { fr: 'Pendant cinq jours', ha: 'Na kwana biyar', ph: 'na kwa-na bi-yar' },
      { fr: 'Après avoir mangé', ha: 'Bayan cin abinci', ph: 'ba-yann tchinn a-binn-tchi' },
      { fr: 'Buvez beaucoup d’eau', ha: 'Ka sha ruwa mai yawa', ph: 'ka sha rou-wa maï ya-wa' },
      { fr: 'Reposez-vous bien', ha: 'Ka huta sosai', ph: 'ka hou-ta so-saï' },
      { fr: 'Revenez demain / dans trois jours', ha: 'Ka dawo gobe / bayan kwana uku', ph: 'ka da-wo go-bé / ba-yann kwa-na ou-kou' },
    ],
    examples: [
      { fr: 'Prenez ce médicament après le repas, matin et soir.', ha: 'Ka sha wannan magani bayan cin abinci, safe da yamma.', ph: 'ka sha wan-nann ma-ga-ni ba-yann tchinn a-binn-tchi, sa-fé da yam-ma', ctx: 'Posologie' },
      { fr: 'Terminez toute la boîte même si vous allez mieux.', ha: 'Ka gama duka maganin ko da ka ji sauki.', ph: 'ka ga-ma dou-ka ma-ga-ninn ko da ka dji sao-ki', ctx: 'Observance' },
      { fr: 'Pouvez-vous me répéter comment vous allez le prendre ?', ha: 'Za ka iya maimaita mini yadda za ka sha?', ph: 'za ka i-ya maï-maï-ta mi-ni yad-da za ka sha', ctx: 'Teach-back' },
    ],
    dialogueTitle: 'Explication autonome d’une ordonnance',
    dialogueSetting: 'Bureau médical',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Prenez un comprimé matin et soir après le repas pendant cinq jours.', ha: 'Ka sha kwaya daya safe da yamma bayan cin abinci na kwana biyar.', ph: 'ka sha kwa-ya da-ya sa-fé da yam-ma ba-yann tchinn a-binn-tchi na kwa-na bi-yar' },
      { role: 'Soignant', label: 'Médecin', fr: 'Buvez beaucoup d’eau et reposez-vous bien.', ha: 'Ka sha ruwa mai yawa ka huta sosai.', ph: 'ka sha rou-wa maï ya-wa ka hou-ta so-saï' },
      { role: 'Patient', label: 'Patient', fr: 'Un matin, un soir après manger pendant cinq jours.', ha: 'Daya safe, daya yamma bayan abinci na kwana biyar.', ph: 'da-ya sa-fé, da-ya yam-ma ba-yann a-binn-tchi na kwa-na bi-yar' },
      { role: 'Soignant', label: 'Médecin', fr: 'Exactement ! Revenez dans trois jours pour le contrôle.', ha: 'Daidai ne! Ka dawo bayan kwana uku don dubawa.', ph: 'daï-daï né! ka da-wo ba-yann kwa-na ou-kou donn dou-ba-wa' },
    ],
    usageContext:
      'La méthode « teach-back » (faire répéter la posologie) réduit considérablement les erreurs de prise médicamenteuse.',
    extraExercises: [
      {
        id: 'n6-l6-e4',
        type: 'traduction',
        prompt: 'Formulez librement en haoussa : « Buvez beaucoup d’eau. »',
        instruction: 'Saisissez votre traduction sans aide suggérée.',
        acceptedAnswers: ['ka sha ruwa mai yawa', 'ki sha ruwa mai yawa', 'sha ruwa mai yawa'],
        explanation: 'Conseil d’hydratation fondamental en clinique courante au Niger.',
      },
    ],
    summary: [
      '4 repères de prescription : médicament, dose, moment, durée.',
      '« Ka gama duka maganin » : terminez tout le traitement.',
      'Toujours vérifier par « teach-back ».',
    ],
    quiz: [
      { id: 'n6-l6-q1', domain: 'traduction', prompt: 'Comment dire « matin et soir » ?', options: ['Safe da yamma', 'Rana da dare', 'Jiya da gobe', 'Yau da jibi'], correctIndex: 0, explanation: '« Safe » = matin, « yamma » = soir.' },
      { id: 'n6-l6-q2', domain: 'vocabulaire', prompt: 'Que signifie « bayan cin abinci » ?', options: ['Après avoir mangé', 'Avant de dormir', 'Avant le repas', 'À jeun'], correctIndex: 0, explanation: '« Bayan » = après.' },
      { id: 'n6-l6-q3', domain: 'situation_pratique', prompt: 'Pourquoi demander au patient de répéter sa posologie ?', options: ['Vérifier la bonne compréhension réelle', 'Tester sa mémoire par jeu', 'Gagner du temps', 'Remplacer l’ordonnance'], correctIndex: 0, explanation: 'Sécurise l’observance thérapeutique.' },
      { id: 'n6-l6-q4', domain: 'dialogue', prompt: '« Ka huta sosai » signifie…', options: ['Reposez-vous bien', 'Marchez beaucoup', 'Ne dormez pas', 'Mangez épicé'], correctIndex: 0, explanation: '« Huta » = se reposer.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 7,
    title: 'Consultation avec un patient difficile',
    minutes: 22,
    image: IMG6,
    imageAlt: 'Médecin désamorçant un désaccord avec calme et pédagogie',
    objectives: [
      'Maintenir professionnalisme et empathie face au refus, au doute ou à la colère',
      'Expliquer sans brusquer pourquoi un médicament réclamé n’est pas indiqué',
      'Reconstruire la confiance et proposer un suivi clair',
    ],
    intro:
      'Il arrive qu’un patient exige une piqûre inutile, doute d’un diagnostic ou souhaite arrêter son traitement dès les premiers signes d’amélioration. Savoir argumenter calmement en haoussa fait toute la différence.',
    explanations: [
      'Validez d’abord l’intention du patient (envie de guérir vite), puis expliquez clairement le risque ou l’intérêt médical.',
      'Évitez les phrases accusatoires : préférez « abin da ya fi maka amfani shi ne… » (ce qui est le plus utile pour vous, c’est…).',
      'Proposez toujours une porte de sortie claire : rendez-vous de contrôle si pas d’amélioration.',
    ],
    vocab: [
      { fr: 'Je comprends que vous vouliez guérir vite', ha: 'Na fahimci kana son ka warke da sauri', ph: 'na fa-him-tchi ka-na sonn ka war-ké da sao-ri' },
      { fr: 'Ce médicament n’est pas nécessaire ici', ha: 'Ba a bukatar wannan maganin a yanzu', ph: 'ba a bou-ka-tar wan-nann ma-ga-ninn a yan-zou' },
      { fr: 'Une piqûre n’est pas toujours meilleure', ha: 'Allura ba kullum take fi kyau ba', ph: 'al-lou-ra ba koul-loum ta-ké fi kyao ba' },
      { fr: 'Ce qui vous aidera le mieux, c’est…', ha: 'Abin da zai fi taimaka maka shi ne…', ph: 'a-binn da zaï fi taï-ma-ka ma-ka shi né' },
      { fr: 'N’arrêtez pas le traitement trop tôt', ha: 'Kada ka daina shan magani da wuri', ph: 'ka-da ka daï-na shann ma-ga-ni da wou-ri' },
      { fr: 'Revenez me voir si ça ne va pas mieux', ha: 'Ka dawo ka gani na idan ba ka ji sauki ba', ph: 'ka da-wo ka ga-ni na i-dann ba ka dji sao-ki ba' },
    ],
    examples: [
      { fr: 'Je comprends votre souhait, mais ce comprimé agit aussi bien sans douleur.', ha: 'Na fahimci abin da kake so, amma wannan kwaya tana aiki da kyau ba tare da zafi ba.', ph: 'na fa-him-tchi a-binn da ka-ké so, am-ma wan-nann kwa-ya ta-na aï-ki da kyao ba ta-ré da za-fi ba', ctx: 'Alternative à l’injection' },
      { fr: 'Même si la fièvre baisse, continuez jusqu’à la fin.', ha: 'Ko da zazzabin ya sauka, ci gaba har karshe.', ph: 'ko da zaz-za-binn ya sao-ka, tchi ga-ba har kar-shé', ctx: 'Observance complète' },
      { fr: 'Si vous n’allez pas mieux dans deux jours, revenez me voir.', ha: 'Idan ba ka ji sauki bayan kwana biyu ba, ka dawo.', ph: 'i-dann ba ka dji sao-ki ba-yann kwa-na bi-you ba, ka da-wo', ctx: 'Filet de sécurité' },
    ],
    dialogueTitle: 'Refuser calmement une piqûre inutile',
    dialogueSetting: 'Salle de consultation',
    turns: [
      { role: 'Patient', label: 'Patient', fr: 'Docteur, donnez-moi une piqûre pour que je guérisse vite !', ha: 'Likita, ka ba ni allura don in warke da sauri!', ph: 'li-ki-ta, ka ba ni al-lou-ra donn inn war-ké da sao-ri' },
      { role: 'Soignant', label: 'Médecin', fr: 'Je comprends que vous vouliez guérir vite, mais une piqûre n’est pas nécessaire ici.', ha: 'Na fahimci kana son ka warke da sauri, amma ba a bukatar allura a nan.', ph: 'na fa-him-tchi ka-na sonn ka war-ké da sao-ri, am-ma ba a bou-ka-tar al-lou-ra a nann' },
      { role: 'Soignant', label: 'Médecin', fr: 'Ce traitement par comprimés est très efficace et plus sûr. Si pas d’amélioration, revenez me voir.', ha: 'Wannan kwaya tana da amfani sosai. Idan ba ka ji sauki ba, ka dawo.', ph: 'wan-nann kwa-ya ta-na da a-m-fa-ni so-saï. i-dann ba ka dji sao-ki ba, ka da-wo' },
      { role: 'Patient', label: 'Patient', fr: 'D’accord docteur, je vais suivre vos conseils.', ha: 'To likita, zan bi shawararka.', ph: 'to li-ki-ta, zann bi sha-wa-rar-ka' },
    ],
    usageContext:
      'La demande insistante d’injections ou d’antibiotiques est fréquente : la pédagogie calme en haoussa nigérien renforce l’autorité médicale bienveillante.',
    summary: [
      'Valider l’intention avant de poser une limite médicale.',
      '« Warke » : guérir.',
      '« Kada ka daina shan magani da wuri » : n’arrêtez pas le traitement trop tôt.',
    ],
    quiz: [
      { id: 'n6-l7-q1', domain: 'vocabulaire', prompt: 'Que signifie « warke » ?', options: ['Guérir', 'Tomber malade', 'Oublier', 'Partir'], correctIndex: 0, explanation: '« Warke » désigne la guérison.' },
      { id: 'n6-l7-q2', domain: 'dialogue', prompt: 'Que dit « Ba a bukatar allura a nan » ?', options: ['Une piqûre n’est pas nécessaire ici', 'Il faut faire deux piqûres', 'La piqûre est prête', 'Revenez pour une piqûre'], correctIndex: 0, explanation: 'Permet de poser une limite clinique clairement.' },
      { id: 'n6-l7-q3', domain: 'situation_pratique', prompt: 'Face à une demande de traitement inutile, quelle démarche ?', options: ['Comprendre l’attente, expliquer et proposer un suivi', 'Céder systématiquement', 'Expulser le patient', 'Refuser sans aucune explication'], correctIndex: 0, explanation: 'Allie sécurité médicale et respect humain.' },
      { id: 'n6-l7-q4', domain: 'vocabulaire', prompt: 'Que veut dire « shawara » ?', options: ['Conseil / recommandation', 'Douleur', 'Analyse', 'Poids'], correctIndex: 0, explanation: '« Bi shawararka » = suivre votre conseil.' },
    ],
  }),

  buildLesson({
    level: 6,
    order: 8,
    title: 'Simulation intégrale d’une consultation médicale',
    minutes: 25,
    image: IMG6,
    imageAlt: 'Médecin finalisant une consultation complète avec une patiente satisfaite',
    objectives: [
      'Mobiliser les 6 niveaux en une seule consultation fluide de bout en bout',
      'Passer sans friction de l’accueil à la conclusion et aux conseils de santé',
      'Préparer efficacement l’accès aux simulations cliniques interactives (Phase 3)',
    ],
    intro:
      'Cette dernière leçon du programme rassemble toutes les compétences : accueil, interrogatoire, antécédents, examen clinique, explication du traitement, conseils et au revoir respectueux.',
    explanations: [
      'Revoyez votre feuille de route complète : (1) Accueil & identité, (2) Motif & histoire, (3) Antécédents, (4) Examen & constantes, (5) Diagnostic expliqué, (6) Ordonnance & teach-back, (7) Conseils & suivi.',
      'Cette leçon prépare directement l’examen du niveau 6 (seuil 15/20) puis les simulations cliniques interactives de la phase suivante.',
      'Continuez à pratiquer à voix haute dès que les enregistrements natifs seront ajoutés dans Firebase Storage.',
    ],
    vocab: [
      { fr: 'Buvez beaucoup d’eau', ha: 'Ka sha ruwa mai yawa', ph: 'ka sha rou-wa maï ya-wa' },
      { fr: 'Mangez une bonne nourriture', ha: 'Ka ci abinci mai kyau', ph: 'ka tchi a-binn-tchi maï kyao' },
      { fr: 'Reposez-vous bien', ha: 'Ka huta sosai', ph: 'ka hou-ta so-saï' },
      { fr: 'Revenez demain', ha: 'Ka dawo gobe', ph: 'ka da-wo go-bé' },
      { fr: 'Que Dieu vous donne la guérison', ha: 'Allah ya ba ka / ki lafiya', ph: 'al-la ya ba ka / ki la-fi-ya' },
      { fr: 'Au revoir et bon rétablissement', ha: 'Sai an jima, Allah ya saukaka', ph: 'saï ann dji-ma, al-la ya sao-ka-ka' },
    ],
    examples: [
      { fr: 'Buvez beaucoup d’eau, mangez bien et reposez-vous.', ha: 'Ka sha ruwa mai yawa, ka ci abinci mai kyau, ka huta sosai.', ph: 'ka sha rou-wa maï ya-wa, ka tchi a-binn-tchi maï kyao, ka hou-ta so-saï', ctx: 'Conseils finaux' },
      { fr: 'Revenez demain pour vérifier votre état.', ha: 'Ka dawo gobe don mu kara duba ka.', ph: 'ka da-wo go-bé donn mou ka-ra dou-ba ka', ctx: 'Suivi' },
      { fr: 'Que Dieu vous accorde une prompte guérison.', ha: 'Allah ya ba ka lafiya, ya saukaka maka.', ph: 'al-la ya ba ka la-fi-ya, ya sao-ka-ka ma-ka', ctx: 'Au revoir chaleureux' },
    ],
    dialogueTitle: 'Consultation intégrale du premier mot au départ',
    dialogueSetting: 'Centre de santé, Niger',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Bienvenue Maman, asseyez-vous. Qu’est-ce qui vous amène ?', ha: 'Maraba Mama, ku zauna. Me ya kawo ku yau?', ph: 'ma-ra-ba ma-ma, kou zao-na. mé ya ka-wo kou yao' },
      { role: 'Patient', label: 'Patiente', fr: 'J’ai de la fièvre et de la fatigue depuis deux jours.', ha: 'Ina da zazzabi da gajiya tun kwana biyu.', ph: 'i-na da zaz-za-bi da ga-dji-ya tounn kwa-na bi-you' },
      { role: 'Soignant', label: 'Médecin', fr: 'J’ai terminé l’examen et le test. Voici votre traitement et reposez-vous bien.', ha: 'Na gama dubawa da gwaji. Ga maganinku, ku huta sosai.', ph: 'na ga-ma dou-ba-wa da gwa-dji. ga ma-ga-ninn-kou, kou hou-ta so-saï' },
      { role: 'Soignant', label: 'Médecin', fr: 'Revenez demain si besoin. Bon rétablissement !', ha: 'Ku dawo gobe idan da bukata. Allah ya ba ku lafiya!', ph: 'kou da-wo go-bé i-dann da bou-ka-ta. al-la ya ba kou la-fi-ya' },
    ],
    usageContext:
      'Clôturer une consultation par « Allah ya ba ka / ki lafiya » reflète pleinement la bienveillance et l’ancrage culturel du soin au Niger.',
    summary: [
      'Vous maîtrisez la structure complète d’une consultation en haoussa nigérien.',
      'Conseils clés : hydratation, alimentation équilibrée, repos, suivi.',
      'Validez maintenant l’examen du niveau 6 pour achever la Phase 2.',
    ],
    quiz: [
      { id: 'n6-l8-q1', domain: 'vocabulaire', prompt: 'Que signifie « Ka sha ruwa mai yawa » ?', options: ['Buvez beaucoup d’eau', 'Mangez du riz', 'Dormez tard', 'Revenez lundi'], correctIndex: 0, explanation: 'Conseil d’hydratation fondamental.' },
      { id: 'n6-l8-q2', domain: 'vocabulaire', prompt: 'Que veut dire « Ka dawo gobe » ?', options: ['Revenez demain', 'Venez hier', 'Partez maintenant', 'Appelez ce soir'], correctIndex: 0, explanation: '« Gobe » = demain.' },
      { id: 'n6-l8-q3', domain: 'dialogue', prompt: 'Quelle formule conclut chaleureusement la consultation au Niger ?', options: ['Allah ya ba ka lafiya', 'Tafi da sauri', 'Babu komai', 'Yi shiru'], correctIndex: 0, explanation: 'Souhaite la santé et le rétablissement.' },
      { id: 'n6-l8-q4', domain: 'situation_pratique', prompt: 'Avant de terminer, quel contrôle assure la sécurité ?', options: ['Vérifier que la posologie et les signes d’alerte sont compris', 'Ne rien récapituler', 'Garder le carnet', 'Fermer le dossier sans parler'], correctIndex: 0, explanation: 'Assure une prise en charge réussie à domicile.' },
    ],
  }),
];
