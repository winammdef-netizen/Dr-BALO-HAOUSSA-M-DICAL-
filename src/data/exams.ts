import { CURRICULUM_LEVELS } from '../constants/curriculum';
import type { LevelExamDefinition, QuizQuestion } from '../types/models';
import { TO_VERIFY } from './lessons/helpers';

function q(
  id: string,
  domain: QuizQuestion['domain'],
  prompt: string,
  options: string[],
  correctIndex: number,
  explanation: string,
  context?: string,
): QuizQuestion {
  return {
    id,
    domain,
    prompt,
    options,
    correctIndex,
    explanation,
    context,
    validation: TO_VERIFY,
  };
}

export const DOMAIN_LABELS: Record<QuizQuestion['domain'], string> = {
  vocabulaire: 'Vocabulaire',
  traduction: 'Traduction',
  comprehension_orale: 'Compréhension orale',
  dialogue: 'Dialogue',
  situation_pratique: 'Situation pratique',
};

export const LEVEL_EXAMS: Record<number, LevelExamDefinition> = {
  1: {
    levelNumber: 1,
    title: 'Examen du Niveau 1 — Les bases du haoussa',
    description:
      'Évaluez votre maîtrise des sons, des tons, des salutations, des présentations, des questions simples, des nombres et du temps en haoussa nigérien.',
    illustrationUrl: CURRICULUM_LEVELS[0].illustrationUrl,
    defaultPassingScore: 14,
    defaultCoinReward: 100,
    durationMinutes: 15,
    questions: [
      q('ex1-1', 'vocabulaire', 'Quelle salutation utilise-t-on naturellement le matin en haoussa nigérien ?', ['Barka da safe', 'Barka da dare', 'Sai gobe', 'Na gode'], 0, '« Barka da safe » (ou « Ina kwana ») s’emploie le matin.'),
      q('ex1-2', 'traduction', 'Que signifie « Yaya sunanka? » adressé à un homme ?', ['Comment t’appelles-tu ?', 'D’où viens-tu ?', 'Quel âge as-tu ?', 'Comment vas-tu ?'], 0, '« Suna » désigne le nom, « -ka » le possessif masculin.'),
      q('ex1-3', 'comprehension_orale', 'Quelle consigne correspond à « Don Allah, sake maimaitawa » ?', ['Répétez s’il vous plaît', 'Asseyez-vous ici', 'Bonne nuit', 'Au revoir'], 0, '« Don Allah » marque la politesse et « maimaitawa » le fait de répéter.'),
      q('ex1-4', 'vocabulaire', 'Quelle série de nombres correspond à 1, 2, 3 ?', ['Daya, biyu, uku', 'Uku, biyar, shida', 'Hudu, biyar, bakwai', 'Takwas, tara, goma'], 0, '1 = daya, 2 = biyu, 3 = uku.'),
      q('ex1-5', 'dialogue', 'Si on vous dit « Na gode sosai », quelle réponse polie convient ?', ['Ba komai', 'Ina kwana', 'Sannu da aiki', 'Sunana Musa'], 0, '« Ba komai » signifie « de rien / il n’y a pas de quoi ».'),
      q('ex1-6', 'traduction', 'Comment dire « demain » en haoussa ?', ['Gobe', 'Jiya', 'Yau', 'Safe'], 0, '« Jiya » = hier, « yau » = aujourd’hui, « gobe » = demain.'),
      q('ex1-7', 'vocabulaire', 'Quel pronom interrogatif signifie « où ? » ?', ['Ina?', 'Yaushe?', 'Nawa?', 'Wa?'], 0, '« Ina? » interroge sur le lieu.'),
      q('ex1-8', 'comprehension_orale', 'En haoussa nigérien, pourquoi faut-il distinguer les voyelles longues et courtes ?', ['Parce qu’elles peuvent changer le sens du mot', 'Uniquement pour décorer l’écrit', 'Pour compter plus vite', 'Cela n’a aucun effet'], 0, 'La longueur vocalique et les tons modifient directement le sens.'),
      q('ex1-9', 'situation_pratique', 'Vous rencontrez une femme plus âgée que vous : quelle formule est adaptée ?', ['Barka da yini Mama', 'Tafi yanzu', 'Ka zauna', 'Ina kudi'], 0, '« Mama » et « Barka da yini » témoignent du respect dû aux aînés.'),
      q('ex1-10', 'dialogue', 'Que veut dire « Ban gane ba, yi magana a hankali » ?', ['Je n’ai pas compris, parlez lentement', 'J’ai très bien compris', 'Revenez demain soir', 'Voici mon nom'], 0, 'Expression clé de politesse pour mieux suivre une conversation.'),
    ],
  },
  2: {
    levelNumber: 2,
    title: 'Examen du Niveau 2 — Vocabulaire médical',
    description:
      'Vérifiez votre connaissance des parties du corps, organes, symptômes, douleurs, maladies courantes et termes liés aux traitements.',
    illustrationUrl: CURRICULUM_LEVELS[1].illustrationUrl,
    defaultPassingScore: 14,
    defaultCoinReward: 120,
    durationMinutes: 15,
    questions: [
      q('ex2-1', 'vocabulaire', 'Quel mot haoussa désigne la tête ?', ['Kai', 'Ciki', 'Kafa', 'Hannu'], 0, '« Kai » signifie la tête ; « ciwon kai » = mal de tête.'),
      q('ex2-2', 'vocabulaire', 'Quel organe est désigné par « zuciya » ?', ['Le cœur', 'Le poumon', 'Le foie', 'L’estomac'], 0, '« Zuciya » désigne le cœur.'),
      q('ex2-3', 'traduction', 'Comment traduire « fièvre » en haoussa nigérien ?', ['Zazzabi', 'Tari', 'Zawo', 'Amai'], 0, '« Zazzabi » désigne la fièvre.'),
      q('ex2-4', 'vocabulaire', 'Que signifie « Ina jin ciwon ciki » ?', ['J’ai mal au ventre', 'J’ai mal à la gorge', 'J’ai mal aux yeux', 'J’ai mal au dos'], 0, '« Ciki » = ventre / abdomen.'),
      q('ex2-5', 'vocabulaire', 'Quel terme correspond à « toux » ?', ['Tari', 'Sanyi', 'Zafi', 'Gajiya'], 0, '« Tari » signifie la toux.'),
      q('ex2-6', 'comprehension_orale', 'Que signifie « kwaya » dans le contexte d’un traitement ?', ['Un comprimé / gélule', 'Une piqûre', 'Un thermomètre', 'Une ordonnance'], 0, '« Kwaya » s’emploie couramment pour les comprimés.'),
      q('ex2-7', 'traduction', 'Quel mot désigne « l’hôpital / le centre de santé » ?', ['Asibiti', 'Gida', 'Kasuwa', 'Makaranta'], 0, '« Asibiti » est le terme usuel pour hôpital.'),
      q('ex2-8', 'dialogue', 'Si un patient dit « Ina amai da zawo », quels symptômes présente-t-il ?', ['Des vomissements et de la diarrhée', 'De la toux et un rhume', 'Des vertiges et de la fatigue', 'Une douleur articulaire'], 0, '« Amai » = vomissements, « zawo » = diarrhée.'),
      q('ex2-9', 'vocabulaire', 'Comment nomme-t-on « le médicament » en haoussa ?', ['Magani', 'Lafiya', 'Cuta', 'Gwaji'], 0, '« Magani » désigne le médicament ou le remède.'),
      q('ex2-10', 'situation_pratique', 'Un patient mentionne « likita » : de qui parle-t-il ?', ['Du médecin / soignant', 'Du pharmacien uniquement', 'Du voisin', 'Du malade'], 0, '« Likita » désigne couramment le médecin / personnel soignant.'),
    ],
  },
  3: {
    levelNumber: 3,
    title: 'Examen du Niveau 3 — Interrogatoire médical',
    description:
      'Testez votre capacité à conduire l’accueil, recueillir le motif, retracer la chronologie et explorer les antécédents médicaux.',
    illustrationUrl: CURRICULUM_LEVELS[2].illustrationUrl,
    defaultPassingScore: 14,
    defaultCoinReward: 140,
    durationMinutes: 18,
    questions: [
      q('ex3-1', 'dialogue', 'Quelle question ouvre naturellement le motif de consultation ?', ['Me ya kawo ka yau?', 'Ka gama magani?', 'Ka kwanta nan', 'Ina asibiti?'], 0, 'Signifie « Qu’est-ce qui vous amène aujourd’hui ? ».'),
      q('ex3-2', 'vocabulaire', 'Que demande « Tun yaushe yake yi maka ciwo? » ?', ['Depuis quand avez-vous mal ?', 'Où habitez-vous ?', 'Combien coûte le remède ?', 'Qui vous accompagne ?'], 0, '« Tun yaushe » = depuis quand.'),
      q('ex3-3', 'traduction', 'Comment demander « Avez-vous déjà pris un médicament ? » ?', ['Ka sha wani magani?', 'Ka ci abinci?', 'Ka yi bacci?', 'Ka tafi gida?'], 0, 'En haoussa, « boire/prendre » un médicament se dit « sha magani ».'),
      q('ex3-4', 'comprehension_orale', 'Si le patient répond « Tun kwana uku », depuis combien de temps a-t-il mal ?', ['Depuis trois jours', 'Depuis trois semaines', 'Depuis trois heures', 'Depuis trois mois'], 0, '« Kwana uku » = trois jours.'),
      q('ex3-5', 'vocabulaire', 'Que signifie « yana karuwa » ?', ['Ça s’aggrave / ça augmente', 'Ça diminue', 'Ça a disparu', 'Ça commence demain'], 0, '« Karuwa » indique l’augmentation / l’aggravation.'),
      q('ex3-6', 'situation_pratique', 'Quelle question explore les antécédents familiaux ?', ['Akwai wanda yake da irin wannan cuta a iyalinku?', 'Me ka ci jiya?', 'Ka zauna a nan', 'Ina ruwa?'], 0, '« Iyali » désigne la famille.'),
      q('ex3-7', 'vocabulaire', 'Que désigne « zazzabin cizon sauro » ?', ['Le paludisme', 'La toux sèche', 'Le diabète', 'L’hypertension'], 0, 'Littéralement « la fièvre due à la piqûre de moustique ».'),
      q('ex3-8', 'dialogue', 'Que veut dire « Akwai wani abu da yake damun ka ban da wannan? » ?', ['Y a-t-il autre chose qui vous gêne en dehors de cela ?', 'Combien d’enfants avez-vous ?', 'Avez-vous faim ?', 'Pouvez-vous partir ?'], 0, 'Permet de rechercher les signes associés.'),
      q('ex3-9', 'vocabulaire', 'Quel terme désigne les « habitudes de vie » comme fumer ?', ['Shan taba (tabagisme)', 'Hawan jini', 'Ciwon kai', 'Zawo'], 0, '« Kana shan taba? » = fumez-vous ?'),
      q('ex3-10', 'situation_pratique', 'À la fin de l’interrogatoire, quelle bonne pratique adopter ?', ['Résumer et vérifier qu’on a bien compris', 'Prescrire sans écouter', 'Ne pas noter les allergies', 'Couper la parole'], 0, 'La synthèse finale garantit la fiabilité de l’anamnèse.'),
    ],
  },
  4: {
    levelNumber: 4,
    title: 'Examen du Niveau 4 — Examen clinique',
    description:
      'Validez votre aisance à annoncer un examen, rassurer le patient, prendre les constantes et donner des consignes cliniques précises.',
    illustrationUrl: CURRICULUM_LEVELS[3].illustrationUrl,
    defaultPassingScore: 14,
    defaultCoinReward: 160,
    durationMinutes: 18,
    questions: [
      q('ex4-1', 'vocabulaire', 'Que signifie « Zan iya farawa? » ?', ['Puis-je commencer ?', 'Avez-vous terminé ?', 'Êtes-vous guéri ?', 'Où êtes-vous ?'], 0, 'Demande l’accord avant d’initier l’examen.'),
      q('ex4-2', 'traduction', 'Comment rassurer en disant « Cela ne fait pas mal » ?', ['Ba ya da zafi', 'Yana da zafi sosai', 'Ina da gajiya', 'Zan tafi'], 0, '« Ba ya da zafi » = ce n’est pas douloureux.'),
      q('ex4-3', 'situation_pratique', 'Avant une palpation abdominale, que demandez-vous ?', ['Ka kwanta a bayanka ka sake jiki', 'Ka yi gudu', 'Ka ci abinci', 'Ka yi ihu'], 0, 'Allonger sur le dos et relâcher le corps.'),
      q('ex4-4', 'vocabulaire', 'Que signifie « jiri » ?', ['Les vertiges', 'La fièvre', 'La toux', 'La douleur dorsale'], 0, 'Signe fonctionnel neurologique/cardiovasculaire fréquent.'),
      q('ex4-5', 'comprehension_orale', 'Si le soignant dit « Bude baki ka fito da harshe », que doit faire le patient ?', ['Ouvrir la bouche et tirer la langue', 'Fermer les yeux', 'Se lever', 'Tendre le bras'], 0, '« Baki » = bouche, « harshe » = langue.'),
      q('ex4-6', 'vocabulaire', 'Quel verbe désigne l’action de mesurer une constante ?', ['Auna', 'Rubuta', 'Rufe', 'Koma'], 0, 'Ex : « auna zafin jiki » (prendre la température).'),
      q('ex4-7', 'dialogue', 'Pendant la mesure de la tension artérielle, quelle consigne donner ?', ['Dora hannunka kada ka motsa', 'Yi tari sosai', 'Tashi tsaye da sauri', 'Yi magana da karfi'], 0, 'Le bras posé et l’immobilité garantissent une mesure fiable.'),
      q('ex4-8', 'vocabulaire', 'Que signifie « Ja numfashi sosai » ?', ['Respirez profondément', 'Retenez votre souffle', 'Expirez vite', 'Toussez fort'], 0, 'Consigne classique d’auscultation pulmonaire.'),
      q('ex4-9', 'traduction', 'Comment dire « Est-ce que ça fait mal ici ? » ?', ['Ya yi zafi a nan?', 'Ina gidan ka?', 'Ka ci abinci?', 'Yaya sunanka?'], 0, 'Question indispensable lors de la palpation.'),
      q('ex4-10', 'dialogue', 'Que veut dire « Na gama dubawa, kana da tambaya? » ?', ['J’ai fini l’examen, avez-vous des questions ?', 'L’examen va commencer', 'Revenez l’an prochain', 'Attendez dehors'], 0, 'Conclusion claire et respectueuse.'),
    ],
  },
  5: {
    levelNumber: 5,
    title: 'Examen du Niveau 5 — Situations particulières et difficiles',
    description:
      'Évaluez votre tact et votre efficacité auprès des patients anxieux, âgés, vulnérables, en urgence ou accompagnés de leur famille.',
    illustrationUrl: CURRICULUM_LEVELS[4].illustrationUrl,
    defaultPassingScore: 14,
    defaultCoinReward: 180,
    durationMinutes: 20,
    questions: [
      q('ex5-1', 'vocabulaire', 'Que signifie « Kwantar da hankali » ?', ['Calmez-vous / apaisez-vous', 'Sortez vite', 'Prenez ce comprimé', 'Faites silence'], 0, 'Formule clé face à l’anxiété.'),
      q('ex5-2', 'situation_pratique', 'Avec une personne âgée accompagnée, quelle attitude adopter ?', ['La saluer avec respect (Baba/Mama) et lui parler directement d’abord', 'Ignorer la personne âgée', 'Parler très vite', 'Refuser la présence de la famille'], 0, 'Respecte la dignité de l’aîné et la culture nigérienne.'),
      q('ex5-3', 'vocabulaire', 'Que signifie « Maimaitawa » ?', ['Répéter', 'Oublier', 'Commencer', 'Guérir'], 0, '« Sake maimaitawa » = répéter encore.'),
      q('ex5-4', 'dialogue', 'Un patient s’exprime difficilement à cause d’un essoufflement : que proposer ?', ['Amsa da eh ko a’a kawai', 'Racontez toute votre vie', 'Récitez vos anciens traitements', 'Parlez plus vite'], 0, 'Les questions fermées ménagent le patient.'),
      q('ex5-5', 'traduction', 'Comment dire honnêtement « Je n’ai pas bien compris » ?', ['Ban gane sosai ba', 'Na gane komai', 'Babu matsala', 'Na tafi'], 0, 'Reconnaître ses limites évite les erreurs médicales.'),
      q('ex5-6', 'vocabulaire', 'Que veut dire « Lamarin gaggawa ne » ?', ['C’est une urgence', 'Ce n’est rien', 'C’est gratuit', 'Revenez lundi'], 0, '« Gaggawa » = urgence.'),
      q('ex5-7', 'comprehension_orale', '« Ku ba mu sarari » aux urgences signifie…', ['Faites-nous de la place / dégagez l’espace', 'Appelez la police', 'Fermez la fenêtre', 'Apportez de la nourriture'], 0, 'Permet de sécuriser rapidement la prise en charge.'),
      q('ex5-8', 'vocabulaire', 'Qu’est-ce que la « takardar turawa » ?', ['La lettre de référence / transfert', 'L’ordonnance', 'La carte d’identité', 'Le reçu'], 0, 'Indispensable lors d’une orientation vers l’hôpital.'),
      q('ex5-9', 'dialogue', 'Quelle phrase garantit la confidentialité médicale ?', ['Wannan sirri ne a tsakaninmu', 'Kowa zai ji wannan', 'Zan fada wa kowa', 'Babu sirri'], 0, '« Sirri » = secret / confidentialité.'),
      q('ex5-10', 'situation_pratique', 'Face à un patient agacé par l’attente, quelle première réaction convient ?', ['Yi hakuri da jira, merci pour votre patience', 'Le gronder fermement', 'L’ignorer', 'Le renvoyer sans soin'], 0, '« Hakuri » apaise efficacement les tensions.'),
    ],
  },
  6: {
    levelNumber: 6,
    title: 'Examen du Niveau 6 — Pratique clinique intégrale',
    description:
      'Validation finale de la Phase 2 (seuil 15/20) : maîtrisez la conduite intégrale d’une consultation en haoussa nigérien du premier mot au départ.',
    illustrationUrl: CURRICULUM_LEVELS[5].illustrationUrl,
    defaultPassingScore: 15,
    defaultCoinReward: 200,
    durationMinutes: 25,
    questions: [
      q('ex6-1', 'dialogue', 'Quelle séquence reflète une consultation médicale complète ?', ['Accueil → Motif & histoire → Antécédents → Examen → Explication & suivi', 'Ordonnance → Accueil → Sortie', 'Examen → Sortie → Nom', 'Sortie → Interrogatoire'], 0, 'Enchaînement clinique rigoureux.'),
      q('ex6-2', 'vocabulaire', 'Que désigne « maganin gargajiya » ?', ['Un remède traditionnel', 'Un vaccin', 'Un comprimé', 'Une radiographie'], 0, 'À rechercher systématiquement sans jugement.'),
      q('ex6-3', 'vocabulaire', 'Que signifie « An taba yi maka tiyata? » ?', ['Avez-vous déjà été opéré ?', 'Avez-vous mangé ?', 'Êtes-vous marié ?', 'Faites-vous du sport ?'], 0, '« Tiyata » = intervention chirurgicale.'),
      q('ex6-4', 'vocabulaire', 'Que désigne « ciwon suga » ?', ['Le diabète', 'Le paludisme', 'La gastrite', 'L’asthme'], 0, 'Terme usuel pour le diabète.'),
      q('ex6-5', 'comprehension_orale', 'Si le patient dit « Ya zo farat daya », comment a débuté le symptôme ?', ['Brusquement / soudainement', 'Très lentement', 'Il y a deux ans', 'Pendant le sommeil'], 0, '« Farat daya » marque un début brutal.'),
      q('ex6-6', 'traduction', 'Que signifie « Ka sha kwaya daya safe da yamma na kwana biyar » ?', ['Un comprimé matin et soir pendant cinq jours', 'Deux comprimés le midi pendant trois jours', 'Un sirop le soir pendant une semaine', 'Une injection chaque matin'], 0, 'Posologie complète avec moment et durée.'),
      q('ex6-7', 'situation_pratique', 'À quoi sert la technique du « teach-back » en fin d’ordonnance ?', ['Demander au patient de répéter sa posologie pour vérifier sa compréhension', 'Faire payer plus vite', 'Éviter d’écrire l’ordonnance', 'Remplacer le médecin'], 0, 'Réduit fortement les erreurs de prise.'),
      q('ex6-8', 'dialogue', 'Comment refuser calmement une piqûre non indiquée ?', ['Valider son désir de guérir vite, expliquer que le comprimé suffit et fixer un suivi', 'Céder immédiatement', 'Le renvoyer sans explication', 'Se moquer de lui'], 0, 'Combine éthique médicale et bienveillance.'),
      q('ex6-9', 'vocabulaire', 'Que signifie « Ka gama duka maganin ko da ka ji sauki » ?', ['Terminez tout le médicament même si vous allez mieux', 'Arrêtez dès le premier jour', 'Partagez avec un ami', 'Gardez la moitié pour plus tard'], 0, 'Consigne cruciale d’observance.'),
      q('ex6-10', 'dialogue', 'Quelle formule culturelle clôture chaleureusement la consultation ?', ['Allah ya ba ka lafiya, ka dawo gobe idan da bukata', 'Tafi da sauri', 'Babu komai, rufe kofa', 'Kada ka sake dawowa'], 0, 'Allie suivi médical et vœu de guérison respectueux.'),
    ],
  },
};

export function getExamByLevel(levelNumber: number): LevelExamDefinition | undefined {
  return LEVEL_EXAMS[levelNumber];
}
