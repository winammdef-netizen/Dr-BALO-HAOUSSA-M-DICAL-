import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson, EMPTY_AUDIO } from './helpers';

const IMG = LEVEL_ILLUSTRATIONS[1];
const IMG_ALT = 'Rencontre et salutations respectueuses en haoussa nigérien devant un centre de santé';

/**
 * NIVEAU 1 — LES BASES DU HAOUSSA
 * Respect strict : aucune notion prématurée de maladies, traitements ou médicaments.
 */
export const LEVEL_1_LESSONS: LessonContent[] = [
  buildLesson({
    level: 1,
    order: 1,
    title: 'Alphabet et particularités des sons haoussa',
    minutes: 14,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Identifier l’alphabet latin utilisé en haoussa nigérien (boko)',
      'Reconnaître les consonnes glottales et injectives propres au haoussa (ɓ, ɗ, ƙ, ’y)',
      'Distinguer les voyelles courtes et longues',
    ],
    intro:
      'Le haoussa nigérien s’écrit aujourd’hui majoritairement en caractères latins (écriture boko). Bien que l’alphabet paraisse familier à un francophone, plusieurs consonnes glottales et certaines combinaisons changent radicalement le sens des mots.',
    explanations: [
      'Les lettres spécifiques ɓ (b injectif), ɗ (d injectif), ƙ (k glottalisé) et ’y (y glottalisé) ne doivent pas être confondues avec b, d, k et y simples. Au Niger, on rencontre aussi les digrammes sh (comme « ch »), ts (explosif) et c (comme « tch »).',
      'Le son r possède deux réalisations en haoussa : roulé/battu selon les mots, mais la majorité des écrits pédagogiques utilisent simplement « r ». Les voyelles a, e, i, o, u existent en version courte et longue (la longueur modifie parfois le sens).',
      'Les sons français « p », « v », « x » et « q » ne font pas partie du noyau traditionnel du haoussa ; ils sont remplacés par f/b ou adaptés dans les emprunts.',
    ],
    vocab: [
      { fr: 'Bonjour / Salut (neutre)', ha: 'Sannu', ph: 'sàn-nou', note: 'Utilisé très largement pour saluer.' },
      { fr: 'Lettre / Écriture', ha: 'Harafi', ph: 'ha-ra-fi', note: 'Base pour parler de l’alphabet.' },
      { fr: 'Son / Voix', ha: 'Murya', ph: 'mour-ya', note: 'Permet de qualifier l’élocution.' },
      { fr: 'Mot', ha: 'Kalma', ph: 'kal-ma', note: 'Unité de vocabulaire courante.' },
      { fr: 'Livre / Cahier', ha: 'Littafi', ph: 'lit-ta-fi', note: 'Outil d’étude quotidien.' },
      { fr: 'Répéter / Redire', ha: 'Maimaita', ph: 'maï-maï-ta', note: 'Utile lors de l’apprentissage oral.' },
    ],
    examples: [
      { fr: 'Répétez ce mot doucement.', ha: 'Maimaita wannan kalma a hankali.', ph: 'maï-maï-ta wan-nan kal-ma a han-ka-li', ctx: 'Exercice de lecture' },
      { fr: 'Voici une nouvelle lettre.', ha: 'Ga sabon harafi.', ph: 'ga sa-bon ha-ra-fi', ctx: 'Découverte de l’alphabet' },
      { fr: 'Écoutez bien le son.', ha: 'Ku saurari murya da kyau.', ph: 'kou saou-ra-ri mour-ya da kyaou', ctx: 'Entraînement auditif' },
    ],
    dialogueTitle: 'Première séance de lecture au Niger',
    dialogueSetting: 'Salle de formation à Niamey — apprentissage des sons de base.',
    turns: [
      { role: 'Soignant', label: 'Formateur', fr: 'Bonjour, êtes-vous prêt pour l’alphabet ?', ha: 'Sannu, ka shirya don haruffa?', ph: 'sàn-nou, ka chi-rya don ha-rouf-fa' },
      { role: 'Patient', label: 'Apprenant', fr: 'Oui, je suis prêt.', ha: 'Eh, na shirya.', ph: 'éh, na chi-rya' },
      { role: 'Soignant', label: 'Formateur', fr: 'Répétez ce mot lentement.', ha: 'Maimaita wannan kalma a hankali.', ph: 'maï-maï-ta wan-nan kal-ma a han-ka-li' },
      { role: 'Patient', label: 'Apprenant', fr: 'D’accord, merci beaucoup.', ha: 'To, na gode sosai.', ph: 'to, na go-dé so-saï' },
    ],
    usageContext:
      'Au Niger, le haoussa boko est utilisé dans l’enseignement, les campagnes d’information et la prise de notes. Maîtriser les lettres spéciales ɓ, ɗ, ƙ évite les confusions lors de la lecture à haute voix.',
    extraExercises: [
      {
        id: 'n1-l1-e4',
        type: 'reconnaissance',
        prompt: 'Quelle lettre ci-dessous est spécifique au haoussa (consonne glottale/injective) ?',
        instruction: 'Repérez le graphème propre à l’alphabet haoussa.',
        options: ['ƙ', 'x', 'q', 'v'],
        correctAnswer: 0,
        explanation: 'La lettre « ƙ » est une consonne glottalisée propre au haoussa, distincte du « k » simple.',
      },
      {
        id: 'n1-l1-e5',
        type: 'ecoute_audio',
        prompt: 'Écoutez la prononciation de « Sannu » puis identifiez le nombre de syllabes perçues.',
        instruction: 'Utilisez le lecteur double voix lorsqu’il est disponible ou référez-vous à la phonétique « sàn-nou ».',
        audio: EMPTY_AUDIO,
        options: ['2 syllabes', '1 syllabe', '4 syllabes', '3 syllabes'],
        correctAnswer: 0,
        explanation: '« Sannu » se prononce en deux syllabes : sàn-nou, avec un léger appui sur la consonne double n.',
      },
    ],
    summary: [
      'Le haoussa nigérien s’écrit en alphabet boko avec des lettres spécifiques : ɓ, ɗ, ƙ et ’y.',
      'Le digramme « c » se lit comme « tch » et « sh » comme « ch ».',
      'Ne pas confondre voyelles courtes et longues dès les premières lectures.',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Quel son français correspond le mieux au digramme haoussa « c » ?',
        options: ['tch', 's', 'k', 'z'],
        correctIndex: 0,
        explanation: 'En haoussa boko, « c » se prononce comme « tch ».',
      },
      {
        domain: 'traduction',
        prompt: 'Comment dit-on « mot » en haoussa nigérien ?',
        options: ['Kalma', 'Murya', 'Harafi', 'Littafi'],
        correctIndex: 0,
        explanation: '« Kalma » signifie « mot ».',
      },
      {
        domain: 'dialogue',
        prompt: 'Quelle réponse simple convient pour dire « D’accord, merci beaucoup » ?',
        options: ['To, na gode sosai.', 'A’a, ban sani ba.', 'Sai gobe.', 'Ina zuwa.'],
        correctIndex: 0,
        explanation: '« To » marque l’accord et « na gode sosai » signifie « merci beaucoup ».',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Pourquoi faut-il distinguer ɓ, ɗ et ƙ des lettres simples b, d, k ?',
        options: [
          'Parce qu’elles peuvent changer le sens du mot',
          'Uniquement pour la décoration du texte',
          'Parce qu’elles ne se prononcent jamais',
          'Elles sont réservées aux noms de villes',
        ],
        correctIndex: 0,
        explanation: 'Ces consonnes glottales/injectives sont des phonèmes distinctifs en haoussa.',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 2,
    title: 'Prononciation et tons',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Comprendre le rôle des tons (haut, bas, descendant) en haoussa',
      'Repérer l’impact de la longueur vocalique sur la compréhension',
      'S’exercer à parler lentement et distinctement',
    ],
    intro:
      'Le haoussa est une langue tonale : la hauteur de la voix sur chaque syllabe contribue à identifier le sens exact d’un mot. Même si les textes courants ne notent pas les tons, l’oreille doit apprendre à les entendre dès le début.',
    explanations: [
      'On distingue principalement trois motifs tonaux : le ton haut, le ton bas et le ton descendant (haut puis bas sur une syllabe lourde).',
      'Une erreur fréquente des francophones consiste à placer un accent uniforme en fin de phrase. En haoussa, respectez la mélodie propre de chaque mot plutôt que l’intonation française.',
      'Parler légèrement plus lentement et articuler les voyelles longues améliore immédiatement la compréhension par votre interlocuteur au Niger.',
    ],
    vocab: [
      { fr: 'Lentement / Doucement', ha: 'A hankali', ph: 'a han-ka-li' },
      { fr: 'Bien / Correctement', ha: 'Da kyau', ph: 'da kyaou' },
      { fr: 'Écouter', ha: 'Saurara', ph: 'saou-ra-ra' },
      { fr: 'Parler', ha: 'Magana', ph: 'ma-ga-na' },
      { fr: 'Voix haute', ha: 'Babbar murya', ph: 'bab-bar mour-ya' },
      { fr: 'Comprendre', ha: 'Gane', ph: 'ga-né' },
    ],
    examples: [
      { fr: 'Parlez lentement, s’il vous plaît.', ha: 'Yi magana a hankali, don Allah.', ph: 'yi ma-ga-na a han-ka-li, don al-la', ctx: 'Demande polie' },
      { fr: 'J’ai bien compris.', ha: 'Na gane da kyau.', ph: 'na ga-né da kyaou', ctx: 'Validation de compréhension' },
      { fr: 'Écoutez attentivement.', ha: 'Ku saurara da kyau.', ph: 'kou saou-ra-ra da kyaou', ctx: 'Consigne orale' },
    ],
    dialogueTitle: 'Ajuster le débit de parole',
    dialogueSetting: 'Échange courtois avec un interlocuteur au Niger.',
    turns: [
      { role: 'Soignant', label: 'Interlocuteur A', fr: 'Pouvez-vous parler doucement ?', ha: 'Za ka iya magana a hankali?', ph: 'za ka i-ya ma-ga-na a han-ka-li' },
      { role: 'Patient', label: 'Interlocuteur B', fr: 'Oui, bien sûr. Vous comprenez ?', ha: 'Eh, lallai. Ka gane?', ph: 'éh, lal-laï. ka ga-né' },
      { role: 'Soignant', label: 'Interlocuteur A', fr: 'Oui, maintenant je comprends bien.', ha: 'Eh, yanzu na gane da kyau.', ph: 'éh, yan-zou na ga-né da kyaou' },
      { role: 'Patient', label: 'Interlocuteur B', fr: 'Très bien, continuons.', ha: 'Madalla, mu ci gaba.', ph: 'ma-dal-la, mou tchi ga-ba' },
    ],
    usageContext:
      'Au Niger, dire « don Allah » (s’il vous plaît / pour Dieu) adoucit naturellement toute demande de répétition ou de ralentissement.',
    extraExercises: [
      {
        id: 'n1-l2-e4',
        type: 'completion',
        prompt: 'Complétez la phrase pour demander de parler doucement : « Yi magana ___, don Allah. »',
        instruction: 'Saisissez l’expression haoussa signifiant « lentement / doucement ».',
        acceptedAnswers: ['a hankali', 'A hankali'],
        explanation: '« A hankali » signifie « lentement, doucement, avec soin ».',
      },
    ],
    summary: [
      'Le haoussa combine tons (haut, bas, descendant) et longueur vocalique.',
      'Évitez d’appliquer l’accentuation française en fin de phrase.',
      'Demandez sans hésiter : « Yi magana a hankali, don Allah. »',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Que signifie « A hankali » ?',
        options: ['Lentement / doucement', 'Demain matin', 'À haute voix', 'Hier soir'],
        correctIndex: 0,
        explanation: '« A hankali » veut dire « lentement / doucement ».',
      },
      {
        domain: 'traduction',
        prompt: 'Comment dire « J’ai bien compris » ?',
        options: ['Na gane da kyau.', 'Ban ji ba.', 'Ina kwana?', 'Sai an jima.'],
        correctIndex: 0,
        explanation: '« Na gane da kyau » signifie littéralement « j’ai compris avec bien ».',
      },
      {
        domain: 'comprehension_orale',
        prompt: 'Quel élément influence le sens des mots en plus des lettres ?',
        options: ['Le ton et la longueur des voyelles', 'La taille de la police', 'Le genre du lecteur', 'La ponctuation uniquement'],
        correctIndex: 0,
        explanation: 'Les tons et la durée vocalique sont déterminants en haoussa.',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Quelle formule rend une demande de répétition particulièrement polie ?',
        options: ['Ajouter « don Allah »', 'Crier plus fort', 'Couper la phrase', 'Ignorer la réponse'],
        correctIndex: 0,
        explanation: '« Don Allah » est la marque de politesse courante au Niger.',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 3,
    title: 'Salutations et formules de politesse',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Saluer selon le moment de la journée au Niger',
      'Employer les formules de respect, de remerciement et d’au revoir',
      'Adapter le tutoiement et le vouvoiement selon l’âge',
    ],
    intro:
      'En culture haoussa nigérienne, la salutation n’est pas une formalité rapide : elle ouvre la relation humaine et témoigne du respect envers la personne, sa famille et son âge.',
    explanations: [
      'Le matin, on salue par « Ina kwana? » (littéralement « comment avez-vous passé la nuit ? »). La réponse classique est « Lafiya lau » (très bien / en paix).',
      'Pour une personne plus âgée ou un groupe, on utilise la forme de respect « ku » ou « barka », sans se précipiter sur l’objet de la discussion.',
      'Le remerciement « Na gode » (merci) et la formule d’adieu « Sai an jima » (à tout à l’heure) ou « Sai gobe » (à demain) structurent la fin de tout échange.',
    ],
    vocab: [
      { fr: 'Bonjour (matin)', ha: 'Ina kwana?', ph: 'i-na kwa-na', note: 'Litt. : comment a été la nuit ?' },
      { fr: 'Très bien / En paix', ha: 'Lafiya lau', ph: 'la-fi-ya laou' },
      { fr: 'Comment allez-vous ?', ha: 'Ya ya kake? / Ya ya kuke?', ph: 'ya-ya ka-ké / kou-ké', note: '« kake » (homme), « kike » (femme), « kuke » (pluriel/respect).' },
      { fr: 'Merci beaucoup', ha: 'Na gode sosai', ph: 'na go-dé so-saï' },
      { fr: 'S’il vous plaît', ha: 'Don Allah', ph: 'don al-la' },
      { fr: 'À demain', ha: 'Sai gobe', ph: 'saï go-bé' },
      { fr: 'Excusez-moi / Pardon', ha: 'Yi hakuri', ph: 'yi ha-kou-ri' },
    ],
    examples: [
      { fr: 'Bonjour (matin), comment allez-vous ?', ha: 'Ina kwana? Lafiya lau?', ph: 'i-na kwa-na ? la-fi-ya laou', ctx: 'Accueil matinal' },
      { fr: 'Merci beaucoup pour votre patience.', ha: 'Na gode sosai da hakuri.', ph: 'na go-dé so-saï da ha-kou-ri', ctx: 'Remerciement chaleureux' },
      { fr: 'Au revoir, à tout à l’heure.', ha: 'Sai an jima.', ph: 'saï an dji-ma', ctx: 'Prise de congé dans la journée' },
    ],
    dialogueTitle: 'Salutation matinale respectueuse',
    dialogueSetting: 'Entrée du centre de santé — matinée ensoleillée.',
    turns: [
      { role: 'Soignant', label: 'Jeune adulte', fr: 'Bonjour, comment avez-vous passé la nuit ?', ha: 'Ina kwana, Baba?', ph: 'i-na kwa-na, ba-ba' },
      { role: 'Patient', label: 'Aîné', fr: 'En paix, merci. Et vous ?', ha: 'Lafiya lau, na gode. Kai fa?', ph: 'la-fi-ya laou, na go-dé. kaï fa' },
      { role: 'Soignant', label: 'Jeune adulte', fr: 'Très bien aussi, Dieu merci.', ha: 'Lafiya lau, alhamdulillah.', ph: 'la-fi-ya laou, al-ham-dou-lil-lah' },
      { role: 'Patient', label: 'Aîné', fr: 'À tout à l’heure !', ha: 'Sai an jima!', ph: 'saï an dji-ma' },
    ],
    usageContext:
      'S’adresser à un aîné avec les termes de respect « Baba » (monsieur âgé) ou « Mama / Hajiya » (femme âgée) est très apprécié au Niger.',
    extraExercises: [
      {
        id: 'n1-l3-e4',
        type: 'traduction',
        prompt: 'Traduisez en haoussa nigérien : « Merci beaucoup ».',
        instruction: 'Écrivez la formule la plus courante.',
        acceptedAnswers: ['na gode sosai', 'Na gode sosai', 'na gode', 'Na gode'],
        explanation: '« Na gode » signifie merci ; « Na gode sosai » exprime un remerciement appuyé.',
      },
    ],
    summary: [
      '« Ina kwana? » s’emploie le matin et appelle « Lafiya lau ».',
      'Adaptez le pronom : kake (homme), kike (femme), kuke (groupe/respect).',
      '« Yi hakuri » permet de s’excuser ou de demander de la patience.',
    ],
    quiz: [
      {
        domain: 'dialogue',
        prompt: 'Comment répondre naturellement à « Ina kwana? » ?',
        options: ['Lafiya lau', 'Sai gobe', 'Eh, a’a', 'Ba komai ba ne'],
        correctIndex: 0,
        explanation: '« Lafiya lau » signifie « très bien / en paix ».',
      },
      {
        domain: 'vocabulaire',
        prompt: 'Que signifie « Yi hakuri » ?',
        options: ['Excusez-moi / ayez patience', 'À demain', 'Bonjour l’après-midi', 'Je m’appelle'],
        correctIndex: 0,
        explanation: '« Yi hakuri » sert à s’excuser avec tact.',
      },
      {
        domain: 'traduction',
        prompt: 'Quelle formule signifie « À demain » ?',
        options: ['Sai gobe', 'Sai an jima', 'Ina wuni', 'Sannu da aiki'],
        correctIndex: 0,
        explanation: '« Gobe » signifie « demain » ; « Sai gobe » = « à demain ».',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Quel pronom choisir pour s’adresser respectueusement à plusieurs personnes ?',
        options: ['kuke', 'kake', 'kike', 'nawa'],
        correctIndex: 0,
        explanation: '« kuke » est la forme plurielle / de déférence.',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 4,
    title: 'Se présenter et identifier son interlocuteur',
    minutes: 15,
    image: SHARED_ILLUSTRATIONS.hero,
    imageAlt: 'Présentation polie entre deux interlocuteurs en haoussa',
    objectives: [
      'Dire son nom, son prénom et son lieu de résidence',
      'Demander poliment le nom de son interlocuteur',
      'Utiliser les pronoms personnels sujets de base (ina, kana, kina, yana, tana)',
    ],
    intro:
      'Savoir se présenter et demander le nom de la personne en face crée immédiatement un climat de confiance et de respect mutuel.',
    explanations: [
      'La structure « Sunana ... » signifie « Mon nom est ... ». Pour demander son nom à un homme : « Yaya sunanka? », à une femme : « Yaya sunanki? ».',
      'Le verbe « habiter / venir de » s’exprime simplement avec « Ina zama a ... » (j’habite à ...) ou « Daga ina kake? » (d’où venez-vous ?).',
      'Notez bien la distinction systématique masculin / féminin à la deuxième personne du singulier : -ka (masculin) et -ki (féminin).',
    ],
    vocab: [
      { fr: 'Mon nom est…', ha: 'Sunana…', ph: 'sou-na-na' },
      { fr: 'Comment vous appelez-vous ? (H)', ha: 'Yaya sunanka?', ph: 'ya-ya sou-nan-ka' },
      { fr: 'Comment vous appelez-vous ? (F)', ha: 'Yaya sunanki?', ph: 'ya-ya sou-nan-ki' },
      { fr: 'J’habite à…', ha: 'Ina zama a…', ph: 'i-na za-ma a' },
      { fr: 'D’où venez-vous ? (H/F)', ha: 'Daga ina kake? / kike?', ph: 'da-ga i-na ka-ké / ki-ké' },
      { fr: 'Enchanté(e) de faire votre connaissance', ha: 'Na ji daɗin saninka / saninki', ph: 'na dji da-din sa-nin-ka / ki' },
    ],
    examples: [
      { fr: 'Je m’appelle Moussa, j’habite à Maradi.', ha: 'Sunana Moussa, ina zama a Maradi.', ph: 'sou-na-na mous-sa, i-na za-ma a ma-ra-di', ctx: 'Présentation simple' },
      { fr: 'D’où venez-vous, madame ?', ha: 'Daga ina kike, Hajiya?', ph: 'da-ga i-na ki-ké, ha-dji-ya', ctx: 'Identification polie' },
      { fr: 'Enchanté de vous connaître.', ha: 'Na ji daɗin saninka.', ph: 'na dji da-din sa-nin-ka', ctx: 'Formule de courtoisie' },
    ],
    dialogueTitle: 'Faire connaissance poliment',
    dialogueSetting: 'Accueil courtois entre deux adultes à Zinder.',
    turns: [
      { role: 'Soignant', label: 'Amina', fr: 'Bonjour, je m’appelle Amina.', ha: 'Sannu, sunana Amina.', ph: 'sàn-nou, sou-na-na a-mi-na' },
      { role: 'Patient', label: 'Ibrahim', fr: 'Enchanté. Mon nom est Ibrahim.', ha: 'Na ji daɗi. Sunana Ibrahim.', ph: 'na dji da-di. sou-na-na i-bra-him' },
      { role: 'Soignant', label: 'Amina', fr: 'D’où venez-vous ?', ha: 'Daga ina kake?', ph: 'da-ga i-na ka-ké' },
      { role: 'Patient', label: 'Ibrahim', fr: 'J’habite à Zinder.', ha: 'Ina zama a Zinder.', ph: 'i-na za-ma a zin-der' },
    ],
    usageContext:
      'Vérifier la bonne terminaison (-ka pour un homme, -ki pour une femme) montre que vous maîtrisez les bases du respect linguistique haoussa.',
    extraExercises: [
      {
        id: 'n1-l4-e4',
        type: 'vocabulaire_approprie',
        prompt: 'Quelle question adresse-t-on à une FEMME pour connaître son prénom ?',
        instruction: 'Sélectionnez la terminaison féminine correcte.',
        options: ['Yaya sunanki?', 'Yaya sunanka?', 'Sunana ne?', 'Ina zama?'],
        correctAnswer: 0,
        explanation: 'Le suffixe « -ki » s’applique au féminin singulier ; « -ka » au masculin singulier.',
      },
    ],
    summary: [
      'Utilisez « Sunana… » pour donner votre nom.',
      'Distinguez toujours -ka (masculin) et -ki (féminin).',
      '« Ina zama a… » indique votre ville ou quartier de résidence.',
    ],
    quiz: [
      {
        domain: 'traduction',
        prompt: 'Comment traduire « Mon nom est… » ?',
        options: ['Sunana…', 'Sunanka…', 'Daga ina…', 'Lafiya lau…'],
        correctIndex: 0,
        explanation: '« Sunana » combine « suna » (nom) + « -na » (mon).',
      },
      {
        domain: 'vocabulaire',
        prompt: 'Quelle expression demande « D’où venez-vous ? » à un homme ?',
        options: ['Daga ina kake?', 'Yaya sunanki?', 'Ina kwana?', 'Sai gobe?'],
        correctIndex: 0,
        explanation: '« Daga ina » = d’où, « kake » = tu (masculin).',
      },
      {
        domain: 'dialogue',
        prompt: 'Que répond-on à « Yaya sunanki? » ?',
        options: ['Sunana Mariama.', 'Eh, na gode.', 'Ina zama a Maradi.', 'Lafiya lau.'],
        correctIndex: 0,
        explanation: 'On répond en donnant son propre nom avec « Sunana… ».',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Quel suffixe grammatical correspond au féminin singulier ?',
        options: ['-ki', '-ka', '-ku', '-su'],
        correctIndex: 0,
        explanation: '« -ki » désigne la 2e personne du féminin singulier.',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 5,
    title: 'Poser des questions simples',
    minutes: 14,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Connaître les principaux mots interrogatifs (qui, quoi, où, quand, pourquoi)',
      'Formuler des questions fermées appelant oui (eh) ou non (a’a)',
      'Vérifier calmement la compréhension d’une phrase',
    ],
    intro:
      'Savoir poser une question claire est essentiel dans toute conversation. En haoussa, les mots interrogatifs se placent souvent en début ou en fin de phrase selon l’effet recherché.',
    explanations: [
      'Les principaux mots interrogatifs sont : « Wa? » (Qui ?), « Me? » (Quoi ?), « Ina? » (Où ?), « Yaushe? » (Quand ?), « Me ya sa? » (Pourquoi ?) et « Nawa? » (Combien ?).',
      'Pour une question oui/non, on garde la structure affirmative avec une intonation montante ou en ajoutant « ko? » (n’est-ce pas ?) en fin de phrase.',
      'Pour répondre : « Eh » (oui), « A’a » (non), « Ban sani ba » (je ne sais pas).',
    ],
    vocab: [
      { fr: 'Qui ?', ha: 'Wa?', ph: 'wa' },
      { fr: 'Quoi ? / Qu’est-ce que ?', ha: 'Me?', ph: 'mé' },
      { fr: 'Où ?', ha: 'Ina?', ph: 'i-na' },
      { fr: 'Quand ?', ha: 'Yaushe?', ph: 'yaou-ché' },
      { fr: 'Pourquoi ?', ha: 'Me ya sa?', ph: 'mé ya sa' },
      { fr: 'Oui / Non', ha: 'Eh / A’a', ph: 'éh / a-a' },
      { fr: 'Je ne sais pas', ha: 'Ban sani ba', ph: 'ban sa-ni ba' },
    ],
    examples: [
      { fr: 'Où allez-vous ?', ha: 'Ina za ka?', ph: 'i-na za ka', ctx: 'Question de lieu' },
      { fr: 'Quand viendrez-vous ?', ha: 'Yaushe za ka zo?', ph: 'yaou-ché za ka zo', ctx: 'Question de temps' },
      { fr: 'Qu’est-ce que c’est ?', ha: 'Mene ne wannan?', ph: 'mé-né né wan-nan', ctx: 'Identification d’un objet' },
    ],
    dialogueTitle: 'Trouver son chemin',
    dialogueSetting: 'Cour du centre administratif — demande d’orientation.',
    turns: [
      { role: 'Soignant', label: 'Visiteur', fr: 'Excusez-moi, où est la salle ?', ha: 'Yi hakuri, ina dakin?', ph: 'yi ha-kou-ri, i-na da-kin' },
      { role: 'Patient', label: 'Hôte', fr: 'C’est juste là-bas.', ha: 'Yana can kusa.', ph: 'ya-na tchan kou-sa' },
      { role: 'Soignant', label: 'Visiteur', fr: 'Quand commence la réunion ?', ha: 'Yaushe taron zai fara?', ph: 'yaou-ché ta-ron zaï fa-ra' },
      { role: 'Patient', label: 'Hôte', fr: 'Maintenant. Vous voulez y aller ?', ha: 'Yanzu. Za ka je?', ph: 'yan-zou. za ka djé' },
    ],
    usageContext:
      'Dans les questions simples, associer le mot interrogatif à un geste discret ou à un ton posé facilite la réponse immédiate.',
    extraExercises: [
      {
        id: 'n1-l5-e4',
        type: 'completion',
        prompt: 'Complétez pour demander « Où ? » : « ___ dakin? » (Où est la salle ?)',
        instruction: 'Saisissez le mot interrogatif de lieu.',
        acceptedAnswers: ['ina', 'Ina'],
        explanation: '« Ina » signifie « où ? ».',
      },
    ],
    summary: [
      'Retenez : Wa (qui), Me (quoi), Ina (où), Yaushe (quand), Me ya sa (pourquoi).',
      '« Eh » = oui, « A’a » = non, « Ban sani ba » = je ne sais pas.',
      'En fin de phrase, « ko? » transforme facilement une affirmation en question.',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Quel mot signifie « Quand ? » ?',
        options: ['Yaushe?', 'Ina?', 'Wa?', 'Me?'],
        correctIndex: 0,
        explanation: '« Yaushe? » interroge sur le moment.',
      },
      {
        domain: 'traduction',
        prompt: 'Que signifie « Ban sani ba » ?',
        options: ['Je ne sais pas', 'Je suis prêt', 'Oui, merci', 'À bientôt'],
        correctIndex: 0,
        explanation: '« Ban … ba » exprime la négation au passé/état ; « sani » = savoir.',
      },
      {
        domain: 'dialogue',
        prompt: 'Quelle question permet de demander « Où allez-vous ? » ?',
        options: ['Ina za ka?', 'Yaya sunanka?', 'Nawa ne?', 'Lafiya lau?'],
        correctIndex: 0,
        explanation: '« Ina » = où ; « za ka » = vas-tu (futur).',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Quel mot signifie « Pourquoi ? » ?',
        options: ['Me ya sa?', 'Sai gobe?', 'Eh ko?', 'Yanzu?'],
        correctIndex: 0,
        explanation: '« Me ya sa? » veut dire littéralement « qu’est-ce qui a causé cela ? ».',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 6,
    title: 'Nombres et quantités',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Compter de 1 à 10 puis comprendre les dizaines de base',
      'Demander « Combien ? » avec « Nawa? »',
      'Exprimer une petite ou une grande quantité',
    ],
    intro:
      'Maîtriser les nombres et les quantités est indispensable dans la vie quotidienne au Niger (achats, durées, comptage d’objets, rendez-vous).',
    explanations: [
      'Les chiffres de 1 à 10 forment la base absolue : daya (1), biyu (2), uku (3), hudu (4), biyar (5), shida (6), bakwai (7), takwas (8), tara (9), goma (10).',
      'Pour les quantités non chiffrées : « kaɗan » (un peu), « da yawa » (beaucoup), « duka » (tout / tous).',
      'Pour demander une quantité ou un prix, utilisez « Nawa? » (combien ?).',
    ],
    vocab: [
      { fr: 'Un / Deux / Trois', ha: 'Daya / Biyu / Uku', ph: 'da-ya / bi-you / ou-kou' },
      { fr: 'Quatre / Cinq / Six', ha: 'Hudu / Biyar / Shida', ph: 'hou-dou / bi-yar / chi-da' },
      { fr: 'Sept / Huit / Neuf / Dix', ha: 'Bakwai / Takwas / Tara / Goma', ph: 'bak-waï / tak-was / ta-ra / go-ma' },
      { fr: 'Vingt', ha: 'Ashirin', ph: 'a-chi-rin' },
      { fr: 'Combien ?', ha: 'Nawa?', ph: 'na-wa' },
      { fr: 'Un peu / Beaucoup', ha: 'Kaɗan / Da yawa', ph: 'ka-dan / da ya-wa' },
    ],
    examples: [
      { fr: 'Combien de personnes y a-t-il ?', ha: 'Mutane nawa ne?', ph: 'mou-ta-né na-wa né', ctx: 'Comptage courant' },
      { fr: 'Donnez-moi trois cahiers.', ha: 'Ba ni littattafai uku.', ph: 'ba ni lit-tat-ta-faï ou-kou', ctx: 'Quantité précise' },
      { fr: 'Il y a beaucoup d’eau.', ha: 'Akwai ruwa da yawa.', ph: 'ak-waï rou-wa da ya-wa', ctx: 'Vie quotidienne' },
    ],
    dialogueTitle: 'Compter au marché ou à l’accueil',
    dialogueSetting: 'Échange simple pour préciser un nombre d’objets.',
    turns: [
      { role: 'Soignant', label: 'Acheteur', fr: 'Combien de bouteilles d’eau voulez-vous ?', ha: 'Goran ruwa nawa kake so?', ph: 'go-ran rou-wa na-wa ka-ké so' },
      { role: 'Patient', label: 'Interlocuteur', fr: 'Deux seulement, s’il vous plaît.', ha: 'Biyu kawai, don Allah.', ph: 'bi-you ka-waï, don al-la' },
      { role: 'Soignant', label: 'Acheteur', fr: 'Voici deux bouteilles.', ha: 'Ga gora biyu.', ph: 'ga go-ra bi-you' },
      { role: 'Patient', label: 'Interlocuteur', fr: 'Merci beaucoup !', ha: 'Na gode sosai!', ph: 'na go-dé so-saï' },
    ],
    usageContext:
      'En haoussa, le chiffre suit généralement le nom qu’il compte (ex. : « littafi daya » = un livre, « ruwa biyu » = deux eaux/bouteilles).',
    extraExercises: [
      {
        id: 'n1-l6-e4',
        type: 'reconnaissance',
        prompt: 'Quel chiffre correspond à « bakwai » ?',
        instruction: 'Identifiez la bonne valeur numérique.',
        options: ['7', '6', '8', '9'],
        correctAnswer: 0,
        explanation: 'Shida = 6, Bakwai = 7, Takwas = 8, Tara = 9.',
      },
    ],
    summary: [
      'Apprenez par cœur les nombres 1 à 10 : daya, biyu, uku, hudu, biyar, shida, bakwai, takwas, tara, goma.',
      'Le nombre se place après le nom.',
      '« Kaɗan » = un peu, « da yawa » = beaucoup, « nawa? » = combien ?',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Comment dit-on « cinq » en haoussa nigérien ?',
        options: ['Biyar', 'Uku', 'Hudu', 'Shida'],
        correctIndex: 0,
        explanation: '« Biyar » signifie 5.',
      },
      {
        domain: 'traduction',
        prompt: 'Que signifie « da yawa » ?',
        options: ['Beaucoup', 'Un peu', 'Aucun', 'Moitié'],
        correctIndex: 0,
        explanation: '« Da yawa » exprime une grande quantité.',
      },
      {
        domain: 'dialogue',
        prompt: 'Quelle réponse correspond à « Deux seulement » ?',
        options: ['Biyu kawai.', 'Uku da yawa.', 'Tara ne.', 'Kaɗan.'],
        correctIndex: 0,
        explanation: '« Kawai » signifie « seulement ».',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Où se place le chiffre par rapport au nom en haoussa ?',
        options: ['Après le nom', 'Avant le nom', 'Toujours en fin de paragraphe', 'Avant le sujet uniquement'],
        correctIndex: 0,
        explanation: 'En haoussa, le numéral suit le nom compté.',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 7,
    title: 'Dates, jours et heures',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Situer un événement dans le temps (hier, aujourd’hui, demain)',
      'Reconnaître les jours de la semaine et les moments de la journée',
      'Lire et annoncer une heure simple',
    ],
    intro:
      'Se repérer dans le temps permet de fixer des rendez-vous, de suivre un emploi du temps et d’organiser sereinement ses échanges quotidiens.',
    explanations: [
      'Les trois repères indispensables sont : « jiya » (hier), « yau » (aujourd’hui) et « gobe » (demain).',
      'Les moments de la journée structurent aussi les salutations : « safe » (matin), « rana » (midi/journée), « yamma » (après-midi/soir) et « dare » (nuit).',
      'Pour demander l’heure : « Karfe nawa ne? » (quelle heure est-il ?). Pour répondre : « Karfe biyu ne » (il est deux heures).',
    ],
    vocab: [
      { fr: 'Aujourd’hui', ha: 'Yau', ph: 'yaou' },
      { fr: 'Hier', ha: 'Jiya', ph: 'dji-ya' },
      { fr: 'Demain', ha: 'Gobe', ph: 'go-bé' },
      { fr: 'Matin / Soir / Nuit', ha: 'Safe / Yamma / Dare', ph: 'sa-fé / yam-ma / da-ré' },
      { fr: 'Quelle heure est-il ?', ha: 'Karfe nawa ne?', ph: 'kar-fé na-wa né' },
      { fr: 'Semaine', ha: 'Mako', ph: 'ma-ko' },
      { fr: 'Maintenant', ha: 'Yanzu', ph: 'yan-zou' },
    ],
    examples: [
      { fr: 'Nous nous voyons demain matin.', ha: 'Za mu hadu gobe da safe.', ph: 'za mou ha-dou go-bé da sa-fé', ctx: 'Fixer un rendez-vous' },
      { fr: 'Il est huit heures.', ha: 'Karfe takwas ne.', ph: 'kar-fé tak-was né', ctx: 'Donner l’heure' },
      { fr: 'Je suis arrivé hier soir.', ha: 'Na iso jiya da yamma.', ph: 'na i-so dji-ya da yam-ma', ctx: 'Raconter un moment passé' },
    ],
    dialogueTitle: 'Convenir d’un horaire',
    dialogueSetting: 'Prise de rendez-vous simple pour le lendemain.',
    turns: [
      { role: 'Soignant', label: 'Aïssa', fr: 'Quand revenez-vous ?', ha: 'Yaushe za ka dawo?', ph: 'yaou-ché za ka da-wo' },
      { role: 'Patient', label: 'Sani', fr: 'Demain matin, s’il plaît à Dieu.', ha: 'Gobe da safe, in sha Allah.', ph: 'go-bé da sa-fé, in cha al-la' },
      { role: 'Soignant', label: 'Aïssa', fr: 'À quelle heure ?', ha: 'Karfe nawa?', ph: 'kar-fé na-wa' },
      { role: 'Patient', label: 'Sani', fr: 'À neuf heures.', ha: 'Karfe tara.', ph: 'kar-fé ta-ra' },
    ],
    usageContext:
      'Au Niger, « in sha Allah » (s’il plaît à Dieu) accompagne naturellement les projets ou rendez-vous futurs.',
    extraExercises: [
      {
        id: 'n1-l7-e4',
        type: 'traduction',
        prompt: 'Traduisez : « Quelle heure est-il ? »',
        instruction: 'Écrivez la question courante en haoussa.',
        acceptedAnswers: ['karfe nawa ne', 'Karfe nawa ne?', 'karfe nawa', 'Karfe nawa?'],
        explanation: '« Karfe » désigne l’heure (litt. la cloche/heure) et « nawa » signifie combien.',
      },
    ],
    summary: [
      'Jiya = hier · Yau = aujourd’hui · Gobe = demain.',
      'Safe (matin), yamma (après-midi/soir), dare (nuit).',
      '« Karfe nawa ne? » demande l’heure.',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Que signifie « Jiya » ?',
        options: ['Hier', 'Demain', 'Aujourd’hui', 'Maintenant'],
        correctIndex: 0,
        explanation: '« Jiya » désigne la journée d’hier.',
      },
      {
        domain: 'traduction',
        prompt: 'Comment dit-on « Aujourd’hui » ?',
        options: ['Yau', 'Gobe', 'Mako', 'Dare'],
        correctIndex: 0,
        explanation: '« Yau » signifie « aujourd’hui ».',
      },
      {
        domain: 'dialogue',
        prompt: 'Que signifie « Karfe tara » ?',
        options: ['Neuf heures', 'Sept heures', 'Trois heures', 'Dix heures'],
        correctIndex: 0,
        explanation: '« Tara » = 9, donc « Karfe tara » = neuf heures.',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Quelle expression accompagne fréquemment un projet ou un rendez-vous futur au Niger ?',
        options: ['In sha Allah', 'Jiya da safe', 'Ban sani ba', 'A’a'],
        correctIndex: 0,
        explanation: '« In sha Allah » signifie « s’il plaît à Dieu ».',
      },
    ],
  }),

  buildLesson({
    level: 1,
    order: 8,
    title: 'Phrases simples utiles dans une conversation',
    minutes: 15,
    image: SHARED_ILLUSTRATIONS.hero,
    imageAlt: 'Conversation fluide et courtoise en haoussa nigérien',
    objectives: [
      'Utiliser les phrases de base pour demander de l’aide ou patienter',
      'Exprimer son accord, son désaccord et son incompréhension poliment',
      'Conduire un premier échange complet en haoussa du quotidien',
    ],
    intro:
      'Cette huitième leçon consolide toutes les bases du Niveau 1 afin que vous puissiez entretenir une première conversation simple, polie et respectueuse en haoussa nigérien.',
    explanations: [
      'Combinez vos acquis : salutation + présentation + question simple + formule de patience + remerciement.',
      'Si vous ne comprenez pas un mot, dites simplement « Ban gane ba » (je n’ai pas compris) puis « Sake faɗa a hankali » (redites lentement).',
      'N’oubliez pas : « Barka da zuwa » (bienvenue) met tout interlocuteur à l’aise dès le premier instant.',
    ],
    vocab: [
      { fr: 'Bienvenue', ha: 'Barka da zuwa', ph: 'bar-ka da zou-wa' },
      { fr: 'Asseyez-vous, s’il vous plaît', ha: 'Zauna, don Allah', ph: 'zaou-na, don al-la' },
      { fr: 'Attendez un instant', ha: 'Jira kaɗan', ph: 'dji-ra ka-dan' },
      { fr: 'Je n’ai pas compris', ha: 'Ban gane ba', ph: 'ban ga-né ba' },
      { fr: 'Pas de problème', ha: 'Ba komai', ph: 'ba ko-maï' },
      { fr: 'Très bien / Parfait', ha: 'Madalla', ph: 'ma-dal-la' },
    ],
    examples: [
      { fr: 'Bienvenue, asseyez-vous s’il vous plaît.', ha: 'Barka da zuwa, zauna don Allah.', ph: 'bar-ka da zou-wa, zaou-na don al-la', ctx: 'Accueil chaleureux' },
      { fr: 'Excusez-moi, je n’ai pas compris.', ha: 'Yi hakuri, ban gane ba.', ph: 'yi ha-kou-ri, ban ga-né ba', ctx: 'Demande de clarification' },
      { fr: 'Pas de problème, attendez un instant.', ha: 'Ba komai, jira kaɗan.', ph: 'ba ko-maï, dji-ra ka-dan', ctx: 'Gestion courtoise du temps' },
    ],
    dialogueTitle: 'Premier échange complet en haoussa',
    dialogueSetting: 'Accueil courtois — synthèse complète du Niveau 1.',
    turns: [
      { role: 'Soignant', label: 'Hôte', fr: 'Bonjour, bienvenue ! Asseyez-vous.', ha: 'Ina kwana, barka da zuwa! Zauna.', ph: 'i-na kwa-na, bar-ka da zou-wa ! zaou-na' },
      { role: 'Patient', label: 'Visiteur', fr: 'Merci beaucoup. Comment allez-vous ?', ha: 'Na gode sosai. Lafiya lau?', ph: 'na go-dé so-saï. la-fi-ya laou' },
      { role: 'Soignant', label: 'Hôte', fr: 'Très bien. Attendez un instant, s’il vous plaît.', ha: 'Lafiya lau. Jira kaɗan, don Allah.', ph: 'la-fi-ya laou. dji-ra ka-dan, don al-la' },
      { role: 'Patient', label: 'Visiteur', fr: 'Pas de problème, merci.', ha: 'Ba komai, na gode.', ph: 'ba ko-maï, na go-dé' },
    ],
    usageContext:
      'Vous maîtrisez désormais la structure des échanges de base du Niveau 1 : prêt à passer l’examen du Niveau 1 pour débloquer le vocabulaire médical du Niveau 2.',
    extraExercises: [
      {
        id: 'n1-l8-e4',
        type: 'comprehension_dialogue',
        prompt: 'Si un interlocuteur vous dit « Jira kaɗan, don Allah », que devez-vous faire ?',
        instruction: 'Choisissez la réaction adaptée au dialogue.',
        dialogueContext: [
          { speaker: 'Hôte', text: 'Barka da zuwa!' },
          { speaker: 'Hôte', text: 'Jira kaɗan, don Allah.' },
        ],
        options: ['Patienter un instant calmement', 'Partir immédiatement', 'Demander l’heure d’hier', 'Refuser de saluer'],
        correctAnswer: 0,
        explanation: '« Jira kaɗan » signifie « attendez un peu / un instant ».',
      },
    ],
    summary: [
      '« Barka da zuwa » et « Zauna, don Allah » créent un accueil chaleureux.',
      '« Ban gane ba » exprime clairement et poliment qu’on n’a pas compris.',
      '« Ba komai » signifie « pas de problème / de rien ».',
    ],
    quiz: [
      {
        domain: 'vocabulaire',
        prompt: 'Que signifie « Barka da zuwa » ?',
        options: ['Bienvenue', 'Au revoir', 'À demain', 'Je ne sais pas'],
        correctIndex: 0,
        explanation: 'C’est la formule classique de bienvenue.',
      },
      {
        domain: 'traduction',
        prompt: 'Comment dit-on « Je n’ai pas compris » ?',
        options: ['Ban gane ba', 'Na gane', 'Jira kaɗan', 'Ba komai'],
        correctIndex: 0,
        explanation: '« Ban … ba » nie le verbe « gane » (comprendre).',
      },
      {
        domain: 'dialogue',
        prompt: 'Quelle réponse convient après « Na gode sosai » ?',
        options: ['Ba komai', 'Ban sani ba', 'Yaushe?', 'Karfe biyu'],
        correctIndex: 0,
        explanation: '« Ba komai » signifie « de rien / pas de souci ».',
      },
      {
        domain: 'situation_pratique',
        prompt: 'Comment demander à quelqu’un de s’asseoir poliment ?',
        options: ['Zauna, don Allah', 'Tafi yanzu', 'Yi hakuri jiya', 'Daga ina kake'],
        correctIndex: 0,
        explanation: '« Zauna » (assieds-toi) + « don Allah » (s’il vous plaît).',
      },
    ],
  }),
];
