import { LEVEL_ILLUSTRATIONS } from '../../constants/curriculum';
import type { LessonContent } from '../../types/models';
import { buildLesson } from './helpers';

const IMG5 = LEVEL_ILLUSTRATIONS[5];

export const LEVEL_5_LESSONS: LessonContent[] = [
  buildLesson({
    level: 5,
    order: 1,
    title: 'Communication avec un patient anxieux',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Soignante rassurant avec douceur une patiente inquiète',
    objectives: [
      'Reconnaître et valider l’inquiétude d’un patient en haoussa nigérien',
      'Employer des paroles apaisantes et posées',
      'Proposer un rythme lent et encourager la respiration calme',
    ],
    intro:
      'La peur de la maladie, du diagnostic ou de l’hôpital est fréquente. Parler calmement dans la langue du patient réduit immédiatement le stress et améliore la compréhension.',
    explanations: [
      'Ne minimisez pas l’émotion avec brusquerie : commencez par reconnaître son ressenti (« na fahimci damuwarka », je comprends votre inquiétude).',
      'Assurez une présence bienveillante (« muna tare da kai », nous sommes avec vous).',
      'Parlez plus lentement et laissez des pauses pour que le patient puisse s’exprimer.',
    ],
    vocab: [
      { fr: 'N’ayez pas peur', ha: 'Kada ka / ki ji tsoro', ph: 'ka-da ka / ki dji tso-ro' },
      { fr: 'Je comprends votre inquiétude', ha: 'Na fahimci damuwarka / damuwarki', ph: 'na fa-him-tchi da-mou-war-ka / ki' },
      { fr: 'Nous sommes là pour vous aider', ha: 'Muna nan don mu taimake ka / ki', ph: 'mou-na nann donn mou taï-ma-ké ka / ki' },
      { fr: 'Calmez-vous / respirez doucement', ha: 'Ka / Ki kwantar da hankali', ph: 'ka / ki kwan-tar da hann-ka-li' },
      { fr: 'Parlez-moi sans vous presser', ha: 'Yi magana a hankali babu gaggawa', ph: 'yi ma-ga-na a hann-ka-li ba-bou gag-ga-wa' },
      { fr: 'Tout va bien se passer (si Dieu le veut)', ha: 'In sha Allah za a dace', ph: 'inn sha al-la za a da-tché' },
    ],
    examples: [
      { fr: 'Je comprends que vous soyez inquiet, nous allons regarder cela ensemble.', ha: 'Na fahimci damuwarka, za mu duba tare.', ph: 'na fa-him-tchi da-mou-war-ka, za mou dou-ba ta-ré', ctx: 'Validation émotionnelle' },
      { fr: 'Calmez-vous, je vous explique tout étape par étape.', ha: 'Kwantar da hankali, zan yi maka bayani mataki-mataki.', ph: 'kwan-tar da hann-ka-li, zann yi ma-ka ba-ya-ni ma-ta-ki ma-ta-ki', ctx: 'Apaisement' },
      { fr: 'Nous sommes là pour prendre soin de vous.', ha: 'Muna nan don mu kula da kai.', ph: 'mou-na nann donn mou kou-la da kaï', ctx: 'Alliance thérapeutique' },
    ],
    dialogueTitle: 'Apaiser une patiente avant un prélèvement',
    dialogueSetting: 'Salle de soins',
    turns: [
      { role: 'Patient', label: 'Patiente', fr: 'Docteur, j’ai très peur des piqûres.', ha: 'Likita, ina tsoron allura sosai.', ph: 'li-ki-ta, i-na tso-ronn al-lou-ra so-saï' },
      { role: 'Soignant', label: 'Infirmière', fr: 'Je comprends votre inquiétude. Ne vous pressez pas, respirez doucement.', ha: 'Na fahimci damuwarki. Ki yi a hankali, ki ja numfashi.', ph: 'na fa-him-tchi da-mou-war-ki. ki yi a hann-ka-li, ki dja noum-fa-shi' },
      { role: 'Soignant', label: 'Infirmière', fr: 'Nous sommes avec vous, ça sera très rapide.', ha: 'Muna tare da ke, ba zai dauki lokaci ba.', ph: 'mou-na ta-ré da ké, ba zaï dao-ki lo-ka-tchi ba' },
      { role: 'Patient', label: 'Patiente', fr: 'Merci, je me sens un peu mieux.', ha: 'Na gode, na dan ji dadi.', ph: 'na go-dé, na dann dji da-di' },
    ],
    usageContext:
      'Au Niger, des expressions culturelles de confiance et de sérénité telles que « kwantar da hankali » et le respect des croyances du patient apaisent durablement l’anxiété.',
    extraExercises: [
      {
        id: 'n5-l1-e4',
        type: 'vocabulaire_approprie',
        prompt: 'Quelle phrase convient le mieux à un patient très anxieux ?',
        instruction: 'Sélectionnez la formulation empathique.',
        options: [
          'Na fahimci damuwarka, muna nan don mu taimake ka.',
          'Ka daina kuka da sauri.',
          'Ba ni da lokaci yanzu.',
          'Wannan ba komai ba ne, tafi.',
        ],
        correctAnswer: 0,
        explanation: 'Reconnaître l’inquiétude et rappeler sa disponibilité rassure immédiatement.',
      },
    ],
    summary: [
      '« Kada ka / ki ji tsoro » : n’ayez pas peur.',
      '« Kwantar da hankali » : calmez-vous / apaisez votre esprit.',
      '« Na fahimci damuwarka » : je comprends votre inquiétude.',
      '« Muna nan don mu taimake ka » : nous sommes là pour vous aider.',
    ],
    quiz: [
      { id: 'n5-l1-q1', domain: 'vocabulaire', prompt: 'Que signifie « kwantar da hankali » ?', options: ['Calmez-vous / rassurez-vous', 'Levez-vous vite', 'Parlez plus fort', 'Attendez dehors'], correctIndex: 0, explanation: 'Expression centrale pour apaiser un patient inquiet.' },
      { id: 'n5-l1-q2', domain: 'vocabulaire', prompt: 'Que veut dire « tsoro » ?', options: ['La peur', 'La joie', 'La fatigue', 'La faim'], correctIndex: 0, explanation: '« Tsoro » signifie la peur.' },
      { id: 'n5-l1-q3', domain: 'dialogue', prompt: '« Na fahimci damuwarki » exprime…', options: ['La compréhension de son inquiétude', 'Une colère', 'Un refus de soin', 'Une ordonnance'], correctIndex: 0, explanation: '« Fahimci » = comprendre, « damuwa » = souci/inquiétude.' },
      { id: 'n5-l1-q4', domain: 'situation_pratique', prompt: 'Que faire face à un patient très tendu ?', options: ['Ralentir le débit et expliquer étape par étape', 'Parler très vite', 'Ignorer ses craintes', 'Élever la voix'], correctIndex: 0, explanation: 'Le calme et la clarté apaisent le stress.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 2,
    title: 'Communication avec une personne âgée',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Médecin écoutant avec grand respect une patiente âgée au Niger',
    objectives: [
      'Utiliser les marques de respect appropriées envers les aînés',
      'Adapter le débit, le volume et la clarté des questions',
      'Vérifier la compréhension des conseils sans infantiliser',
    ],
    intro:
      'En contexte nigérien, le respect dû aux aînés (« Baba », « Mama », « Malam ») conditionne la confiance et la réussite de toute la consultation.',
    explanations: [
      'Privilégiez des titres respectueux adaptés à l’âge : « Baba » pour un homme âgé, « Mama » ou « Hajiya » (si pertinent) pour une femme âgée.',
      'Parlez distinctement, face au patient, une seule question à la fois (« daya bayan daya »).',
      'Faites confirmer poliment la bonne compréhension : « kun ji ni sosai? » (m’entendez-vous bien ?).',
    ],
    vocab: [
      { fr: 'Papa / Monsieur (respectueux)', ha: 'Baba', ph: 'ba-ba' },
      { fr: 'Maman / Madame (respectueux)', ha: 'Mama', ph: 'ma-ma' },
      { fr: 'M’entendez-vous bien ?', ha: 'Kuna ji na sosai?', ph: 'kou-na dji na so-saï', note: 'Vouvoiement respectueux « kuna »' },
      { fr: 'Je vais parler lentement', ha: 'Zan yi magana a hankali', ph: 'zann yi ma-ga-na a hann-ka-li' },
      { fr: 'Voulez-vous que je répète ?', ha: 'Kuna son in sake maimaitawa?', ph: 'kou-na sonn inn sa-ké maï-maï-ta-wa' },
      { fr: 'Asseyez-vous confortablement', ha: 'Ku zauna da kyau', ph: 'kou zao-na da kyao' },
    ],
    examples: [
      { fr: 'Bonjour Papa, m’entendez-vous bien ?', ha: 'Barka da yini Baba, kuna ji na sosai?', ph: 'bar-ka da yi-ni ba-ba, kou-na dji na so-saï', ctx: 'Accueil d’un aîné' },
      { fr: 'Maman, je vais répéter doucement pour que ce soit clair.', ha: 'Mama, zan sake maimaitawa a hankali don ya zama bayyananne.', ph: 'ma-ma, zann sa-ké maï-maï-ta-wa a hann-ka-li donn ya za-ma bay-ya-nan-né', ctx: 'Explication du traitement' },
      { fr: 'Ne vous pressez pas pour répondre.', ha: 'Kada ku yi gaggawa wajen amsawa.', ph: 'ka-da kou yi gag-ga-wa wa-djenn am-sa-wa', ctx: 'Temps d’écoute' },
    ],
    dialogueTitle: 'Consultation respectueuse d’une patiente âgée',
    dialogueSetting: 'Centre de santé',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Bonjour Maman, asseyez-vous confortablement. M’entendez-vous bien ?', ha: 'Barka da yini Mama, ku zauna da kyau. Kuna ji na sosai?', ph: 'bar-ka da yi-ni ma-ma, kou zao-na da kyao. kou-na dji na so-saï' },
      { role: 'Patient', label: 'Patiente âgée', fr: 'Oui mon enfant, je t’entends un peu mieux si tu parles lentement.', ha: 'Eh dana, ina jin ka sosai idan kana magana a hankali.', ph: 'é da-na, i-na djinn ka so-saï i-dann ka-na ma-ga-na a hann-ka-li' },
      { role: 'Soignant', label: 'Médecin', fr: 'D’accord, je vais parler doucement. Où avez-vous mal aujourd’hui ?', ha: 'To, zan yi magana a hankali. Ina ne yake muku ciwo yau?', ph: 'to, zann yi ma-ga-na a hann-ka-li. i-na né ya-ké mou-kou tchi-wo yao' },
      { role: 'Patient', label: 'Patiente âgée', fr: 'Ce sont mes genoux qui me font mal.', ha: 'Gwiwoyina ne suke mini ciwo.', ph: 'gwi-wo-yi-na né sou-ké mi-ni tchi-wo' },
    ],
    usageContext:
      'Même si un accompagnant est présent, adressez-vous directement à la personne âgée en premier : cela préserve sa dignité et sa place au cœur du soin.',
    summary: [
      'Utiliser « Baba » / « Mama » et la forme de politesse « ku / kuna ».',
      '« Kuna ji na sosai? » : m’entendez-vous bien ?',
      '« Maimaitawa » : répéter.',
      'Parler lentement, face au patient, une question à la fois.',
    ],
    quiz: [
      { id: 'n5-l2-q1', domain: 'vocabulaire', prompt: 'Comment demander respectueusement à un aîné s’il entend bien ?', options: ['Kuna ji na sosai?', 'Kana tafiya?', 'Me ya faru?', 'Bude baki'], correctIndex: 0, explanation: '« Kuna » est la marque de respect pluriel/politesse.' },
      { id: 'n5-l2-q2', domain: 'vocabulaire', prompt: 'Que signifie « maimaitawa » ?', options: ['Répéter', 'Partir', 'Oublier', 'Prescrire'], correctIndex: 0, explanation: '« Sake maimaitawa » = répéter de nouveau.' },
      { id: 'n5-l2-q3', domain: 'situation_pratique', prompt: 'En présence d’un accompagnant, à qui s’adresser d’abord ?', options: ['À la personne âgée elle-même', 'Uniquement à l’accompagnant', 'À un autre patient', 'À personne'], correctIndex: 0, explanation: 'La personne âgée reste l’interlocuteur principal.' },
      { id: 'n5-l2-q4', domain: 'dialogue', prompt: 'Quel terme respectueux désigne une femme âgée ?', options: ['Mama', 'Yaro', 'Likita', 'Gado'], correctIndex: 0, explanation: '« Mama » (ou « Hajiya » selon le contexte) marque le respect.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 3,
    title: 'Comprendre un patient qui s’exprime difficilement',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Médecin attentif écoutant patiemment un patient affaibli',
    objectives: [
      'Formuler des questions fermées simples (oui / non)',
      'Proposer au patient de montrer ou de hocher la tête',
      'Faire preuve de patience sans interrompre',
    ],
    intro:
      'Douleur intense, essoufflement, fatigue extrême ou trouble de la parole peuvent empêcher de longues réponses. Les questions fermées et les gestes facilitent l’échange.',
    explanations: [
      'Remplacez les questions ouvertes par des choix simples : « eh ko a’a » (oui ou non).',
      'Demandez au patient de montrer avec le doigt (« nuna da yatsa ») ou de répondre par signe de tête.',
      'Reformulez toujours ce que vous avez compris pour obtenir validation.',
    ],
    vocab: [
      { fr: 'Répondez juste par oui ou non', ha: 'Amsa da eh ko a’a kawai', ph: 'am-sa da é ko a-a ka-waï' },
      { fr: 'Montrez avec le doigt', ha: 'Nuna da yatsa', ph: 'nou-na da ya-tsa' },
      { fr: 'Faites signe de la tête', ha: 'Geda kai', ph: 'gé-da kaï', note: 'Terme à confirmer avec un locuteur natif du Niger' },
      { fr: 'Prenez votre temps', ha: 'Ka / Ki dauki lokacinka / ki', ph: 'ka / ki dao-ki lo-ka-tchi-n-ka / ki' },
      { fr: 'Est-ce que j’ai bien compris ?', ha: 'Shin na fahimta daidai?', ph: 'shinn na fa-him-ta daï-daï' },
      { fr: 'Est-ce ici ?', ha: 'A nan ne?', ph: 'a nann né' },
    ],
    examples: [
      { fr: 'Si vous êtes fatigué, répondez seulement par oui ou non.', ha: 'Idan ka gaji, ka amsa da eh ko a’a kawai.', ph: 'i-dann ka ga-dji, ka am-sa da é ko a-a ka-waï', ctx: 'Patient dyspnéique' },
      { fr: 'Montrez-moi avec votre doigt où ça fait le plus mal.', ha: 'Nuna mini da yatsa inda yafi zafi.', ph: 'nou-na mi-ni da ya-tsa inn-da ya-fi za-fi', ctx: 'Douleur aiguë' },
      { fr: 'Voulez-vous que je reformule ?', ha: 'Kana son in sake tambaya?', ph: 'ka-na sonn inn sa-ké tam-ba-ya', ctx: 'Vérification' },
    ],
    dialogueTitle: 'Évaluer un patient très essoufflé',
    dialogueSetting: 'Box d’examen',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Ne vous forcez pas à parler. Répondez juste par oui ou non.', ha: 'Kada ka takura kanka wajen magana. Amsa da eh ko a’a kawai.', ph: 'ka-da ka ta-kou-ra kann-ka wa-djenn ma-ga-na. am-sa da é ko a-a ka-waï' },
      { role: 'Soignant', label: 'Médecin', fr: 'Avez-vous mal dans la poitrine ?', ha: 'Kana jin ciwo a kirji?', ph: 'ka-na djinn tchi-wo a kir-dji' },
      { role: 'Patient', label: 'Patient', fr: 'Oui.', ha: 'Eh.', ph: 'é' },
      { role: 'Soignant', label: 'Médecin', fr: 'Montrez-moi avec le doigt où exactement.', ha: 'Nuna mini da yatsa inda yake daidai.', ph: 'nou-na mi-ni da ya-tsa inn-da ya-ké daï-daï' },
    ],
    usageContext:
      'La patience évite les erreurs de diagnostic dues à des réponses hâtives ou mal interprétées.',
    summary: [
      '« Amsa da eh ko a’a kawai » : répondre uniquement par oui ou non.',
      '« Nuna da yatsa » : montrer avec le doigt.',
      '« Shin na fahimta daidai? » : ai-je bien compris ?',
    ],
    quiz: [
      { id: 'n5-l3-q1', domain: 'vocabulaire', prompt: 'Que signifie « Nuna da yatsa » ?', options: ['Montrez avec le doigt', 'Respirez vite', 'Appelez la famille', 'Fermez la porte'], correctIndex: 0, explanation: '« Yatsa » désigne le doigt.' },
      { id: 'n5-l3-q2', domain: 'traduction', prompt: 'Comment vérifier sa compréhension ?', options: ['Shin na fahimta daidai?', 'Tafi gida', 'Ina sunanka?', 'Babu komai'], correctIndex: 0, explanation: 'Demander confirmation limite les malentendus.' },
      { id: 'n5-l3-q3', domain: 'situation_pratique', prompt: 'Face à un patient très essoufflé, privilégier…', options: ['Des questions fermées oui/non', 'De longs récits', 'Des questions multiples à la fois', 'Des termes techniques'], correctIndex: 0, explanation: 'Les questions courtes ménagent l’énergie du patient.' },
      { id: 'n5-l3-q4', domain: 'dialogue', prompt: 'Que veut dire « A nan ne? » ?', options: ['Est-ce ici ?', 'Qui est-ce ?', 'Quand ?', 'Combien ?'], correctIndex: 0, explanation: 'Question utile en pointant une zone.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 4,
    title: 'Gérer les incompréhensions linguistiques',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Soignant et patient clarifiant une expression avec bienveillance',
    objectives: [
      'Reconnaître ses propres limites linguistiques avec honnêteté',
      'Demander de répéter lentement ou d’expliquer avec d’autres mots',
      'Solliciter l’aide d’un collègue interprète si nécessaire',
    ],
    intro:
      'Même avec de bonnes bases, un soignant peut rencontrer une expression locale inhabituelle. Admettre qu’on n’a pas compris et clarifier évite toute erreur médicale grave.',
    explanations: [
      'Dire « ban gane ba, don Allah sake maimaitawa » (je n’ai pas compris, répétez s’il vous plaît) est un signe de rigueur professionnelle, jamais une faiblesse.',
      'Demander « me kake nufi da wannan? » (que voulez-vous dire par cela ?) clarifie les métaphores locales de douleur ou de symptômes.',
      'Si l’incompréhension persiste, proposez de faire venir un collègue haoussaphone : « zan kira abokin aikina ya taimaka mana ».',
    ],
    vocab: [
      { fr: 'Je n’ai pas bien compris', ha: 'Ban gane sosai ba', ph: 'bann ga-né so-saï ba' },
      { fr: 'Répétez lentement s’il vous plaît', ha: 'Don Allah sake maimaitawa a hankali', ph: 'donn al-la sa-ké maï-maï-ta-wa a hann-ka-li' },
      { fr: 'Que voulez-vous dire par là ?', ha: 'Me kake / kike nufi da haka?', ph: 'mé ka-ké / ki-ké nou-fi da ha-ka' },
      { fr: 'Pouvez-vous expliquer autrement ?', ha: 'Za ka / ki iya bayyana ta wata hanya?', ph: 'za ka / ki i-ya bay-ya-na ta wa-ta han-ya' },
      { fr: 'Je vais appeler un collègue pour aider', ha: 'Zan kira abokin aikina ya taimaka mana', ph: 'zann ki-ra a-bo-kinn aï-ki-na ya taï-ma-ka ma-na' },
      { fr: 'Maintenant c’est clair', ha: 'Yanzu na gane sosai', ph: 'yan-zou na ga-né so-saï' },
    ],
    examples: [
      { fr: 'Excusez-moi, je n’ai pas bien compris ce mot.', ha: 'Yi hakuri, ban gane wannan kalmar sosai ba.', ph: 'yi ha-kou-ri, bann ga-né wan-nann kal-mar so-saï ba', ctx: 'Demande de clarification' },
      { fr: 'Pouvez-vous répéter plus lentement ?', ha: 'Za ka iya sake fada a hankali?', ph: 'za ka i-ya sa-ké fa-da a hann-ka-li', ctx: 'Rythme de parole' },
      { fr: 'Je préfère demander de l’aide pour bien vous comprendre.', ha: 'Na fi son in nemi taimako don in fahimce ka sosai.', ph: 'na fi sonn inn né-mi taï-ma-ko donn inn fa-him-tché ka so-saï', ctx: 'Sécurité du patient' },
    ],
    dialogueTitle: 'Clarifier une expression régionale sans deviner',
    dialogueSetting: 'Consultation médicale',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Excusez-moi, je n’ai pas bien compris. Pouvez-vous répéter lentement ?', ha: 'Yi hakuri, ban gane sosai ba. Za ka iya maimaitawa a hankali?', ph: 'yi ha-kou-ri, bann ga-né so-saï ba. za ka i-ya maï-maï-ta-wa a hann-ka-li' },
      { role: 'Patient', label: 'Patient', fr: 'Je voulais dire que mon ventre brûle après le repas.', ha: 'Ina nufin cikina yana zafi kamar wuta bayan cin abinci.', ph: 'i-na nou-finn tchi-ki-na ya-na za-fi ka-mar wou-ta ba-yann tchinn a-binn-tchi' },
      { role: 'Soignant', label: 'Médecin', fr: 'Ah ! Maintenant j’ai bien compris. Merci d’avoir expliqué.', ha: 'To! Yanzu na gane sosai. Na gode da bayani.', ph: 'to! yan-zou na ga-né so-saï. na go-dé da ba-ya-ni' },
      { role: 'Patient', label: 'Patient', fr: 'Je vous en prie docteur.', ha: 'Ba komai likita.', ph: 'ba ko-maï li-ki-ta' },
    ],
    usageContext:
      'Les variantes dialectales entre régions du Niger (Maradi, Zinder, Tahoua, Dosso, Niamey…) existent : toujours demander plutôt que supposer.',
    extraExercises: [
      {
        id: 'n5-l4-e4',
        type: 'traduction',
        prompt: 'Comment dire « Je n’ai pas bien compris » ?',
        instruction: 'Saisissez la phrase en haoussa.',
        acceptedAnswers: ['ban gane sosai ba', 'ban gane ba'],
        explanation: '« Ban gane sosai ba » est clair, poli et honnête.',
      },
    ],
    summary: [
      '« Yi hakuri, ban gane sosai ba » : pardon, je n’ai pas bien compris.',
      '« Me kake nufi da haka? » : que voulez-vous dire par là ?',
      'Ne jamais deviner un symptôme en cas de doute linguistique.',
    ],
    quiz: [
      { id: 'n5-l4-q1', domain: 'vocabulaire', prompt: 'Que signifie « Ban gane ba » ?', options: ['Je n’ai pas compris', 'J’ai compris', 'Je suis fatigué', 'Je vais bien'], correctIndex: 0, explanation: '« Gane » = comprendre.' },
      { id: 'n5-l4-q2', domain: 'traduction', prompt: 'Comment demander ce que le patient veut dire ?', options: ['Me kake nufi da haka?', 'Ina gidanka?', 'Nawa ne?', 'Yaushe?'], correctIndex: 0, explanation: '« Nufi » signifie intention/sens.' },
      { id: 'n5-l4-q3', domain: 'situation_pratique', prompt: 'Si une expression reste incomprise, quelle est la meilleure action ?', options: ['Appeler un collègue pour aider à traduire', 'Deviner le diagnostic', 'Prescrire au hasard', 'Ne rien noter'], correctIndex: 0, explanation: 'La sécurité du patient passe par la vérification.' },
      { id: 'n5-l4-q4', domain: 'dialogue', prompt: 'Que veut dire « abokin aikina » ?', options: ['Mon collègue de travail', 'Mon frère', 'Mon médicament', 'Mon voisin'], correctIndex: 0, explanation: '« Abokin aiki » = compagnon de travail / collègue.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 5,
    title: 'Communication en situation d’urgence',
    minutes: 20,
    image: IMG5,
    imageAlt: 'Équipe médicale prenant en charge rapidement une urgence',
    objectives: [
      'Énoncer des ordres clairs, rapides et rassurants en urgence',
      'Repérer les signes de gravité immédiate',
      'Alerter et mobiliser efficacement l’équipe et la famille',
    ],
    intro:
      'En urgence vitale, chaque seconde compte. Le vocabulaire doit être bref, ferme mais respectueux, pour protéger le patient et éviter la panique.',
    explanations: [
      'Utilisez des verbes d’action directs : « kira likita » (appelez le médecin), « kawo » (apportez), « bude hanya » (dégagez le passage).',
      'Posez immédiatement les questions vitales : depuis quand ? a-t-il perdu connaissance ? a-t-il pris quelque chose ?',
      'Calmez la foule avec fermeté et politesse (« don Allah ku ba mu sarari », donnez-nous de l’espace).',
    ],
    vocab: [
      { fr: 'C’est une urgence', ha: 'Lamarin gaggawa ne', ph: 'la-ma-rinn gag-ga-wa né' },
      { fr: 'Appelez le médecin tout de suite', ha: 'Kira likita nan take', ph: 'ki-ra li-ki-ta nann ta-ké' },
      { fr: 'Faites de la place s’il vous plaît', ha: 'Don Allah ku ba mu sarari', ph: 'donn al-la kou ba mou sa-ra-ri' },
      { fr: 'A-t-il perdu connaissance ?', ha: 'Ya / Ta suma ne?', ph: 'ya / ta sou-ma né' },
      { fr: 'Depuis quand ?', ha: 'Tun yaushe?', ph: 'tounn yao-shé' },
      { fr: 'Restez avec nous / regardez-moi', ha: 'Kalle ni / ci gaba da magana da ni', ph: 'kal-lé ni / tchi ga-ba da ma-ga-na da ni' },
    ],
    examples: [
      { fr: 'C’est urgent, laissez passer la civière s’il vous plaît.', ha: 'Gaggawa ne, don Allah ku bude hanya.', ph: 'gag-ga-wa né, donn al-la kou bou-dé han-ya', ctx: 'Accès salle d’urgence' },
      { fr: 'A-t-il eu des convulsions ou perdu connaissance ?', ha: 'Ya yi suma ko jijjiga?', ph: 'ya yi sou-ma ko dji-dji-ga', ctx: 'Triage urgence' },
      { fr: 'Dites-moi vite ce qu’il s’est passé.', ha: 'Gaya mini da sauri me ya faru.', ph: 'ga-ya mi-ni da sao-ri mé ya fa-rou', ctx: 'Anamnèse rapide' },
    ],
    dialogueTitle: 'Arrivée d’un patient en détresse',
    dialogueSetting: 'Service des urgences',
    turns: [
      { role: 'Accompagnant', label: 'Accompagnant', fr: 'Docteur, aidez-nous, il s’est évanoui !', ha: 'Likita, ku taimake mu, ya suma!', ph: 'li-ki-ta, kou taï-ma-ké mou, ya sou-ma' },
      { role: 'Soignant', label: 'Médecin', fr: 'C’est une urgence. Faites de la place et posez-le ici.', ha: 'Gaggawa ne. Ku ba mu sarari ku kwantar da shi nan.', ph: 'gag-ga-wa né. kou ba mou sa-ra-ri kou kwan-tar da shi nann' },
      { role: 'Soignant', label: 'Médecin', fr: 'Depuis quand est-il comme ça ?', ha: 'Tun yaushe yake haka?', ph: 'tounn yao-shé ya-ké ha-ka' },
      { role: 'Accompagnant', label: 'Accompagnant', fr: 'Depuis dix minutes seulement.', ha: 'Tun minti goma kawai.', ph: 'tounn minn-ti go-ma ka-waï' },
    ],
    usageContext:
      'Aux urgences, plusieurs proches accompagnent souvent le patient. Demander calmement de laisser de l’espace permet une prise en charge rapide et respectueuse.',
    summary: [
      '« Gaggawa ne » : c’est une urgence.',
      '« Ku ba mu sarari » : faites-nous de la place.',
      '« Ya / Ta suma » : il/elle s’est évanoui(e).',
      '« Tun yaushe? » : depuis quand ?',
    ],
    quiz: [
      { id: 'n5-l5-q1', domain: 'vocabulaire', prompt: 'Que signifie « gaggawa » ?', options: ['Urgence / précipitation', 'Repos', 'Douceur', 'Silence'], correctIndex: 0, explanation: '« Lamarin gaggawa ne » = c’est une situation d’urgence.' },
      { id: 'n5-l5-q2', domain: 'vocabulaire', prompt: 'Que veut dire « Ya suma » ?', options: ['Il s’est évanoui', 'Il dort paisiblement', 'Il a faim', 'Il est parti'], correctIndex: 0, explanation: '« Suma » = perdre connaissance / s’évanouir.' },
      { id: 'n5-l5-q3', domain: 'traduction', prompt: 'Comment demander de la place autour du patient ?', options: ['Ku ba mu sarari', 'Ku zauna nan', 'Ku yi dariya', 'Ku rufe kofa'], correctIndex: 0, explanation: '« Sarari » signifie espace libre.' },
      { id: 'n5-l5-q4', domain: 'dialogue', prompt: 'Que signifie « nan take » ?', options: ['Tout de suite / immédiatement', 'Demain matin', 'Peut-être', 'L’an dernier'], correctIndex: 0, explanation: 'Marque l’immédiateté.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 6,
    title: 'Expliquer une orientation ou une référence médicale',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Médecin remettant un bulletin d’orientation à un patient et sa famille',
    objectives: [
      'Expliquer pourquoi le patient est orienté vers un hôpital ou un spécialiste',
      'Rassurer sur le fait qu’il s’agit d’une meilleure prise en charge',
      'Préciser les documents à emporter et le caractère urgent ou non',
    ],
    intro:
      'Le transfert d’un centre de santé intégré vers un hôpital de district ou régional génère souvent de la peur et des contraintes financières. L’expliquer clairement est crucial.',
    explanations: [
      'Clarifiez la raison : besoin d’un examen ou d’un équipement disponible à l’hôpital (« don samun kulawa mafi kyau »).',
      'Insistez sur l’importance d’emporter le carnet et la lettre de référence (« takardar turawa »).',
      'Précisez honnêtement le délai : tout de suite (« yanzu ») ou dès que possible (« da wuri »).',
    ],
    vocab: [
      { fr: 'Nous allons vous orienter vers l’hôpital', ha: 'Za mu tura ka / ki babban asibiti', ph: 'za mou tou-ra ka / ki bab-bann a-si-bi-ti' },
      { fr: 'La lettre de référence / transfert', ha: 'Takardar turawa', ph: 'ta-kar-dar tou-ra-wa' },
      { fr: 'Pour de meilleurs soins', ha: 'Don samun kulawa mafi kyau', ph: 'donn sa-mounn kou-la-wa ma-fi kyao' },
      { fr: 'Emportez votre carnet de santé', ha: 'Ku dauki littafin lafiyarku', ph: 'kou dao-ki lit-ta-finn la-fi-yar-kou' },
      { fr: 'Il faut y aller aujourd’hui', ha: 'Ya kamata ku je yau', ph: 'ya ka-ma-ta kou djé yao' },
      { fr: 'Ne tardez pas', ha: 'Kada ku yi jinkiri', ph: 'ka-da kou yi djinn-ki-ri' },
    ],
    examples: [
      { fr: 'Ici nous n’avons pas cet appareil, je vous oriente vers le grand hôpital.', ha: 'Bamu da wannan na’ura a nan, zan tura ka babban asibiti.', ph: 'ba-mou da wan-nann na-ou-ra a nann, zann tou-ra ka bab-bann a-si-bi-ti', ctx: 'Explication transparente' },
      { fr: 'Montrez cette lettre au médecin à votre arrivée.', ha: 'Ku nuna wannan takarda ga likita idan kun isa.', ph: 'kou nou-na wan-nann ta-kar-da ga li-ki-ta i-dann kounn i-sa', ctx: 'Continuité des soins' },
      { fr: 'Allez-y sans tarder pour éviter des complications.', ha: 'Ku je ba tare da jinkiri ba don kada matsala ta karu.', ph: 'kou djé ba ta-ré da djinn-ki-ri ba donn ka-da ma-tsa-la ta ka-rou', ctx: 'Prévention' },
    ],
    dialogueTitle: 'Organiser une référence médicale vers l’hôpital',
    dialogueSetting: 'Bureau de consultation',
    turns: [
      { role: 'Soignant', label: 'Médecin', fr: 'Pour vous soigner correctement, je vais vous orienter vers le grand hôpital.', ha: 'Don samun kulawa mafi kyau, zan tura ka babban asibiti.', ph: 'donn sa-mounn kou-la-wa ma-fi kyao, zann tou-ra ka bab-bann a-si-bi-ti' },
      { role: 'Patient', label: 'Patient', fr: 'Est-ce que c’est très grave docteur ?', ha: 'Shin abin yana da tsanani ne likita?', ph: 'shinn a-binn ya-na da tsa-na-ni né li-ki-ta' },
      { role: 'Soignant', label: 'Médecin', fr: 'Il faut surtout faire un examen qu’on n’a pas ici. Ne tardez pas.', ha: 'Musamman ana bukatar gwaji da ba mu da shi a nan. Kada ka yi jinkiri.', ph: 'mou-sam-mann a-na bou-ka-tar gwa-dji da ba mou da shi a nann. ka-da ka yi djinn-ki-ri' },
      { role: 'Soignant', label: 'Médecin', fr: 'Voici la lettre de référence, gardez-la avec votre carnet.', ha: 'Ga takardar turawa, ka ajiye ta tare da littafin lafiyarka.', ph: 'ga ta-kar-dar tou-ra-wa, ka a-dji-yé ta ta-ré da lit-ta-finn la-fi-yar-ka' },
    ],
    usageContext:
      'Assurez-vous que la famille a compris le lieu exact, la raison du transfert et les documents indispensables afin d’éviter toute perte de temps.',
    summary: [
      '« Tura babban asibiti » : orienter vers le grand hôpital.',
      '« Takardar turawa » : lettre de référence.',
      '« Littafin lafiya » : carnet de santé.',
      '« Kada ku yi jinkiri » : ne tardez pas.',
    ],
    quiz: [
      { id: 'n5-l6-q1', domain: 'vocabulaire', prompt: 'Que signifie « Takardar turawa » ?', options: ['La lettre de référence', 'L’ordonnance', 'La facture', 'Le carnet de vaccination'], correctIndex: 0, explanation: '« Takarda » (papier/lettre) + « turawa » (envoi/transfert).' },
      { id: 'n5-l6-q2', domain: 'vocabulaire', prompt: 'Que veut dire « kada ku yi jinkiri » ?', options: ['Ne tardez pas', 'Revenez l’année prochaine', 'Oubliez la lettre', 'Restez à la maison'], correctIndex: 0, explanation: '« Jinkiri » = retard / délai excessif.' },
      { id: 'n5-l6-q3', domain: 'traduction', prompt: 'Comment dire « de meilleurs soins » ?', options: ['Kulawa mafi kyau', 'Kudi mai yawa', 'Wuri mai nisa', 'Aiki mai wahala'], correctIndex: 0, explanation: '« Kulawa » = soin / attention.' },
      { id: 'n5-l6-q4', domain: 'situation_pratique', prompt: 'Quel document remettre obligatoirement pour un transfert ?', options: ['La lettre de référence et le carnet', 'Aucun document', 'Uniquement un ticket verbal', 'La carte de transport'], correctIndex: 0, explanation: 'Assure la continuité entre structures.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 7,
    title: 'Communiquer avec les accompagnants',
    minutes: 18,
    image: IMG5,
    imageAlt: 'Infirmier dialoguant calmement avec la famille d’une patiente',
    objectives: [
      'Impliquer positivement la famille sans effacer le patient',
      'Expliquer les consignes de surveillance à domicile aux proches',
      'Gérer calmement les interventions multiples lors de l’entretien',
    ],
    intro:
      'Au Niger, le patient est presque toujours entouré d’un ou plusieurs accompagnants. Bien canaliser leur soutien est une force majeure pour l’observance et la surveillance.',
    explanations: [
      'Remerciez d’abord l’accompagnant pour sa présence (« na gode da kuka kawo shi/ta »).',
      'Rappelez poliment de laisser le patient s’exprimer lui-même quand il le peut.',
      'Confiez des signes d’alerte simples à surveiller à la maison et indiquez quand revenir immédiatement.',
    ],
    vocab: [
      { fr: 'Merci de l’avoir accompagné(e)', ha: 'Na gode da kuka kawo shi / ta', ph: 'na go-dé da kou-ka ka-wo shi / ta' },
      { fr: 'Laissez-le/la répondre d’abord s’il vous plaît', ha: 'Don Allah ku bari ya / ta fara amsawa', ph: 'donn al-la kou ba-ri ya / ta fa-ra am-sa-wa' },
      { fr: 'Qui l’accompagne ?', ha: 'Wane ne yake tare da shi / ta?', ph: 'wa-né né ya-ké ta-ré da shi / ta' },
      { fr: 'Surveillez bien à la maison', ha: 'Ku kula da kyau a gida', ph: 'kou kou-la da kyao a gi-da' },
      { fr: 'Si la fièvre augmente, revenez vite', ha: 'Idan zafin jiki ya karu, ku dawo nan take', ph: 'i-dann za-finn dji-ki ya ka-rou, kou da-wo nann ta-ké' },
      { fr: 'Avez-vous compris les consignes ?', ha: 'Kun fahimci bayanin?', ph: 'kounn fa-him-tchi ba-ya-ninn' },
    ],
    examples: [
      { fr: 'Merci pour votre aide. Pourriez-vous le laisser répondre d’abord ?', ha: 'Na gode da taimakonku. Don Allah ku bari ya fara amsawa.', ph: 'na go-dé da taï-ma-konn-kou. donn al-la kou ba-ri ya fa-ra am-sa-wa', ctx: 'Écoute du patient' },
      { fr: 'Donnez-lui beaucoup d’eau propre à boire.', ha: 'Ku ba shi ruwa mai tsafta mai yawa ya sha.', ph: 'kou ba shi rou-wa maï tsa-fta maï ya-wa ya sha', ctx: 'Consigne à domicile' },
      { fr: 'Si son état s’aggrave cette nuit, ramenez-le immédiatement.', ha: 'Idan yanayinsa ya tsananta da daddare, ku dawo da shi nan take.', ph: 'i-dann ya-na-yinn-sa ya tsa-nan-ta da dad-da-ré, kou da-wo da shi nann ta-ké', ctx: 'Signe d’alerte' },
    ],
    dialogueTitle: 'Briefing de sortie avec la fille d’une patiente',
    dialogueSetting: 'Salle de soins',
    turns: [
      { role: 'Soignant', label: 'Infirmier', fr: 'Merci d’avoir accompagné votre maman.', ha: 'Na gode da kuka kawo mahaifiyarku.', ph: 'na go-dé da kou-ka ka-wo ma-haï-fi-yar-kou' },
      { role: 'Accompagnant', label: 'Fille', fr: 'Merci docteur, que devons-nous surveiller à la maison ?', ha: 'Na gode likita, me za mu kula da shi a gida?', ph: 'na go-dé li-ki-ta, mé za mou kou-la da shi a gi-da' },
      { role: 'Soignant', label: 'Infirmier', fr: 'Veillez à son repos et à son hydratation. Si la fièvre revient fort, revenez vite.', ha: 'Ku kula da hutunta da shan ruwa. Idan zafin jiki ya karu, ku dawo nan take.', ph: 'kou kou-la da hou-tounn-ta da shann rou-wa. i-dann za-finn dji-ki ya ka-rou, kou da-wo nann ta-ké' },
      { role: 'Accompagnant', label: 'Fille', fr: 'Nous avons bien compris.', ha: 'Mun fahimta sosai.', ph: 'mounn fa-him-ta so-saï' },
    ],
    usageContext:
      'En respectant la hiérarchie familiale nigérienne tout en protégeant la confidentialité du patient, vous évitez les conflits et favorisez un suivi exemplaire.',
    summary: [
      'Remercier l’accompagnant et préciser son rôle de soutien.',
      '« Ku bari ya / ta fara amsawa » : laissez-le/la répondre d’abord.',
      'Donner des signes d’alerte clairs pour le retour au centre.',
    ],
    quiz: [
      { id: 'n5-l7-q1', domain: 'dialogue', prompt: 'Que demande poliment « Ku bari ya fara amsawa » ?', options: ['Laissez-le répondre d’abord', 'Quittez la salle', 'Payez la consultation', 'Donnez-lui à manger'], correctIndex: 0, explanation: 'Préserve la parole directe du patient.' },
      { id: 'n5-l7-q2', domain: 'vocabulaire', prompt: 'Que signifie « ruwa mai tsafta » ?', options: ['De l’eau propre', 'De l’eau froide', 'De l’eau sucrée', 'Un sirop'], correctIndex: 0, explanation: '« Tsafta » = propreté / hygiène.' },
      { id: 'n5-l7-q3', domain: 'situation_pratique', prompt: 'Que faut-il toujours expliquer aux accompagnants avant le départ ?', options: ['Les signes d’alerte qui imposent de revenir', 'Rien du tout', 'Le salaire du soignant', 'Les dossiers d’autres patients'], correctIndex: 0, explanation: 'Les consignes de surveillance protègent le patient à domicile.' },
      { id: 'n5-l7-q4', domain: 'traduction', prompt: 'Que veut dire « Kun fahimci bayanin? » ?', options: ['Avez-vous compris les explications ?', 'Qui êtes-vous ?', 'D’où venez-vous ?', 'Où dormez-vous ?'], correctIndex: 0, explanation: 'Permet la validation finale des consignes.' },
    ],
  }),

  buildLesson({
    level: 5,
    order: 8,
    title: 'Gérer les situations délicates avec respect et professionnalisme',
    minutes: 20,
    image: IMG5,
    imageAlt: 'Médecin restant calme et respectueux lors d’un échange délicat',
    objectives: [
      'Désamorcer la frustration, l’attente ou la colère par un ton respectueux',
      'Expliquer honnêtement une limite ou une attente sans s’énerver',
      'Préserver la confidentialité et la dignité dans les sujets sensibles',
    ],
    intro:
      'Attente prolongée, inquiétude financière, annonce délicate ou désaccord : le calme et le respect mutuel en haoussa nigérien transforment une tension en coopération.',
    explanations: [
      'Commencez toujours par « yi hakuri » (veuillez excuser / pardon) lorsque le patient a attendu ou est contrarié.',
      'Rassurez sur la confidentialité : « wannan sirri ne a tsakaninmu » (ceci reste confidentiel entre nous).',
      'Gardez un ton bas et posé : ne répondez jamais à l’agacement par l’agacement.',
    ],
    vocab: [
      { fr: 'Veuillez nous excuser pour l’attente', ha: 'Yi hakuri da jira', ph: 'yi ha-kou-ri da dji-ra' },
      { fr: 'Je vous écoute avec respect', ha: 'Ina sauraronka da girmamawa', ph: 'i-na sao-ra-ronn-ka da gir-ma-ma-wa' },
      { fr: 'Ceci reste confidentiel entre nous', ha: 'Wannan sirri ne a tsakaninmu', ph: 'wan-nann sir-ri né a tsa-ka-ninn-mou' },
      { fr: 'Restons calmes pour trouver une solution', ha: 'Mu kwantar da hankali don mu nemo mafita', ph: 'mou kwan-tar da hann-ka-li donn mou né-mo ma-fi-ta' },
      { fr: 'Je comprends votre colère', ha: 'Na fahimci fushinka / fushinki', ph: 'na fa-him-tchi fou-shinn-ka / ki' },
      { fr: 'Merci pour votre patience', ha: 'Na gode da hakurinka / ki', ph: 'na go-dé da ha-kou-rinn-ka / ki' },
    ],
    examples: [
      { fr: 'Pardon pour la longue attente, merci pour votre patience.', ha: 'Yi hakuri da dadewar jira, na gode da hakurinka.', ph: 'yi ha-kou-ri da da-dé-war dji-ra, na go-dé da ha-kou-rinn-ka', ctx: 'Salle d’attente chargée' },
      { fr: 'Ne craignez rien, ce que vous me dites reste secret.', ha: 'Kada ka ji tsoro, abin da ka gaya mini sirri ne.', ph: 'ka-da ka dji tso-ro, a-binn da ka ga-ya mi-ni sir-ri né', ctx: 'Secret médical' },
      { fr: 'Parlons calmement afin que je puisse bien vous aider.', ha: 'Mu yi magana a hankali don in taimake ka da kyau.', ph: 'mou yi ma-ga-na a hann-ka-li donn inn taï-ma-ké ka da kyao', ctx: 'Désescalade' },
    ],
    dialogueTitle: 'Gérer une longue attente avec tact',
    dialogueSetting: 'Couloir du centre de santé',
    turns: [
      { role: 'Patient', label: 'Patient', fr: 'J’attends depuis ce matin, personne ne m’appelle !', ha: 'Ina jira tun safe, ba wanda ya kira ni!', ph: 'i-na dji-ra tounn sa-fé, ba wann-da ya ki-ra ni' },
      { role: 'Soignant', label: 'Soignant', fr: 'Veuillez excuser cette attente, nous avions des urgences. Je comprends votre contrariété.', ha: 'Yi hakuri da jira, muna da gaggawa ne. Na fahimci damuwarka.', ph: 'yi ha-kou-ri da dji-ra, mou-na da gag-ga-wa né. na fa-him-tchi da-mou-war-ka' },
      { role: 'Soignant', label: 'Soignant', fr: 'Merci pour votre patience, c’est maintenant votre tour.', ha: 'Na gode da hakurinka, yanzu lokacinka ne.', ph: 'na go-dé da ha-kou-rinn-ka, yan-zou lo-ka-tchi-n-ka né' },
      { role: 'Patient', label: 'Patient', fr: 'D’accord, merci de m’avoir expliqué.', ha: 'To, na gode da bayani.', ph: 'to, na go-dé da ba-ya-ni' },
    ],
    usageContext:
      '« Hakuri » (patience, pardon, indulgence) est l’une des valeurs cardinales de la société nigérienne : l’employer avec sincérité apaise presque toutes les tensions.',
    summary: [
      '« Yi hakuri da jira » : excusez-nous pour l’attente.',
      '« Sirri ne » : c’est confidentiel (secret médical).',
      '« Girmamawa » : respect.',
      'Rester calme et orienté vers la solution (« mafita »).',
    ],
    quiz: [
      { id: 'n5-l8-q1', domain: 'vocabulaire', prompt: 'Que signifie « sirri ne » ?', options: ['C’est confidentiel / secret', 'C’est urgent', 'C’est gratuit', 'C’est terminé'], correctIndex: 0, explanation: 'Garantit le secret médical.' },
      { id: 'n5-l8-q2', domain: 'vocabulaire', prompt: 'Que veut dire « Yi hakuri da jira » ?', options: ['Excusez-nous pour l’attente', 'Asseyez-vous ici', 'Prenez ce médicament', 'Revenez demain'], correctIndex: 0, explanation: '« Jira » = l’attente.' },
      { id: 'n5-l8-q3', domain: 'situation_pratique', prompt: 'Comment réagir face à un patient en colère à cause de l’attente ?', options: ['S’excuser calmement et expliquer la raison', 'Crier plus fort que lui', 'L’ignorer complètement', 'Refuser de le soigner'], correctIndex: 0, explanation: 'La reconnaissance du délai désamorce rapidement la tension.' },
      { id: 'n5-l8-q4', domain: 'traduction', prompt: 'Que signifie « mafita » ?', options: ['Une solution / issue', 'Une douleur', 'Une maladie', 'Une ordonnance'], correctIndex: 0, explanation: '« Nemo mafita » = trouver une solution.' },
    ],
  }),
];
