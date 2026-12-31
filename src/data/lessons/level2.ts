import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson } from './helpers';

const IMG = LEVEL_ILLUSTRATIONS[2];
const IMG_ALT = 'Médecin africaine expliquant le vocabulaire médical à un patient';

export const LEVEL_2_LESSONS: LessonContent[] = [
  buildLesson({
    level: 2,
    order: 1,
    title: 'Les principales parties du corps',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Nommer la tête, le cou, le tronc, les bras et les jambes en haoussa nigérien',
      'Employer les possessifs simples pour désigner une zone du corps',
      'Comprendre un patient montrant l’endroit qui le gêne',
    ],
    intro:
      'Pour localiser une plainte avec précision, le soignant doit connaître immédiatement les grandes régions externes du corps humain en haoussa.',
    explanations: [
      'En haoussa, le corps entier se dit « jiki ». Les membres supérieurs (« hannu ») englobent souvent la main et le bras, tandis que « ƙafa » désigne le pied et la jambe.',
      'Pour préciser « ma tête » ou « mon ventre », ajoutez le possessif « -na » ou « -ta » selon le genre du nom (ex. : « kai na » = ma tête, « ciki na » = mon ventre).',
    ],
    vocab: [
      { fr: 'Corps', ha: 'Jiki', ph: 'dji-ki' },
      { fr: 'Tête', ha: 'Kai', ph: 'kaï' },
      { fr: 'Cou', ha: 'Wuya', ph: 'wou-ya' },
      { fr: 'Bras / Main', ha: 'Hannu', ph: 'han-nou' },
      { fr: 'Jambe / Pied', ha: 'Ƙafa', ph: 'ka-fa', note: 'Consonne glottale ƙ.' },
      { fr: 'Dos', ha: 'Baya', ph: 'ba-ya' },
      { fr: 'Ventre', ha: 'Ciki', ph: 'tchi-ki' },
    ],
    examples: [
      { fr: 'Montrez-moi où sur votre corps.', ha: 'Nuna min a jikinka.', ph: 'nou-na min a dji-kin-ka', ctx: 'Localisation visuelle' },
      { fr: 'C’est ma tête et mon cou.', ha: 'Kai na ne da wuya na.', ph: 'kaï na né da wou-ya na', ctx: 'Réponse du patient' },
      { fr: 'Est-ce la main droite ou gauche ?', ha: 'Hannun dama ne ko hagu?', ph: 'han-noun da-ma né ko ha-gou', ctx: 'Latéralisation' },
    ],
    dialogueTitle: 'Localiser une gêne sur le corps',
    dialogueSetting: 'Consultation au centre de santé.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Montrez-moi sur votre corps où vous sentez quelque chose.', ha: 'Nuna min a jikinka inda yake damunka.', ph: 'nou-na min a dji-kin-ka in-da ya-ké da-moun-ka' },
      { role: 'Patient', label: 'Patient', fr: 'C’est ici, dans le dos.', ha: 'Nan ne, a baya na.', ph: 'nan né, a ba-ya na' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et au niveau des jambes ?', ha: 'Ƙafafunka fa?', ph: 'ka-fa-foun-ka fa' },
      { role: 'Patient', label: 'Patient', fr: 'Non, seulement le dos.', ha: 'A’a, baya kawai.', ph: 'a-a, ba-ya ka-waï' },
    ],
    usageContext:
      'Toujours demander « dama » (droite) ou « hagu » (gauche) en montrant du doigt ou avec un geste clair pour éviter toute erreur de côté.',
    summary: [
      'Jiki (corps), Kai (tête), Wuya (cou), Hannu (main/bras), Ƙafa (pied/jambe), Baya (dos), Ciki (ventre).',
      '« Dama » = droite · « Hagu » = gauche.',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Baya » ?', options: ['Le dos', 'La tête', 'Le cou', 'La main'], correctIndex: 0, explanation: '« Baya » désigne le dos.' },
      { domain: 'traduction', prompt: 'Comment dit-on « droit / droite » ?', options: ['Dama', 'Hagu', 'Kai', 'Ciki'], correctIndex: 0, explanation: '« Dama » = droite ; « hagu » = gauche.' },
      { domain: 'dialogue', prompt: 'Que demande « Nuna min a jikinka » ?', options: ['Montrez-moi sur votre corps', 'Revenez demain', 'Asseyez-vous ici', 'Parlez plus fort'], correctIndex: 0, explanation: '« Nuna min » signifie « montre-moi ».' },
      { domain: 'situation_pratique', prompt: 'Quel mot couvre à la fois la main et le bras ?', options: ['Hannu', 'Ƙafa', 'Wuya', 'Jiki'], correctIndex: 0, explanation: '« Hannu » désigne la main/le bras.' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 2,
    title: 'Les organes et leur localisation',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Identifier cœur, poumons, foie, reins, estomac et intestins',
      'Utiliser les repères « dedans », « à droite », « à gauche », « en haut », « en bas »',
      'Expliquer simplement la position d’un organe au patient',
    ],
    intro:
      'Savoir nommer les organes internes aide le soignant à comprendre les représentations du patient et à vulgariser clairement le diagnostic.',
    explanations: [
      'Dans le langage courant, les patients utilisent parfois « ciki » (ventre) de façon large pour désigner l’estomac, le foie ou les intestins.',
      'Associez toujours le nom de l’organe à un repère spatial : « sama » (en haut), « ƙasa » (en bas), « dama » (droite), « hagu » (gauche).',
    ],
    vocab: [
      { fr: 'Cœur', ha: 'Zuciya', ph: 'zou-tchi-ya' },
      { fr: 'Poitrine / Thorax', ha: 'Ƙirji', ph: 'kir-dji' },
      { fr: 'Poumon', ha: 'Huhu', ph: 'hou-hou' },
      { fr: 'Foie', ha: 'Hanta', ph: 'han-ta' },
      { fr: 'Rein', ha: 'Koda', ph: 'ko-da' },
      { fr: 'Intestin', ha: 'Hanji', ph: 'han-dji' },
      { fr: 'En haut / En bas', ha: 'Sama / Ƙasa', ph: 'sa-ma / ka-sa' },
    ],
    examples: [
      { fr: 'Le cœur est dans la poitrine, à gauche.', ha: 'Zuciya tana cikin ƙirji, gefen hagu.', ph: 'zou-tchi-ya ta-na tchi-kin kir-dji, gué-fén ha-gou', ctx: 'Explication anatomique simple' },
      { fr: 'Le rein est situé dans le bas du dos.', ha: 'Koda tana gefen baya a ƙasa.', ph: 'ko-da ta-na gué-fén ba-ya a ka-sa', ctx: 'Localisation rénale' },
    ],
    dialogueTitle: 'Situer un organe interne',
    dialogueSetting: 'Salle de consultation avec planche anatomique.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Voyez, le cœur est ici à gauche.', ha: 'Ka gani, zuciya tana nan gefen hagu.', ph: 'ka ga-ni, zou-tchi-ya ta-na nan gué-fén ha-gou' },
      { role: 'Patient', label: 'Patient', fr: 'Et le foie, où est-il ?', ha: 'Hanta fa, ina take?', ph: 'han-ta fa, i-na ta-ké' },
      { role: 'Soignant', label: 'Médecin', fr: 'Le foie est à droite, sous la poitrine.', ha: 'Hanta tana gefen dama, ƙasan ƙirji.', ph: 'han-ta ta-na gué-fén da-ma, ka-san kir-dji' },
      { role: 'Patient', label: 'Patient', fr: 'Merci, j’ai compris.', ha: 'Na gode, na gane.', ph: 'na go-dé, na ga-né' },
    ],
    usageContext:
      'Une planche anatomique simple combinée aux termes « zuciya », « huhu », « hanta » et « koda » améliore grandement la compréhension du patient.',
    summary: [
      'Zuciya (cœur), Ƙirji (poitrine), Huhu (poumon), Hanta (foie), Koda (rein), Hanji (intestin).',
      'Repères : gefen dama (côté droit), gefen hagu (côté gauche), sama (haut), ƙasa (bas).',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Comment dit-on « cœur » en haoussa nigérien ?', options: ['Zuciya', 'Hanta', 'Koda', 'Huhu'], correctIndex: 0, explanation: '« Zuciya » signifie le cœur.' },
      { domain: 'vocabulaire', prompt: 'Que signifie « Hanta » ?', options: ['Le foie', 'Le rein', 'La poitrine', 'Le poumon'], correctIndex: 0, explanation: '« Hanta » désigne le foie.' },
      { domain: 'traduction', prompt: 'Que signifie « gefen hagu » ?', options: ['Côté gauche', 'Côté droit', 'En haut', 'Au milieu'], correctIndex: 0, explanation: '« Gefen » = côté, « hagu » = gauche.' },
      { domain: 'situation_pratique', prompt: 'Quel organe désigne « Koda » ?', options: ['Le rein', 'L’intestin', 'Le cœur', 'Le cou'], correctIndex: 0, explanation: '« Koda » = rein.' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 3,
    title: 'Les symptômes courants',
    minutes: 17,
    image: SHARED_ILLUSTRATIONS.simulations,
    imageAlt: 'Patient décrivant sa fièvre au médecin',
    objectives: [
      'Reconnaître fièvre, toux, vomissements, diarrhée, vertiges et fatigue',
      'Comprendre les expressions courantes utilisées par les patients',
      'Vérifier la présence ou l’absence de chaque symptôme',
    ],
    intro:
      'Les symptômes courants constituent le cœur du motif de consultation en médecine générale au Niger. Les reconnaître rapidement sécurise le triage et le diagnostic.',
    explanations: [
      'La fièvre se dit souvent « zazzabi » ou « zafin jiki » (chaleur du corps). La toux est « tari ».',
      'Beaucoup de symptômes s’énoncent avec « ina jin… » (je ressens…) ou « ina yin… » (je fais…).',
    ],
    vocab: [
      { fr: 'Fièvre', ha: 'Zazzabi / Zafin jiki', ph: 'zaz-za-bi / za-fin dji-ki' },
      { fr: 'Toux', ha: 'Tari', ph: 'ta-ri' },
      { fr: 'Vomissements', ha: 'Amai', ph: 'a-maï' },
      { fr: 'Diarrhée', ha: 'Zawo', ph: 'za-wo' },
      { fr: 'Fatigue / Faiblesse', ha: 'Gajiya / Kasala', ph: 'ga-dji-ya / ka-sa-la' },
      { fr: 'Vertiges', ha: 'Jiri', ph: 'dji-ri' },
      { fr: 'Frissons', ha: 'Makarkata / Sanyi', ph: 'ma-kar-ka-ta / san-yi' },
    ],
    examples: [
      { fr: 'Avez-vous de la fièvre ?', ha: 'Kana da zazzabi?', ph: 'ka-na da zaz-za-bi', ctx: 'Recherche de fièvre' },
      { fr: 'Je tousse beaucoup depuis deux jours.', ha: 'Ina tari sosai tun kwana biyu.', ph: 'i-na ta-ri so-saï toun kwa-na bi-you', ctx: 'Description d’une toux' },
      { fr: 'Il a des vomissements et de la diarrhée.', ha: 'Yana amai da zawo.', ph: 'ya-na a-maï da za-wo', ctx: 'Tableau digestif' },
    ],
    dialogueTitle: 'Rechercher les symptômes associés',
    dialogueSetting: 'Consultation de médecine générale.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Qu’est-ce qui vous fait souffrir ?', ha: 'Me yake damunka?', ph: 'mé ya-ké da-moun-ka' },
      { role: 'Patient', label: 'Patient', fr: 'J’ai de la fièvre et de la fatigue.', ha: 'Ina jin zazzabi da gajiya.', ph: 'i-na djin zaz-za-bi da ga-dji-ya' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous de la toux ou des vomissements ?', ha: 'Kana da tari ko amai?', ph: 'ka-na da ta-ri ko a-maï' },
      { role: 'Patient', label: 'Patient', fr: 'Un peu de toux, pas de vomissements.', ha: 'Tari kaɗan, babu amai.', ph: 'ta-ri ka-dan, ba-bou a-maï' },
    ],
    usageContext:
      'Associer « ko » (ou) permet de passer en revue les symptômes associés sans oublier les signes digestifs ou généraux.',
    summary: [
      'Zazzabi (fièvre), Tari (toux), Amai (vomissements), Zawo (diarrhée), Gajiya (fatigue), Jiri (vertiges).',
      '« Babu » exprime l’absence (« babu amai » = pas de vomissements).',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Comment dit-on « toux » en haoussa ?', options: ['Tari', 'Amai', 'Zawo', 'Jiri'], correctIndex: 0, explanation: '« Tari » signifie la toux.' },
      { domain: 'vocabulaire', prompt: 'Que signifie « Amai » ?', options: ['Vomissements', 'Fièvre', 'Vertiges', 'Frissons'], correctIndex: 0, explanation: '« Amai » = vomissements.' },
      { domain: 'traduction', prompt: 'Que signifie « babu zawo » ?', options: ['Pas de diarrhée', 'Beaucoup de fièvre', 'J’ai des vertiges', 'Un peu de toux'], correctIndex: 0, explanation: '« Babu » marque l’absence.' },
      { domain: 'situation_pratique', prompt: 'Quelle expression traduit « vertiges » ?', options: ['Jiri', 'Zazzabi', 'Tari', 'Gajiya'], correctIndex: 0, explanation: '« Jiri » désigne les vertiges.' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 4,
    title: 'La douleur et sa localisation',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Nommer la douleur (ciwo) et localiser son siège exact',
      'Qualifier l’intensité (faible, modérée, intense)',
      'Savoir demander si la douleur irradie',
    ],
    intro:
      'Le mot « ciwo » est fondamental en haoussa médical : il désigne à la fois la douleur et, selon le contexte, la maladie. Le contexte et la localisation précisent toujours son sens.',
    explanations: [
      '« Cikin ciwo » / « ciwon ciki » (mal au ventre), « ciwon kai » (mal de tête), « ciwon kirji » (douleur thoracique).',
      'Pour mesurer l’intensité : « kaɗan » (un peu), « sosai » (beaucoup / fort), « mai tsanani » (très intense).',
    ],
    vocab: [
      { fr: 'Douleur / Mal', ha: 'Ciwo', ph: 'tchi-wo' },
      { fr: 'Mal de tête', ha: 'Ciwon kai', ph: 'tchi-won kaï' },
      { fr: 'Mal de ventre', ha: 'Ciwon ciki', ph: 'tchi-won tchi-ki' },
      { fr: 'Douleur à la poitrine', ha: 'Ciwon ƙirji', ph: 'tchi-won kir-dji' },
      { fr: 'Douleur intense', ha: 'Ciwo mai tsanani', ph: 'tchi-wo maï tsa-na-ni' },
      { fr: 'Est-ce que ça irradie / se déplace ?', ha: 'Yana zuwa wani wuri?', ph: 'ya-na zou-wa wa-ni wou-ri' },
    ],
    examples: [
      { fr: 'Où avez-vous mal exactement ?', ha: 'Ina ne yake maka ciwo?', ph: 'i-na né ya-ké ma-ka tchi-wo', ctx: 'Localisation précise' },
      { fr: 'La douleur est très forte.', ha: 'Ciwo yana da tsanani sosai.', ph: 'tchi-wo ya-na da tsa-na-ni so-saï', ctx: 'Évaluation de l’intensité' },
    ],
    dialogueTitle: 'Évaluer une douleur',
    dialogueSetting: 'Consultation pour douleur thoracique ou abdominale.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Où avez-vous mal ?', ha: 'Ina yake maka ciwo?', ph: 'i-na ya-ké ma-ka tchi-wo' },
      { role: 'Patient', label: 'Patient', fr: 'J’ai très mal au ventre.', ha: 'Ciki na yana ciwo sosai.', ph: 'tchi-ki na ya-na tchi-wo so-saï' },
      { role: 'Soignant', label: 'Médecin', fr: 'Est-ce que la douleur monte vers le dos ?', ha: 'Ciwo yana zuwa baya?', ph: 'tchi-wo ya-na zou-wa ba-ya' },
      { role: 'Patient', label: 'Patient', fr: 'Non, elle reste au même endroit.', ha: 'A’a, yana nan wuri ɗaya.', ph: 'a-a, ya-na nan wou-ri da-ya' },
    ],
    usageContext:
      'Toujours demander l’intensité et l’irradiation permet de repérer rapidement les urgences chirurgicales ou cardiovasculaires.',
    summary: [
      'Ciwo = douleur ; ciwon kai (tête), ciwon ciki (ventre), ciwon ƙirji (poitrine).',
      'Intensité : kaɗan (faible), sosai (forte), mai tsanani (intense).',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Ciwon kai » ?', options: ['Mal de tête', 'Mal au dos', 'Douleur à la jambe', 'Fièvre'], correctIndex: 0, explanation: '« Kai » = tête ; « ciwon kai » = céphalée.' },
      { domain: 'traduction', prompt: 'Comment qualifier une douleur très intense ?', options: ['Ciwo mai tsanani', 'Ciwo kaɗan', 'Babu ciwo', 'Ciwo gobe'], correctIndex: 0, explanation: '« Mai tsanani » exprime la sévérité.' },
      { domain: 'dialogue', prompt: 'Que signifie « yana nan wuri ɗaya » ?', options: ['Elle reste au même endroit', 'Elle augmente le matin', 'Elle est partie', 'Elle va dans le bras'], correctIndex: 0, explanation: '« Wuri ɗaya » = un seul endroit.' },
      { domain: 'situation_pratique', prompt: 'Quelle question demande « Où avez-vous mal ? » à un homme ?', options: ['Ina yake maka ciwo?', 'Yaya sunanka?', 'Karfe nawa ne?', 'Kana da tari?'], correctIndex: 0, explanation: '« Maka » = à toi (masculin).' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 5,
    title: 'Les maladies courantes',
    minutes: 16,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Connaître les noms haoussa des affections fréquentes au Niger',
      'Distinguer le terme populaire du terme médical précis',
      'Expliquer simplement une pathologie courante',
    ],
    intro:
      'Certaines maladies très répandues au Niger (paludisme, hypertension, diabète, infection respiratoire) possèdent des appellations courantes qu’il est essentiel de reconnaître.',
    explanations: [
      'Le paludisme est souvent appelé « zazzabin cizon sauro » (fièvre due à la piqûre de moustique).',
      'L’hypertension est désignée par « hawan jini » (montée du sang) et le diabète par « ciwon suga » (maladie du sucre).',
    ],
    vocab: [
      { fr: 'Paludisme', ha: 'Zazzabin cizon sauro', ph: 'zaz-za-bin tchi-zon saou-ro' },
      { fr: 'Hypertension', ha: 'Hawan jini', ph: 'ha-wan dji-ni' },
      { fr: 'Diabète', ha: 'Ciwon suga', ph: 'tchi-won sou-ga' },
      { fr: 'Asthme', ha: 'Asma / Ciwon numfashi', ph: 'as-ma / tchi-won noum-fa-chi' },
      { fr: 'Anémie', ha: 'Ƙarancin jini', ph: 'ka-ran-tchin dji-ni' },
      { fr: 'Infection', ha: 'Kwayar cuta', ph: 'kwa-yar tchou-ta' },
    ],
    examples: [
      { fr: 'Le paludisme vient des piqûres de moustiques.', ha: 'Zazzabin cizon sauro yana zuwa daga sauro.', ph: 'zaz-za-bin tchi-zon saou-ro ya-na zou-wa da-ga saou-ro', ctx: 'Prévention' },
      { fr: 'Avez-vous déjà eu de l’hypertension ?', ha: 'Ka taɓa samun hawan jini?', ph: 'ka ta-ba sa-moun ha-wan dji-ni', ctx: 'Antécédents' },
    ],
    dialogueTitle: 'Nommer une pathologie connue',
    dialogueSetting: 'Consultation de suivi.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous une maladie chronique ?', ha: 'Kana da wani dogon ciwo?', ph: 'ka-na da wa-ni do-gon tchi-wo' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, je fais du diabète.', ha: 'Eh, ina da ciwon suga.', ph: 'éh, i-na da tchi-won sou-ga' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et de l’hypertension ?', ha: 'Kana da hawan jini?', ph: 'ka-na da ha-wan dji-ni' },
      { role: 'Patient', label: 'Patient', fr: 'Non, seulement du diabète.', ha: 'A’a, ciwon suga kawai.', ph: 'a-a, tchi-won sou-ga ka-waï' },
    ],
    usageContext:
      'Employer des mots imagés comme « hawan jini » ou « ƙarancin jini » facilite immédiatement la compréhension sans jargon.',
    summary: [
      'Zazzabin cizon sauro (paludisme), Hawan jini (hypertension), Ciwon suga (diabète), Ƙarancin jini (anémie).',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Hawan jini » ?', options: ['Hypertension artérielle', 'Diabète', 'Anémie', 'Toux'], correctIndex: 0, explanation: 'Littéralement « montée du sang ».' },
      { domain: 'vocabulaire', prompt: 'Que désigne « Ciwon suga » ?', options: ['Diabète', 'Paludisme', 'Asthme', 'Fièvre'], correctIndex: 0, explanation: '« Suga » = sucre.' },
      { domain: 'traduction', prompt: 'Quelle expression correspond à « anémie » ?', options: ['Ƙarancin jini', 'Hawan jini', 'Zazzabin cizon sauro', 'Ciwon kai'], correctIndex: 0, explanation: '« Ƙaranci » = insuffisance/manque.' },
      { domain: 'situation_pratique', prompt: 'Comment traduit-on « paludisme » ?', options: ['Zazzabin cizon sauro', 'Ciwon ciki', 'Kwayar cuta', 'Tari'], correctIndex: 0, explanation: 'Littéralement « fièvre de piqûre de moustique ».' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 6,
    title: 'Les médicaments et traitements',
    minutes: 16,
    image: LEVEL_ILLUSTRATIONS[6],
    imageAlt: 'Médecin expliquant la prise de médicaments à une patiente',
    objectives: [
      'Nommer comprimé, sirop, injection, pommade et ordonnance',
      'Expliquer simplement « prendre un médicament »',
      'Indiquer le nombre de prises par jour',
    ],
    intro:
      'La bonne observance d’un traitement repose sur des explications limpides : forme du médicament, nombre de comprimés, moments de prise et durée.',
    explanations: [
      'Le terme général « magani » signifie médicament ou remède.',
      'Pour dire « avaler / prendre » un comprimé, on emploie « sha magani » (litt. boire le médicament).',
    ],
    vocab: [
      { fr: 'Médicament / Traitement', ha: 'Magani', ph: 'ma-ga-ni' },
      { fr: 'Comprimé', ha: 'Kwayar magani', ph: 'kwa-yar ma-ga-ni' },
      { fr: 'Sirop / Liquide', ha: 'Maganin ruwa', ph: 'ma-ga-nin rou-wa' },
      { fr: 'Injection / Piqûre', ha: 'Allura', ph: 'al-lou-ra' },
      { fr: 'Pommade / Crème', ha: 'Maganin shafawa', ph: 'ma-ga-nin cha-fa-wa' },
      { fr: 'Ordonnance', ha: 'Takardar magani', ph: 'ta-kar-dar ma-ga-ni' },
    ],
    examples: [
      { fr: 'Prenez un comprimé matin et soir.', ha: 'Sha kwaya ɗaya safe da yamma.', ph: 'cha kwa-ya da-ya sa-fé da yam-ma', ctx: 'Posologie simple' },
      { fr: 'Voici votre ordonnance.', ha: 'Ga takardar maganinka.', ph: 'ga ta-kar-dar ma-ga-nin-ka', ctx: 'Fin de consultation' },
    ],
    dialogueTitle: 'Remettre une ordonnance',
    dialogueSetting: 'Bureau médical — explication des médicaments.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Voici vos comprimés.', ha: 'Ga kwayoyin maganinka.', ph: 'ga kwa-yo-yin ma-ga-nin-ka' },
      { role: 'Patient', label: 'Patient', fr: 'Combien par jour ?', ha: 'Nawa a rana?', ph: 'na-wa a ra-na' },
      { role: 'Soignant', label: 'Médecin', fr: 'Un le matin et un le soir.', ha: 'Ɗaya da safe, ɗaya da yamma.', ph: 'da-ya da sa-fé, da-ya da yam-ma' },
      { role: 'Patient', label: 'Patient', fr: 'Merci docteur, j’ai compris.', ha: 'Na gode likita, na gane.', ph: 'na go-dé li-ki-ta, na ga-né' },
    ],
    usageContext:
      'Toujours faire répéter la posologie par le patient (« safe da yamma ») afin de prévenir toute erreur de dosage.',
    summary: [
      'Magani (médicament), Kwayar magani (comprimé), Allura (injection), Takardar magani (ordonnance).',
      'Utilisez « Sha kwaya… » pour indiquer la prise orale.',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Allura » ?', options: ['Injection / piqûre', 'Comprimé', 'Sirop', 'Ordonnance'], correctIndex: 0, explanation: '« Allura » désigne l’aiguille / injection.' },
      { domain: 'vocabulaire', prompt: 'Comment dit-on « ordonnance » ?', options: ['Takardar magani', 'Maganin shafawa', 'Kwayar magani', 'Zazzabi'], correctIndex: 0, explanation: 'Littéralement « papier du médicament ».' },
      { domain: 'traduction', prompt: 'Que signifie « safe da yamma » ?', options: ['Matin et soir', 'Une fois par semaine', 'Uniquement la nuit', 'Hier soir'], correctIndex: 0, explanation: '« Safe » = matin, « yamma » = soir.' },
      { domain: 'situation_pratique', prompt: 'Quel verbe emploie-t-on pour prendre un médicament oral ?', options: ['Sha', 'Ci', 'Bada', 'Zauna'], correctIndex: 0, explanation: 'On dit couramment « sha magani ».' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 7,
    title: 'Les termes liés à la santé',
    minutes: 15,
    image: IMG,
    imageAlt: IMG_ALT,
    objectives: [
      'Nommer l’hôpital, le centre de santé, la pharmacie et le laboratoire',
      'Identifier les acteurs de soin (médecin, infirmier, sage-femme)',
      'Comprendre les termes « santé », « analyse » et « rendez-vous »',
    ],
    intro:
      'Orienter correctement un patient suppose de connaître les noms des lieux de soins, des examens et des professionnels de santé.',
    explanations: [
      '« Asibiti » désigne l’hôpital ou le centre de soins ; « likita » s’emploie couramment pour le médecin.',
      'Le mot « lafiya » signifie à la fois la paix et la bonne santé.',
    ],
    vocab: [
      { fr: 'Santé', ha: 'Lafiya', ph: 'la-fi-ya' },
      { fr: 'Hôpital / Centre de santé', ha: 'Asibiti', ph: 'a-si-bi-ti' },
      { fr: 'Médecin', ha: 'Likita', ph: 'li-ki-ta' },
      { fr: 'Infirmier / Infirmière', ha: 'Ma’aikacin jinya', ph: 'ma-aï-ka-tchin djin-ya' },
      { fr: 'Pharmacie', ha: 'Gidan magani', ph: 'gui-dan ma-ga-ni' },
      { fr: 'Analyse / Examen de sang', ha: 'Gwajin jini', ph: 'gwa-djin dji-ni' },
    ],
    examples: [
      { fr: 'Allez à la pharmacie.', ha: 'Je gidan magani.', ph: 'djé gui-dan ma-ga-ni', ctx: 'Orientation' },
      { fr: 'Nous allons faire une analyse de sang.', ha: 'Za mu yi gwajin jini.', ph: 'za mou yi gwa-djin dji-ni', ctx: 'Prescription biologique' },
    ],
    dialogueTitle: 'Orienter vers les bons services',
    dialogueSetting: 'Couloir du centre hospitalier.',
    turns: [
      { role: 'Soignant', label: 'Infirmier', fr: 'Faites d’abord l’analyse de sang.', ha: 'Fara yin gwajin jini.', ph: 'fa-ra yin gwa-djin dji-ni' },
      { role: 'Patient', label: 'Patient', fr: 'Ensuite j’irai à la pharmacie ?', ha: 'Bayan haka zan je gidan magani?', ph: 'ba-yan ha-ka zan djé gui-dan ma-ga-ni' },
      { role: 'Soignant', label: 'Infirmier', fr: 'Oui, revenez voir le médecin après.', ha: 'Eh, dawo ka ga likita bayan nan.', ph: 'éh, da-wo ka ga li-ki-ta ba-yan nan' },
      { role: 'Patient', label: 'Patient', fr: 'Merci pour votre aide.', ha: 'Na gode da taimako.', ph: 'na go-dé da taï-ma-ko' },
    ],
    usageContext:
      '« Lafiya » est aussi au cœur des salutations : prendre soin de sa santé est une valeur centrale dans les échanges au Niger.',
    summary: [
      'Lafiya (santé), Asibiti (hôpital), Likita (médecin), Gidan magani (pharmacie), Gwajin jini (analyse de sang).',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Gidan magani » ?', options: ['Pharmacie', 'Laboratoire', 'Maison de famille', 'École'], correctIndex: 0, explanation: 'Littéralement « maison du médicament ».' },
      { domain: 'vocabulaire', prompt: 'Que signifie « Gwajin jini » ?', options: ['Analyse de sang', 'Prise de poids', 'Ordonnance', 'Vaccin'], correctIndex: 0, explanation: '« Gwaji » = test/examen, « jini » = sang.' },
      { domain: 'traduction', prompt: 'Comment dit-on « médecin » ?', options: ['Likita', 'Asibiti', 'Magani', 'Lafiya'], correctIndex: 0, explanation: '« Likita » est le terme usuel au Niger.' },
      { domain: 'situation_pratique', prompt: 'Que signifie « Asibiti » ?', options: ['Hôpital / centre de soins', 'Pharmacie', 'Médicament', 'Douleur'], correctIndex: 0, explanation: '« Asibiti » désigne l’établissement de santé.' },
    ],
  }),

  buildLesson({
    level: 2,
    order: 8,
    title: 'Comprendre et employer le vocabulaire médical dans une conversation',
    minutes: 18,
    image: SHARED_ILLUSTRATIONS.consultation,
    imageAlt: 'Échange médical fluide intégrant tout le vocabulaire du Niveau 2',
    objectives: [
      'Combiner parties du corps, symptômes, maladies et médicaments dans un même dialogue',
      'Reformuler clairement une plainte en haoussa nigérien',
      'Préparer la validation de l’examen du Niveau 2',
    ],
    intro:
      'Cette leçon de synthèse met en musique tout le lexique médical du Niveau 2 à travers un échange authentique entre soignant et patient.',
    explanations: [
      'En pratique, un patient décrit plusieurs éléments à la fois : endroit + symptôme + durée.',
      'Entraînez-vous à isoler d’abord la partie du corps, puis le symptôme, puis la gravité.',
    ],
    vocab: [
      { fr: 'Depuis quand ?', ha: 'Tun yaushe?', ph: 'toun yaou-ché' },
      { fr: 'Vous sentez-vous mieux ?', ha: 'Ka fara jin sauƙi?', ph: 'ka fa-ra djin saou-ki' },
      { fr: 'Amélioration / Soulagement', ha: 'Sauƙi', ph: 'saou-ki' },
      { fr: 'Repos', ha: 'Hutu', ph: 'hou-tou' },
      { fr: 'Boire beaucoup d’eau', ha: 'Sha ruwa da yawa', ph: 'cha rou-wa da ya-wa' },
    ],
    examples: [
      { fr: 'Reposez-vous et buvez beaucoup d’eau.', ha: 'Ka huta kuma ka sha ruwa da yawa.', ph: 'ka hou-ta kou-ma ka cha rou-wa da ya-wa', ctx: 'Conseil d’hygiène' },
      { fr: 'Est-ce que vous allez mieux aujourd’hui ?', ha: 'Ka ji sauƙi yau?', ph: 'ka dji saou-ki yaou', ctx: 'Suivi clinique' },
    ],
    dialogueTitle: 'Synthèse vocabulaire médical',
    dialogueSetting: 'Cabinet médical — échange complet Niveau 2.',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Bonjour, où avez-vous mal ?', ha: 'Sannu, ina yake maka ciwo?', ph: 'sàn-nou, i-na ya-ké ma-ka tchi-wo' },
      { role: 'Patient', label: 'Patient', fr: 'J’ai mal à la tête et de la fièvre.', ha: 'Ina ciwon kai da zazzabi.', ph: 'i-na tchi-won kaï da zaz-za-bi' },
      { role: 'Soignant', label: 'Médecin', fr: 'Nous allons faire une analyse de sang.', ha: 'Za mu yi gwajin jini.', ph: 'za mou yi gwa-djin dji-ni' },
      { role: 'Patient', label: 'Patient', fr: 'D’accord docteur, merci beaucoup.', ha: 'To likita, na gode sosai.', ph: 'to li-ki-ta, na go-dé so-saï' },
    ],
    usageContext:
      'Vous disposez maintenant de l’essentiel lexical pour aborder l’interrogatoire médical structuré au Niveau 3.',
    summary: [
      'Associez toujours lieu anatomique + symptôme + intensité.',
      '« Sauƙi » (amélioration/soulagement) et « Hutu » (repos) enrichissent vos conseils.',
    ],
    quiz: [
      { domain: 'vocabulaire', prompt: 'Que signifie « Sauƙi » ?', options: ['Soulagement / amélioration', 'Douleur forte', 'Fièvre élevée', 'Médicament'], correctIndex: 0, explanation: '« Jin sauƙi » = se sentir mieux.' },
      { domain: 'traduction', prompt: 'Que signifie « Tun yaushe? » ?', options: ['Depuis quand ?', 'Où exactement ?', 'Combien par jour ?', 'Qui est-ce ?'], correctIndex: 0, explanation: '« Tun » = depuis, « yaushe » = quand.' },
      { domain: 'dialogue', prompt: 'Quel conseil traduit « Ka huta » ?', options: ['Reposez-vous', 'Revenez hier', 'Prenez une piqûre', 'Allez au marché'], correctIndex: 0, explanation: '« Huta » vient de « hutu » (repos).' },
      { domain: 'situation_pratique', prompt: 'Quelle combinaison exprime une fièvre avec mal de tête ?', options: ['Zazzabi da ciwon kai', 'Tari da zawo', 'Amai da koda', 'Allura da gora'], correctIndex: 0, explanation: '« Zazzabi » (fièvre) + « ciwon kai » (mal de tête).' },
    ],
  }),
];
