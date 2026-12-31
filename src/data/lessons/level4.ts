import { LEVEL_ILLUSTRATIONS, SHARED_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson } from './helpers';

const IMG4 = LEVEL_ILLUSTRATIONS[4];
const IMG_CONSULT = SHARED_ILLUSTRATIONS.consultation;

export const LEVEL_4_LESSONS: LessonContent[] = [
  buildLesson({
    level: 4,
    order: 1,
    title: 'Expliquer le déroulement d’un examen',
    minutes: 18,
    image: IMG4,
    imageAlt: 'Soignante expliquant calmement le déroulement de l’examen clinique à un patient haoussa',
    objectives: [
      'Annoncer simplement chaque étape de l’examen clinique en haoussa nigérien',
      'Demander l’accord verbal du patient avant de l’examiner',
      'Réduire l’appréhension en précisant si le geste est indolore',
    ],
    intro:
      'Avant de poser la main ou le stéthoscope sur un patient, il est indispensable d’annoncer ce qui va se passer. Cette transparence renforce la confiance, respecte la pudeur et facilite grandement l’examen.',
    explanations: [
      'Utilisez le futur proche avec « zan » (je vais) pour prévenir le patient avant chaque action : écouter, toucher, regarder ou mesurer.',
      'Rassurez systématiquement sur l’absence de douleur grâce à « ba ya da zafi » (ce n’est pas douloureux) lorsqu’un geste est simplement inconfortable ou froid.',
      'Dans les structures de santé au Niger, demander explicitement l’autorisation (« zan iya…? ») est une marque de respect très appréciée, notamment avec les aînés et les femmes.',
    ],
    vocab: [
      { fr: 'Je vais vous examiner maintenant', ha: 'Zan duba ka / ki yanzu', ph: 'zann dou-ba ka / ki yan-zou', note: 'ka (homme), ki (femme)' },
      { fr: 'Puis-je commencer ?', ha: 'Zan iya farawa?', ph: 'zann i-ya fa-ra-wa' },
      { fr: 'Cela ne fait pas mal', ha: 'Ba ya da zafi', ph: 'ba ya da za-fi' },
      { fr: 'Je vais écouter votre poitrine', ha: 'Zan saurari kirjinka / kirjin ki', ph: 'zann sao-ra-ri kir-djin-ka / kir-djin ki' },
      { fr: 'C’est juste un peu froid', ha: 'Da dan sanyi ne kawai', ph: 'da dann san-yi né ka-waï' },
      { fr: 'Dites-moi si ça fait mal', ha: 'Ka / Ki gaya mini idan ya yi zafi', ph: 'ka / ki ga-ya mi-ni i-dann ya yi za-fi' },
    ],
    examples: [
      { fr: 'Maintenant je vais vous examiner doucement, cela ne fait pas mal.', ha: 'Yanzu zan duba ka a hankali, ba ya da zafi.', ph: 'yan-zou zann dou-ba ka a hann-ka-li, ba ya da za-fi', ctx: 'Annonce générale' },
      { fr: 'Puis-je écouter votre dos avec cet appareil ?', ha: 'Zan iya sauraron bayanka da wannan abin?', ph: 'zann i-ya sao-ra-ronn ba-yann-ka da wan-nann a-binn', ctx: 'Auscultation pulmonaire' },
      { fr: 'Si vous ressentez une gêne ou une douleur, prévenez-moi tout de suite.', ha: 'Idan ka ji zafi ko rashin jin dadi, ka gaya mini nan take.', ph: 'i-dann ka dji za-fi ko ra-shinn djinn da-di, ka ga-ya mi-ni nann ta-ké', ctx: 'Consigne de sécurité' },
    ],
    dialogueTitle: 'Annoncer l’auscultation au centre de santé',
    dialogueSetting: 'Salle de consultation, Niger',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Maintenant, je vais vous examiner. Puis-je commencer ?', ha: 'Yanzu zan duba ka. Zan iya farawa?', ph: 'yan-zou zann dou-ba ka. zann i-ya fa-ra-wa' },
      { role: 'Patient', label: 'Patient', fr: 'Oui docteur, allez-y.', ha: 'To likita, ka fara.', ph: 'to li-ki-ta, ka fa-ra' },
      { role: 'Soignant', label: 'Médecin', fr: 'Je vais poser ceci sur votre poitrine. C’est un peu froid mais ça ne fait pas mal.', ha: 'Zan dora wannan a kirjinka. Da dan sanyi ne amma ba ya da zafi.', ph: 'zann do-ra wan-nann a kir-djin-ka. da dann san-yi né am-ma ba ya da za-fi' },
      { role: 'Patient', label: 'Patient', fr: 'D’accord, merci de m’avoir prévenu.', ha: 'To, na gode da ka sanar da ni.', ph: 'to, na go-dé da ka sa-nar da ni' },
    ],
    usageContext:
      'En consultation au Niger, expliquer les étapes évite les gestes de recul et respecte la pudeur. Pour examiner une patiente, veillez à maintenir la présence d’un accompagnant ou d’une soignante lorsque cela est approprié.',
    extraExercises: [
      {
        id: 'n4-l1-e4',
        type: 'traduction',
        prompt: 'Traduisez en haoussa nigérien : « Cela ne fait pas mal. »',
        instruction: 'Saisissez la formule courante (sans accents diacritiques obligatoires).',
        acceptedAnswers: ['ba ya da zafi', 'baya da zafi', 'ba shi da zafi'],
        explanation: '« Ba ya da zafi » est la formule simple et rassurante pour indiquer qu’un geste n’est pas douloureux.',
      },
      {
        id: 'n4-l1-e5',
        type: 'vocabulaire_approprie',
        prompt: 'Quelle phrase est la plus professionnelle avant de poser un stéthoscope froid ?',
        instruction: 'Choisissez la formule respectueuse et rassurante.',
        options: [
          'Zan dora wannan a kirjinka. Da dan sanyi ne kawai.',
          'Ka yi shiru yanzu.',
          'Ba na bukatar bayaninka.',
          'Ka koma gida.',
        ],
        correctAnswer: 0,
        explanation: 'Prévenir que l’embout est un peu froid met immédiatement le patient en confiance.',
      },
    ],
    summary: [
      '« Zan duba ka / ki » : je vais vous examiner.',
      '« Zan iya farawa? » : puis-je commencer ?',
      '« Ba ya da zafi » : cela ne fait pas mal.',
      'Toujours demander l’accord et prévenir en cas de froid ou de gêne.',
    ],
    quiz: [
      { id: 'n4-l1-q1', domain: 'vocabulaire', prompt: 'Que signifie « Zan iya farawa? » ?', options: ['Puis-je commencer ?', 'Avez-vous mal ?', 'Ouvrez la bouche', 'Revenez demain'], correctIndex: 0, explanation: '« Zan iya farawa? » permet de demander l’accord du patient avant l’examen.' },
      { id: 'n4-l1-q2', domain: 'traduction', prompt: 'Comment rassurer sur l’absence de douleur ?', options: ['Ba ya da zafi', 'Da zafi sosai', 'Ina da ciwo', 'Ka zauna'], correctIndex: 0, explanation: '« Ba ya da zafi » signifie littéralement « il n’y a pas de douleur/chaleur ».' },
      { id: 'n4-l1-q3', domain: 'situation_pratique', prompt: 'Avant d’ausculter le dos, quelle attitude adopter ?', options: ['Annoncer le geste et demander l’accord', 'Ausculter sans parler', 'Quitter la salle', 'Demander au patient de crier'], correctIndex: 0, explanation: 'Prévenir le patient favorise le respect et la coopération.' },
      { id: 'n4-l1-q4', domain: 'dialogue', prompt: 'Que veut dire « Da dan sanyi ne kawai » ?', options: ['C’est juste un peu froid', 'C’est très chaud', 'Vous avez de la fièvre', 'C’est terminé'], correctIndex: 0, explanation: '« Sanyi » signifie ici froid, frais.' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 2,
    title: 'Installer et rassurer le patient',
    minutes: 16,
    image: IMG4,
    imageAlt: 'Infirmier installant confortablement un patient sur la table d’examen',
    objectives: [
      'Inviter poliment le patient à s’asseoir ou s’allonger',
      'Vérifier son confort et sa position pendant l’examen',
      'Rassurer par un ton calme et des expressions bienveillantes',
    ],
    intro:
      'Une installation confortable améliore la fiabilité de l’examen clinique (relâchement abdominal, tension artérielle fiable) et témoigne d’une prise en charge humaine.',
    explanations: [
      'Les verbes de posture essentiels sont « zauna » (s’asseoir), « kwanta » (s’allonger) et « tashi » (se lever), toujours adoucis par « don Allah » (s’il vous plaît).',
      'Demander « ka / kin ji dadi haka? » permet de s’assurer que la table d’examen, l’oreiller ou la position conviennent.',
      'Répéter « kada ka / ki damu » (ne vous inquiétez pas) aide les patients tendus à se relâcher.',
    ],
    vocab: [
      { fr: 'Asseyez-vous ici s’il vous plaît', ha: 'Don Allah zauna nan', ph: 'donn al-la zao-na nann' },
      { fr: 'Allongez-vous sur le dos', ha: 'Ka / Ki kwanta a bayanka / bayanki', ph: 'ka / ki kwan-ta a ba-yann-ka / ki' },
      { fr: 'Détendez-vous', ha: 'Ka / Ki sake jiki', ph: 'ka / ki sa-ké dji-ki' },
      { fr: 'Ne vous inquiétez pas', ha: 'Kada ka / ki damu', ph: 'ka-da ka / ki da-mou' },
      { fr: 'Êtes-vous bien installé(e) ?', ha: 'Ka / Kin ji dadi a haka?', ph: 'ka / kinn dji da-di a ha-ka' },
      { fr: 'Levez-vous doucement', ha: 'Ka / Ki tashi a hankali', ph: 'ka / ki ta-shi a hann-ka-li' },
    ],
    examples: [
      { fr: 'Allongez-vous sur le lit et relâchez votre corps.', ha: 'Ka kwanta a kan gado ka sake jiki.', ph: 'ka kwan-ta a kann ga-do ka sa-ké dji-ki', ctx: 'Avant palpation abdominale' },
      { fr: 'Ne vous inquiétez pas, prenez votre temps.', ha: 'Kada ki damu, ki yi a hankali.', ph: 'ka-da ki da-mou, ki yi a hann-ka-li', ctx: 'Patiente âgée ou essoufflée' },
      { fr: 'Vous pouvez vous lever doucement maintenant.', ha: 'Yanzu za ka iya tashi a hankali.', ph: 'yan-zou za ka i-ya ta-shi a hann-ka-li', ctx: 'Fin de l’examen' },
    ],
    dialogueTitle: 'Installer un patient avant l’examen abdominal',
    dialogueSetting: 'Cabinet médical',
    turns: [
      { role: 'Infirmier', label: 'Infirmier', fr: 'S’il vous plaît, allongez-vous ici sur le dos.', ha: 'Don Allah ka kwanta nan a bayanka.', ph: 'donn al-la ka kwan-ta nann a ba-yann-ka' },
      { role: 'Patient', label: 'Patient', fr: 'Comme ceci ?', ha: 'Haka ne?', ph: 'ha-ka né' },
      { role: 'Infirmier', label: 'Infirmier', fr: 'Oui, très bien. Relâchez bien votre corps, êtes-vous à l’aise ?', ha: 'Eh, haka ya yi kyau. Ka sake jiki, ka ji dadi a haka?', ph: 'é, ha-ka ya yi kyao. ka sa-ké dji-ki, ka dji da-di a ha-ka' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, je suis bien installé.', ha: 'Eh, na ji dadi.', ph: 'é, na dji da-di' },
    ],
    usageContext:
      'Aider physiquement une personne âgée ou affaiblie à monter sur la table d’examen est très valorisé. Accompagnez le geste de mots doux (« a hankali », doucement).',
    extraExercises: [
      {
        id: 'n4-l2-e4',
        type: 'completion',
        prompt: 'Complétez la phrase pour demander de se détendre : « Ka ______ jiki. »',
        instruction: 'Écrivez le mot haoussa manquant.',
        acceptedAnswers: ['sake'],
        explanation: '« Ka sake jiki » signifie littéralement « relâchez le corps ».',
      },
    ],
    summary: [
      '« Don Allah zauna nan » : asseyez-vous ici s’il vous plaît.',
      '« Kwanta a bayanka » : allongez-vous sur le dos.',
      '« Sake jiki » : détendez-vous / relâchez-vous.',
      '« Kada ka / ki damu » : ne vous inquiétez pas.',
    ],
    quiz: [
      { id: 'n4-l2-q1', domain: 'vocabulaire', prompt: 'Comment dire « Allongez-vous » ?', options: ['Ka kwanta', 'Ka zauna', 'Ka tashi', 'Ka zo'], correctIndex: 0, explanation: '« Kwanta » désigne le fait de s’allonger.' },
      { id: 'n4-l2-q2', domain: 'vocabulaire', prompt: 'Que signifie « Kada ki damu » ?', options: ['Ne vous inquiétez pas', 'Asseyez-vous', 'Attendez dehors', 'Respirez fort'], correctIndex: 0, explanation: 'Formule rassurante adressée à une patiente.' },
      { id: 'n4-l2-q3', domain: 'dialogue', prompt: 'Pour dire « doucement », quel mot utiliser ?', options: ['A hankali', 'Nan take', 'Da karfi', 'Gobe'], correctIndex: 0, explanation: '« A hankali » signifie doucement, calmement.' },
      { id: 'n4-l2-q4', domain: 'situation_pratique', prompt: 'Pourquoi demander « Ka sake jiki » avant la palpation abdominale ?', options: ['Pour relâcher les muscles', 'Pour réveiller le patient', 'Pour mesurer la taille', 'Pour clore la consultation'], correctIndex: 0, explanation: 'Un abdomen détendu rend la palpation fiable et moins désagréable.' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 3,
    title: 'Interroger sur les signes fonctionnels',
    minutes: 20,
    image: IMG_CONSULT,
    imageAlt: 'Médecin interrogeant une patiente sur sa toux, sa respiration et ses douleurs',
    objectives: [
      'Poser des questions ciblées sur les signes respiratoires, digestifs et urinaires',
      'Repérer la gêne fonctionnelle exprimée par le patient',
      'Vérifier la présence de signes associés pendant l’examen',
    ],
    intro:
      'En parallèle de l’examen physique, le soignant vérifie les signes fonctionnels (toux, essoufflement, palpitations, troubles du transit ou urinaires) pour orienter ses gestes.',
    explanations: [
      'La structure « kana / kina jin…? » (ressentez-vous…?) introduit la plupart des signes fonctionnels.',
      'Associez le nom du signe : « numfashi » (respiration), « tari » (toux), « jiri » (vertige), « amai » (vomissements), « zawo » (diarrhée).',
      'Demandez toujours si un signe augmente à l’effort ou la nuit (« da daddare »).',
    ],
    vocab: [
      { fr: 'Êtes-vous essoufflé(e) ?', ha: 'Kana / Kina fama da wahalar numfashi?', ph: 'ka-na / ki-na fa-ma da wa-ha-lar noum-fa-shi' },
      { fr: 'Avez-vous des vertiges ?', ha: 'Kana / Kina jin jiri?', ph: 'ka-na / ki-na djinn dji-ri' },
      { fr: 'Avez-vous des palpitations ?', ha: 'Zuciyarka tana bugawa da sauri?', ph: 'zou-tchi-yar-ka ta-na bou-ga-wa da sao-ri' },
      { fr: 'Avez-vous mal en urinant ?', ha: 'Kana / Kina jin zafi idan kana fitsari?', ph: 'ka-na / ki-na djinn za-fi i-dann ka-na fi-tsa-ri' },
      { fr: 'Avez-vous de l’appétit ?', ha: 'Kana / Kina jin yunwa?', ph: 'ka-na / ki-na djinn youn-wa' },
      { fr: 'Dormez-vous bien la nuit ?', ha: 'Kana / Kina bacci sosai da daddare?', ph: 'ka-na / ki-na ba-tchi so-saï da dad-da-ré' },
    ],
    examples: [
      { fr: 'Avez-vous des vertiges quand vous vous levez ?', ha: 'Kana jin jiri idan ka tashi?', ph: 'ka-na djinn dji-ri i-dann ka ta-shi', ctx: 'Signe neurologique / cardiovasculaire' },
      { fr: 'Sentez-vous une difficulté à respirer la nuit ?', ha: 'Kina jin wahalar numfashi da daddare?', ph: 'ki-na djinn wa-ha-lar noum-fa-shi da dad-da-ré', ctx: 'Interrogatoire respiratoire' },
      { fr: 'Mangez-vous normalement ces jours-ci ?', ha: 'Kana cin abinci kamar yadda ya saba a kwanakin nan?', ph: 'ka-na tchinn a-binn-tchi ka-mar yad-da ya sa-ba a kwa-na-kinn nann', ctx: 'Appétit et état général' },
    ],
    dialogueTitle: 'Vérifier les signes fonctionnels cardio-respiratoires',
    dialogueSetting: 'Salle d’examen',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Pendant que je vous écoute, dites-moi : êtes-vous essoufflé ?', ha: 'Yayin da nake sauraronka, gaya mini: kana jin wahalar numfashi?', ph: 'ya-yinn da na-ké sao-ra-ronn-ka, ga-ya mi-ni: ka-na djinn wa-ha-lar noum-fa-shi' },
      { role: 'Patient', label: 'Patient', fr: 'Un peu quand je marche vite.', ha: 'Kadana idan na yi sauri wajen tafiya.', ph: 'ka-dann i-dann na yi sao-ri wa-djenn ta-fi-ya' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et avez-vous des vertiges ?', ha: 'Kuma kana jin jiri?', ph: 'kou-ma ka-na djinn dji-ri' },
      { role: 'Patient', label: 'Patient', fr: 'Non, pas de vertiges.', ha: 'A’a, ba na jin jiri.', ph: 'a-a, ba na djinn dji-ri' },
    ],
    usageContext:
      'Certains patients décrivent les palpitations ou l’anxiété en montrant simplement la poitrine. Validez toujours en reformulant calmement la question.',
    extraExercises: [
      {
        id: 'n4-l3-e4',
        type: 'reconnaissance',
        prompt: 'Identifiez le signe fonctionnel évoqué par « Kana jin jiri? »',
        instruction: 'Choisissez le signe correspondant.',
        options: ['Les vertiges', 'La fièvre', 'La toux', 'La constipation'],
        correctAnswer: 0,
        explanation: '« Jiri » désigne le vertige ou la sensation de tête qui tourne.',
      },
    ],
    summary: [
      '« Wahalar numfashi » : difficulté à respirer / essoufflement.',
      '« Jiri » : vertiges.',
      '« Zafi idan kana fitsari » : douleur en urinant.',
      '« Bacci da daddare » : sommeil nocturne.',
    ],
    quiz: [
      { id: 'n4-l3-q1', domain: 'vocabulaire', prompt: 'Que signifie « numfashi » ?', options: ['Respiration', 'Douleur', 'Sommeil', 'Appétit'], correctIndex: 0, explanation: '« Numfashi » signifie respiration/souffle.' },
      { id: 'n4-l3-q2', domain: 'vocabulaire', prompt: 'Quel terme correspond aux vertiges ?', options: ['Jiri', 'Tari', 'Zawo', 'Fitsari'], correctIndex: 0, explanation: '« Jiri » signifie vertige.' },
      { id: 'n4-l3-q3', domain: 'traduction', prompt: 'Comment demander si le patient dort bien la nuit ?', options: ['Kana bacci sosai da daddare?', 'Kana tafiya da rana?', 'Kana jin zafi?', 'Ina gidanka?'], correctIndex: 0, explanation: '« Bacci » (sommeil) + « da daddare » (la nuit).' },
      { id: 'n4-l3-q4', domain: 'dialogue', prompt: 'Dans « zuciyarka tana bugawa da sauri », que décrit-on ?', options: ['Des palpitations', 'Une toux sèche', 'Une douleur gastrique', 'Un mal de tête'], correctIndex: 0, explanation: 'Littéralement : « votre cœur bat vite ».' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 4,
    title: 'Examen général',
    minutes: 18,
    image: IMG4,
    imageAlt: 'Médecin observant les yeux et le teint du patient lors de l’examen général',
    objectives: [
      'Expliquer l’observation de l’état général, du teint, des yeux et de l’hydratation',
      'Demander d’ouvrir la bouche ou de regarder en haut',
      'Repérer la fatigue et la perte de poids en posant des questions simples',
    ],
    intro:
      'L’examen général commence dès l’entrée du patient : posture, vigilance, coloration des conjonctives et de la langue, hydratation et signes de fatigue.',
    explanations: [
      'Les consignes d’inspection sont courtes et directes : « bude idanu » (ouvrir les yeux), « duba sama » (regarder en haut), « bude baki » (ouvrir la bouche).',
      'Vérifier la pâleur des conjonctives et l’état des muqueuses est un réflexe clinique essentiel au Niger (anémie, paludisme, déshydratation).',
      'Annoncez toujours avant d’abaisser la paupière inférieure ou d’examiner la langue avec un abaisse-langue.',
    ],
    vocab: [
      { fr: 'Regardez en haut s’il vous plaît', ha: 'Don Allah duba sama', ph: 'donn al-la dou-ba sa-ma' },
      { fr: 'Je vais regarder vos yeux', ha: 'Zan duba idanunka / idanunki', ph: 'zann dou-ba i-da-noun-ka / ki' },
      { fr: 'Ouvrez la bouche', ha: 'Bude baki', ph: 'bou-dé ba-ki' },
      { fr: 'Tirez la langue', ha: 'Fito da harshe', ph: 'fi-to da har-shé' },
      { fr: 'Vous sentez-vous très fatigué(e) ?', ha: 'Kana / Kina jin gajiya sosai?', ph: 'ka-na / ki-na djinn ga-dji-ya so-saï' },
      { fr: 'Avez-vous maigri ?', ha: 'Ka / Kin rame?', ph: 'ka / kinn ra-mé' },
    ],
    examples: [
      { fr: 'Ouvrez la bouche et tirez la langue.', ha: 'Bude baki ka fito da harshe.', ph: 'bou-dé ba-ki ka fi-to da har-shé', ctx: 'Inspection buccale' },
      { fr: 'Je vais regarder vos yeux un instant.', ha: 'Zan duba idanunka kadan.', ph: 'zann dou-ba i-da-noun-ka ka-dann', ctx: 'Recherche de pâleur / ictère' },
      { fr: 'Avez-vous remarqué une perte de poids récemment ?', ha: 'Ka lura cewa ka rame a kwanakin nan?', ph: 'ka lou-ra tché-wa ka ra-mé a kwa-na-kinn nann', ctx: 'État nutritionnel' },
    ],
    dialogueTitle: 'Inspection générale en début d’examen',
    dialogueSetting: 'Centre de santé intégré',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Je vais regarder vos yeux. Regardez en haut s’il vous plaît.', ha: 'Zan duba idanunka. Don Allah duba sama.', ph: 'zann dou-ba i-da-noun-ka. donn al-la dou-ba sa-ma' },
      { role: 'Patient', label: 'Patient', fr: 'Très bien docteur.', ha: 'To likita.', ph: 'to li-ki-ta' },
      { role: 'Soignant', label: 'Médecin', fr: 'Maintenant ouvrez grand la bouche et tirez la langue.', ha: 'Yanzu bude baki sosai ka fito da harshe.', ph: 'yan-zou bou-dé ba-ki so-saï ka fi-to da har-shé' },
      { role: 'Patient', label: 'Patient', fr: 'Est-ce que ça va ?', ha: 'Daidai ne?', ph: 'daï-daï né' },
    ],
    usageContext:
      'Pendant l’inspection de la bouche ou des yeux, veillez à respecter une bonne luminosité naturelle et à rassurer les enfants qui craignent souvent l’abaisse-langue.',
    extraExercises: [
      {
        id: 'n4-l4-e4',
        type: 'ecoute_audio',
        prompt: 'Écoute audio (emplacement prêt) : « Bude baki ka fito da harshe. » Quelle action demande le soignant ?',
        instruction: 'Lorsque les audios natifs seront importés, vous écouterez d’abord l’enregistrement avant de répondre.',
        options: [
          'Ouvrir la bouche et tirer la langue',
          'Fermer les yeux et dormir',
          'Se lever et marcher',
          'Lever le bras gauche',
        ],
        correctAnswer: 0,
        explanation: '« Bude baki » (ouvrir la bouche) et « fito da harshe » (sortir la langue).',
      },
    ],
    summary: [
      '« Duba sama » : regardez en haut.',
      '« Bude baki » : ouvrez la bouche.',
      '« Fito da harshe » : tirez la langue.',
      '« Gajiya » (fatigue) et « rame » (avoir maigri).',
    ],
    quiz: [
      { id: 'n4-l4-q1', domain: 'vocabulaire', prompt: 'Que signifie « Fito da harshe » ?', options: ['Tirez la langue', 'Fermez les yeux', 'Respirez fort', 'Pliez le genou'], correctIndex: 0, explanation: '« Harshe » désigne la langue.' },
      { id: 'n4-l4-q2', domain: 'vocabulaire', prompt: 'Comment demander « Avez-vous maigri ? » ?', options: ['Ka rame?', 'Ka ci abinci?', 'Ka yi bacci?', 'Ka zauna?'], correctIndex: 0, explanation: '« Rame » signifie maigrir / perdre du poids.' },
      { id: 'n4-l4-q3', domain: 'comprehension_orale', prompt: '« Duba sama » demande au patient de…', options: ['Regarder en haut', 'Regarder en bas', 'Tourner le dos', 'S’allonger'], correctIndex: 0, explanation: '« Sama » signifie le haut.' },
      { id: 'n4-l4-q4', domain: 'dialogue', prompt: 'Quel est le mot haoussa pour « fatigue » ?', options: ['Gajiya', 'Yunwa', 'Kishirwa', 'Sanyi'], correctIndex: 0, explanation: '« Gajiya » correspond à la fatigue.' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 5,
    title: 'Constantes vitales',
    minutes: 20,
    image: IMG4,
    imageAlt: 'Infirmière mesurant la tension artérielle d’un patient avec un tensiomètre',
    objectives: [
      'Expliquer la prise de tension artérielle, de température, de pouls et de poids',
      'Donner les consignes pour une mesure fiable (bras posé, silence, immobilité)',
      'Communiquer calmement les résultats simples au patient',
    ],
    intro:
      'La prise des constantes vitales est le moment où de nombreux patients s’inquiètent face aux appareils. Des phrases claires en haoussa nigérien rassurent et fiabilisent la mesure.',
    explanations: [
      'Mentionnez le geste : « auna zafin jiki » (mesurer la température), « auna hawan jini » (mesurer la tension artérielle), « auna nauyi » (peser).',
      'Pendant la prise de tension, demandez de ne pas parler (« kada ka yi magana ») et de poser le bras (« dora hannu »).',
      'Lorsque la mesure est normale, rassurez aussitôt : « yana da kyau » (c’est bon) ou « daidai ne » (c’est normal).',
    ],
    vocab: [
      { fr: 'La tension artérielle', ha: 'Hawan jini / matsalar jini', ph: 'ha-wann dji-ni', note: 'À confirmer pour usage clinique courant au Niger' },
      { fr: 'La température corporelle', ha: 'Zafin jiki', ph: 'za-finn dji-ki' },
      { fr: 'Le poids', ha: 'Nauyi', ph: 'nao-yi' },
      { fr: 'Je vais prendre votre tension', ha: 'Zan auna jininka / jininki', ph: 'zann a-ou-na dji-ninn-ka / ki' },
      { fr: 'Posez votre bras et ne bougez pas', ha: 'Dora hannunka kada ka motsa', ph: 'do-ra han-noun-ka ka-da ka mo-tsa' },
      { fr: 'C’est normal / c’est bon', ha: 'Daidai ne / yana da kyau', ph: 'daï-daï né / ya-na da kyao' },
    ],
    examples: [
      { fr: 'Je vais mesurer votre température sous le bras.', ha: 'Zan auna zafin jikinka a hamata.', ph: 'zann a-ou-na za-finn dji-kinn-ka a ha-ma-ta', ctx: 'Thermomètre axillaire' },
      { fr: 'Ne parlez pas un instant pendant la mesure.', ha: 'Kada ka yi magana na dan lokaci yayin da nake aunawa.', ph: 'ka-da ka yi ma-ga-na na dann lo-ka-tchi ya-yinn da na-ké a-ou-na-wa', ctx: 'Fiabilité tension artérielle' },
      { fr: 'Montez sur la balance s’il vous plaît.', ha: 'Don Allah hau kan ma’auni.', ph: 'donn al-la hao kann ma-a-ou-ni', ctx: 'Pesée du patient' },
    ],
    dialogueTitle: 'Prise des constantes à l’accueil infirmier',
    dialogueSetting: 'Poste de triage, Niger',
    turns: [
      { role: 'Infirmier', label: 'Infirmier', fr: 'Bonjour, je vais prendre votre tension et votre température.', ha: 'Barka da yini, zan auna jininka da zafin jikinka.', ph: 'bar-ka da yi-ni, zann a-ou-na dji-ninn-ka da za-finn dji-kinn-ka' },
      { role: 'Patient', label: 'Patient', fr: 'Est-ce que le brassard va serrer fort ?', ha: 'Zai matse hannu sosai ne?', ph: 'zaï ma-tsé han-nou so-saï né' },
      { role: 'Infirmier', label: 'Infirmier', fr: 'Il va serrer un peu puis se relâcher. Posez le bras et ne bougez pas.', ha: 'Zai matse kadan sannan ya saki. Dora hannu kada ka motsa.', ph: 'zaï ma-tsé ka-dann san-nann ya sa-ki. do-ra han-nou ka-da ka mo-tsa' },
      { role: 'Infirmier', label: 'Infirmier', fr: 'Voilà, votre température est normale.', ha: 'To, zafin jikinka daidai ne.', ph: 'to, za-finn dji-kinn-ka daï-daï né' },
    ],
    usageContext:
      'La pesée systématique des enfants et des femmes enceintes nécessite souvent de rassurer la maman sur le bon fonctionnement de la balance avant la mesure.',
    extraExercises: [
      {
        id: 'n4-l5-e4',
        type: 'comprehension_dialogue',
        prompt: 'Lisez l’extrait et répondez : quelle consigne assure une bonne prise de tension ?',
        instruction: 'Appuyez-vous sur les répliques ci-dessous.',
        dialogueContext: [
          { speaker: 'Infirmier', text: 'Zai matse kadan sannan ya saki. Dora hannu kada ka motsa.' },
          { speaker: 'Patient', text: 'To, zan yi shiru.' },
        ],
        options: [
          'Poser le bras et rester immobile sans parler',
          'Marcher dans le couloir',
          'Boire de l’eau chaude immédiatement',
          'Lever le bras au-dessus de la tête',
        ],
        correctAnswer: 0,
        explanation: '« Dora hannu kada ka motsa » signifie poser le bras et ne pas bouger.',
      },
    ],
    summary: [
      '« Auna » : mesurer / prendre (une constante).',
      '« Zafin jiki » : température corporelle.',
      '« Kada ka motsa » : ne bougez pas.',
      '« Daidai ne » : c’est normal.',
    ],
    quiz: [
      { id: 'n4-l5-q1', domain: 'vocabulaire', prompt: 'Que signifie le verbe « auna » ?', options: ['Mesurer / peser', 'Dormir', 'Écrire', 'Marcher'], correctIndex: 0, explanation: '« Auna » est le verbe central pour les constantes vitales.' },
      { id: 'n4-l5-q2', domain: 'vocabulaire', prompt: 'Que signifie « nauyi » ?', options: ['Le poids', 'Le pouls', 'La taille', 'La vue'], correctIndex: 0, explanation: '« Nauyi » désigne le poids.' },
      { id: 'n4-l5-q3', domain: 'situation_pratique', prompt: 'Que dire pendant la mesure de tension ?', options: ['Kada ka motsa', 'Ka tashi da sauri', 'Ka yi tari', 'Ka ci abinci'], correctIndex: 0, explanation: 'L’immobilité et le silence évitent de fausser la tension.' },
      { id: 'n4-l5-q4', domain: 'traduction', prompt: 'Comment dire « C’est normal » ?', options: ['Daidai ne', 'Ba kyau', 'Zafi sosai', 'Babu'], correctIndex: 0, explanation: '« Daidai ne » indique une valeur normale ou correcte.' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 6,
    title: 'Examen des différentes régions corporelles',
    minutes: 20,
    image: IMG4,
    imageAlt: 'Médecin examinant l’abdomen et écoutant le cœur avec soin',
    objectives: [
      'Nommer et annoncer l’examen du cou, du thorax, de l’abdomen et des membres',
      'Demander si la palpation provoque une douleur',
      'Respecter la pudeur lors du dégagement de chaque zone',
    ],
    intro:
      'L’examen régional suit un ordre logique (tête/cou, thorax, abdomen, membres). Dire clairement quelle zone va être touchée rend l’examen serein.',
    explanations: [
      'Combinez « zan duba… » (je vais examiner…) avec la région : « wuya » (cou), « kirji » (poitrine), « ciki » (ventre), « kafafu » (jambes/pieds).',
      'Pendant la palpation abdominale, demandez régulièrement : « ya yi zafi a nan? » (est-ce que ça fait mal ici ?).',
      'Pour demander de relever un vêtement, privilégiez la politesse (« don Allah daga riga kadan »).',
    ],
    vocab: [
      { fr: 'Je vais examiner votre ventre', ha: 'Zan duba cikinka / cikinki', ph: 'zann dou-ba tchi-kinn-ka / ki' },
      { fr: 'Est-ce que ça fait mal ici ?', ha: 'Ya yi zafi a nan?', ph: 'ya yi za-fi a nann' },
      { fr: 'Le cou / la gorge', ha: 'Wuya / makogwaro', ph: 'wou-ya / ma-ko-gwa-ro' },
      { fr: 'La poitrine', ha: 'Kirji', ph: 'kir-dji' },
      { fr: 'Les jambes / les pieds', ha: 'Kafafu', ph: 'ka-fa-fou' },
      { fr: 'Montrez-moi où vous avez mal', ha: 'Nuna mini inda yake maka ciwo', ph: 'nou-na mi-ni inn-da ya-ké ma-ka tchi-wo' },
    ],
    examples: [
      { fr: 'Je vais palper doucement votre ventre, dites-moi si ça fait mal.', ha: 'Zan taba cikinka a hankali, ka gaya mini idan ya yi zafi.', ph: 'zann ta-ba tchi-kinn-ka a hann-ka-li, ka ga-ya mi-ni i-dann ya yi za-fi', ctx: 'Palpation abdominale' },
      { fr: 'Relevez un peu votre chemise s’il vous plaît.', ha: 'Don Allah daga rigarka kadan.', ph: 'donn al-la da-ga ri-gar-ka ka-dann', ctx: 'Respect de la pudeur' },
      { fr: 'Je vais vérifier vos jambes pour voir s’il y a un gonflement.', ha: 'Zan duba kafafunka don in ga ko sun kumbura.', ph: 'zann dou-ba ka-fa-foun-ka donn inn ga ko sounn koum-bou-ra', ctx: 'Recherche d’œdèmes' },
    ],
    dialogueTitle: 'Palpation abdominale et recherche d’œdèmes',
    dialogueSetting: 'Salle d’examen',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Maintenant je vais examiner votre ventre. Est-ce que ça fait mal ici ?', ha: 'Yanzu zan duba cikinka. Ya yi zafi a nan?', ph: 'yan-zou zann dou-ba tchi-kinn-ka. ya yi za-fi a nann' },
      { role: 'Patient', label: 'Patient', fr: 'Oui, un peu à droite.', ha: 'Eh, kadan a hannun dama.', ph: 'é, ka-dann a han-nounn da-ma' },
      { role: 'Soignant', label: 'Médecin', fr: 'Et ici en bas, ça fait mal ?', ha: 'Kuma nan kasa, ya yi zafi?', ph: 'kou-ma nann ka-sa, ya yi za-fi' },
      { role: 'Patient', label: 'Patient', fr: 'Non, ici ça va.', ha: 'A’a, nan daidai ne.', ph: 'a-a, nann daï-daï né' },
    ],
    usageContext:
      'Pour examiner une région intime ou le thorax d’une femme au Niger, ne découvrez que la zone strictement nécessaire et recouvrez-la immédiatement après.',
    summary: [
      '« Wuya » (cou), « kirji » (poitrine), « ciki » (ventre), « kafafu » (jambes/pieds).',
      '« Ya yi zafi a nan? » : est-ce que ça fait mal ici ?',
      '« Kumbura » : gonfler / enfler.',
      '« Hannun dama » (à droite) / « hannun hagu » (à gauche).',
    ],
    quiz: [
      { id: 'n4-l6-q1', domain: 'vocabulaire', prompt: 'Que signifie « Ya yi zafi a nan? » ?', options: ['Est-ce que ça fait mal ici ?', 'Où habitez-vous ?', 'Avez-vous faim ?', 'Dormez-vous bien ?'], correctIndex: 0, explanation: 'Question essentielle pendant toute palpation.' },
      { id: 'n4-l6-q2', domain: 'vocabulaire', prompt: 'Quel mot désigne le gonflement (œdème) ?', options: ['Kumbura', 'Sanyi', 'Zafi', 'Gajiya'], correctIndex: 0, explanation: '« Sun kumbura » signifie « ils/elles sont gonflé(e)s ».' },
      { id: 'n4-l6-q3', domain: 'traduction', prompt: 'Comment dire « à droite » ?', options: ['A hannun dama', 'A hannun hagu', 'A sama', 'A kasa'], correctIndex: 0, explanation: '« Dama » = droite, « hagu » = gauche.' },
      { id: 'n4-l6-q4', domain: 'situation_pratique', prompt: 'Quelle précaution de pudeur respecter ?', options: ['Découvrir uniquement la zone examinée', 'Tout découvrir dès l’entrée', 'Ne pas prévenir le patient', 'Examiner porte ouverte'], correctIndex: 0, explanation: 'Le respect strict de la pudeur est fondamental.' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 7,
    title: 'Donner des consignes simples pendant l’examen',
    minutes: 16,
    image: IMG4,
    imageAlt: 'Soignante mimant une respiration profonde à un patient attentif',
    objectives: [
      'Donner des instructions claires de respiration, de toux et de mouvement',
      'Employer des impératifs polis et faciles à comprendre',
      'Encourager le patient et confirmer la fin de chaque consigne',
    ],
    intro:
      'Pendant l’auscultation ou l’examen neurologique, le soignant doit donner des consignes brèves et immédiatement exécutables : respirer profondément, retenir sa respiration, tousser ou serrer la main.',
    explanations: [
      'Utilisez des phrases courtes accompagnées d’un geste démonstratif : le patient comprend beaucoup plus vite quand la parole et le geste s’accordent.',
      'Pour la respiration : « ja numfashi sosai » (inspirez fort), « rike numfashi » (retenez), « saki numfashi » (expirez).',
      'Terminez toujours par « madalla » (parfait / bravo) ou « ya yi kyau » (très bien) pour féliciter la coopération.',
    ],
    vocab: [
      { fr: 'Respirez profondément', ha: 'Ja numfashi sosai', ph: 'dja noum-fa-shi so-saï' },
      { fr: 'Retenez votre respiration', ha: 'Rike numfashi', ph: 'ri-ké noum-fa-shi' },
      { fr: 'Expirez / relâchez', ha: 'Saki numfashi', ph: 'sa-ki noum-fa-shi' },
      { fr: 'Toussez un peu', ha: 'Yi tari kadan', ph: 'yi ta-ri ka-dann' },
      { fr: 'Serrez ma main', ha: 'Matsa hannuna', ph: 'ma-tsa han-nou-na' },
      { fr: 'Très bien, merci', ha: 'Madalla, na gode', ph: 'ma-dal-la, na go-dé' },
    ],
    examples: [
      { fr: 'Inspirez profondément par la bouche, puis relâchez.', ha: 'Ja numfashi sosai ta baki, sannan ka saki.', ph: 'dja noum-fa-shi so-saï ta ba-ki, san-nann ka sa-ki', ctx: 'Auscultation pulmonaire' },
      { fr: 'Retenez votre souffle un court instant.', ha: 'Rike numfashi na dan lokaci.', ph: 'ri-ké noum-fa-shi na dann lo-ka-tchi', ctx: 'Auscultation cardiaque' },
      { fr: 'Tournez la tête vers la gauche.', ha: 'Juya kanka zuwa hagu.', ph: 'djou-ya kann-ka zou-wa ha-gou', ctx: 'Examen du cou' },
    ],
    dialogueTitle: 'Consignes pendant l’auscultation pulmonaire',
    dialogueSetting: 'Salle d’examen',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Quand je pose ceci sur votre dos, respirez profondément.', ha: 'Idan na dora wannan a bayanka, ja numfashi sosai.', ph: 'i-dann na do-ra wan-nann a ba-yann-ka, dja noum-fa-shi so-saï' },
      { role: 'Patient', label: 'Patient', fr: 'D’accord.', ha: 'To.', ph: 'to' },
      { role: 'Soignant', label: 'Médecin', fr: 'Encore une fois… retenez un peu… relâchez. Très bien !', ha: 'Sake wani lokaci… rike kadan… saki. Madalla!', ph: 'sa-ké wa-ni lo-ka-tchi… ri-ké ka-dann… sa-ki. ma-dal-la' },
      { role: 'Patient', label: 'Patient', fr: 'Merci docteur.', ha: 'Na gode likita.', ph: 'na go-dé li-ki-ta' },
    ],
    usageContext:
      'Pour les enfants ou les patients fatigués, faites une démonstration visuelle de l’inspiration profonde afin d’éviter toute hyperventilation ou incompréhension.',
    summary: [
      '« Ja numfashi sosai » : respirez profondément.',
      '« Rike numfashi » : retenez votre respiration.',
      '« Saki numfashi » : relâchez / expirez.',
      '« Madalla » : très bien / parfait.',
    ],
    quiz: [
      { id: 'n4-l7-q1', domain: 'vocabulaire', prompt: 'Comment demander de respirer profondément ?', options: ['Ja numfashi sosai', 'Rike numfashi', 'Yi bacci', 'Zauna nan'], correctIndex: 0, explanation: '« Ja » (tirer) + « numfashi » (souffle) + « sosai » (bien/profondément).' },
      { id: 'n4-l7-q2', domain: 'vocabulaire', prompt: 'Que signifie « Saki numfashi » ?', options: ['Expirez / relâchez le souffle', 'Retenez le souffle', 'Toussez', 'Buvez'], correctIndex: 0, explanation: '« Saki » veut dire relâcher.' },
      { id: 'n4-l7-q3', domain: 'traduction', prompt: 'Comment féliciter la bonne coopération ?', options: ['Madalla, na gode', 'Babu kyau', 'Tafi', 'Shiru'], correctIndex: 0, explanation: '« Madalla » signifie parfait / bravo.' },
      { id: 'n4-l7-q4', domain: 'dialogue', prompt: 'Que demande « Juya kanka zuwa hagu » ?', options: ['Tourner la tête à gauche', 'Lever la jambe droite', 'Ouvrir les yeux', 'Se rhabiller'], correctIndex: 0, explanation: '« Juya » (tourner), « kanka » (votre tête), « hagu » (gauche).' },
    ],
  }),

  buildLesson({
    level: 4,
    order: 8,
    title: 'Communiquer pendant un examen clinique complet',
    minutes: 22,
    image: IMG_CONSULT,
    imageAlt: 'Médecin concluant un examen clinique complet avec le patient',
    objectives: [
      'Enchaîner l’annonce, l’installation, les constantes et les consignes',
      'Expliquer simplement que l’examen est terminé et rhabiller le patient',
      'Donner une première restitution rassurante sans jargon inutile',
    ],
    intro:
      'Cette leçon de synthèse réunit toutes les expressions du niveau 4 pour conduire un examen clinique fluide, respectueux et compréhensible du début à la fin.',
    explanations: [
      'Structure recommandée : (1) annoncer l’examen, (2) installer et rassurer, (3) prendre les constantes, (4) examiner par régions avec consignes, (5) conclure et permettre au patient de se rhabiller.',
      'Marquez clairement la fin : « na gama dubawa » (j’ai fini l’examen) et invitez à se rhabiller calmement (« za ka iya sanya rigarka »).',
      'Annoncez ensuite la suite : explication du résultat, prescription ou examens complémentaires.',
    ],
    vocab: [
      { fr: 'J’ai terminé l’examen', ha: 'Na gama dubawa', ph: 'na ga-ma dou-ba-wa' },
      { fr: 'Vous pouvez vous rhabiller', ha: 'Za ka / ki iya sanya tufafinka / ki', ph: 'za ka / ki i-ya san-ya tou-fa-finn-ka / ki' },
      { fr: 'Asseyez-vous pour qu’on discute', ha: 'Zauna mu yi magana', ph: 'zao-na mou yi ma-ga-na' },
      { fr: 'Ce n’est pas grave, ne vous inquiétez pas', ha: 'Ba abin tsoro ba ne, kada ka damu', ph: 'ba a-binn tso-ro ba né, ka-da ka da-mou' },
      { fr: 'Nous allons faire une analyse', ha: 'Za mu yi gwaji', ph: 'za mou yi gwa-dji' },
      { fr: 'Avez-vous des questions ?', ha: 'Kana / Kina da tambaya?', ph: 'ka-na / ki-na da tam-ba-ya' },
    ],
    examples: [
      { fr: 'J’ai terminé l’examen, vous pouvez vous rhabiller doucement.', ha: 'Na gama dubawa, za ka iya sanya tufafinka a hankali.', ph: 'na ga-ma dou-ba-wa, za ka i-ya san-ya tou-fa-finn-ka a hann-ka-li', ctx: 'Fin de l’examen' },
      { fr: 'Nous allons faire un test pour confirmer.', ha: 'Za mu yi gwaji don mu tabbatar.', ph: 'za mou yi gwa-dji donn mou tab-ba-tar', ctx: 'Orientation diagnostique' },
      { fr: 'Asseyez-vous maintenant, je vais vous expliquer.', ha: 'Zauna yanzu, zan yi maka bayani.', ph: 'zao-na yan-zou, zann yi ma-ka ba-ya-ni', ctx: 'Restitution' },
    ],
    dialogueTitle: 'Enchaînement complet d’un examen au cabinet',
    dialogueSetting: 'Salle de consultation',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Allongez-vous s’il vous plaît, je vais examiner votre poitrine et votre ventre.', ha: 'Don Allah kwanta, zan duba kirjinka da cikinka.', ph: 'donn al-la kwan-ta, zann dou-ba kir-djin-ka da tchi-kinn-ka' },
      { role: 'Soignant', label: 'Médecin', fr: 'Respirez profondément… très bien. Est-ce que ça fait mal ici ?', ha: 'Ja numfashi sosai… madalla. Ya yi zafi a nan?', ph: 'dja noum-fa-shi so-saï… ma-dal-la. ya yi za-fi a nann' },
      { role: 'Patient', label: 'Patient', fr: 'Non, aucune douleur.', ha: 'A’a, babu zafi.', ph: 'a-a, ba-bou za-fi' },
      { role: 'Soignant', label: 'Médecin', fr: 'J’ai terminé. Rhabillez-vous et asseyez-vous pour qu’on discute.', ha: 'Na gama dubawa. Sanya tufafinka ka zauna mu yi magana.', ph: 'na ga-ma dou-ba-wa. san-ya tou-fa-finn-ka ka zao-na mou yi ma-ga-na' },
    ],
    usageContext:
      'Une conclusion claire évite que le patient parte confus ou sans oser poser ses questions. Laissez toujours un silence accueillant après « Kana da tambaya? ».',
    summary: [
      'Enchaîner annonce → installation → constantes → examen → conclusion.',
      '« Na gama dubawa » : j’ai terminé l’examen.',
      '« Za mu yi gwaji » : nous allons faire un examen/test.',
      '« Kana / Kina da tambaya? » : avez-vous des questions ?',
    ],
    quiz: [
      { id: 'n4-l8-q1', domain: 'vocabulaire', prompt: 'Comment annoncer que l’examen est terminé ?', options: ['Na gama dubawa', 'Zan fara yanzu', 'Ka kwanta', 'Ina ciwon'], correctIndex: 0, explanation: '« Na gama » = j’ai fini.' },
      { id: 'n4-l8-q2', domain: 'vocabulaire', prompt: 'Que signifie « Za mu yi gwaji » ?', options: ['Nous allons faire une analyse / un test', 'Vous pouvez rentrer', 'Attendez dehors', 'Prenez ce comprimé'], correctIndex: 0, explanation: '« Gwaji » signifie test, examen de laboratoire ou vérification.' },
      { id: 'n4-l8-q3', domain: 'situation_pratique', prompt: 'Comment clôturer avec respect après l’examen ?', options: ['Inviter à se rhabiller puis demander s’il a des questions', 'Sortir sans rien dire', 'Renvoyer immédiatement', 'Refuser toute question'], correctIndex: 0, explanation: 'Le confort et la place laissée aux questions renforcent l’alliance thérapeutique.' },
      { id: 'n4-l8-q4', domain: 'traduction', prompt: 'Que veut dire « Kana da tambaya? » ?', options: ['Avez-vous des questions ?', 'Avez-vous faim ?', 'Où avez-vous mal ?', 'Quel âge avez-vous ?'], correctIndex: 0, explanation: '« Tambaya » désigne la question.' },
    ],
  }),
];
