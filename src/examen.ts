// Banque de questions de l'examen. Aucune ne dépend d'un chiffre du règlement (jamais inventé).
// À chaque essai : 15 questions au hasard sur 20, choix mélangés. Réussite : 80 % (12 sur 15).

export type QuestionExamen = {
  type: 'choix' | 'situation'
  question: string
  bonne: string
  mauvaises: string[]
  explication: string
}

export const NB_QUESTIONS = 15
export const NOTE_PASSAGE = 80

export const BANQUE: QuestionExamen[] = [
  { type: 'choix', question: 'Qui remplit la feuille de match officielle ?',
    bonne: 'La marqueuse ou le marqueur.', mauvaises: ['L’aide-marqueuse ou l’aide-marqueur.', 'La chronométreuse ou le chronométreur.', 'L’entraîneuse ou l’entraîneur.'],
    explication: 'La marqueuse ou le marqueur remplit la feuille de match. C’est la feuille officielle du match.' },
  { type: 'choix', question: 'Qui s’occupe du tableau d’affichage ?',
    bonne: 'L’aide-marqueuse ou l’aide-marqueur.', mauvaises: ['La marqueuse ou le marqueur.', 'L’arbitre.', 'L’opératrice ou l’opérateur des 24 secondes.'],
    explication: 'L’aide-marqueuse ou l’aide-marqueur met le tableau à jour. Elle ou il aide aussi la marqueuse ou le marqueur.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Le no 5 de l’équipe visiteuse marque 3 points. Son équipe passe de 20 à 23 points. Que fais-tu dans le pointage cumulatif ?',
    bonne: 'J’écris 23 et je mets 5 sous le 23.', mauvaises: ['J’écris 3 sous le 5.', 'J’écris 20 et je mets 3 dessous.', 'Je ne fais rien.'],
    explication: 'Tu écris le nouveau pointage de l’équipe (23). Dessous, tu mets le numéro de la personne qui a marqué (5).' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. L’équipe locale a 31 points. Le no 10 réussit un lancer franc. Que fais-tu ?',
    bonne: 'J’écris 32 et je mets 10 sous le 32.', mauvaises: ['J’écris 33 et je mets 10 dessous.', 'J’écris 1 sous le 31.', 'J’attends la fin du quart.'],
    explication: 'Un lancer franc réussi vaut 1 point : 31 + 1 = 32, avec le no 10 dessous.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. L’arbitre siffle une faute contre le no 9 de l’équipe locale, au 3e quart. Où l’écris-tu ?',
    bonne: 'Dans la case du no 9 et dans les fautes d’équipe du 3e quart.', mauvaises: ['Seulement dans la case du no 9.', 'Seulement dans les fautes d’équipe.', 'Dans les fautes de l’équipe visiteuse.'],
    explication: 'Une faute compte pour la joueuse ou le joueur, et pour son équipe, dans le quart en cours.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. L’équipe locale demande un temps mort pendant la 2e demie. Que fais-tu ?',
    bonne: 'Je barre une case de temps mort de l’équipe locale, dans la 2e demie.', mauvaises: ['Je barre une case dans la 1re demie.', 'Je barre une case de l’équipe visiteuse.', 'Rien : la chronométreuse ou le chronométreur l’écrit.'],
    explication: 'Tu barres la case de la bonne équipe, dans la bonne demie.' },
  { type: 'situation', question: 'Tu es chronométreuse ou chronométreur. L’arbitre siffle. Que fais-tu ?',
    bonne: 'J’arrête le chronomètre tout de suite.', mauvaises: ['J’attends que le ballon sorte du terrain.', 'Je laisse tourner le chronomètre.', 'Je remets le chronomètre à zéro.'],
    explication: 'Le chronomètre s’arrête à chaque coup de sifflet de l’arbitre.' },
  { type: 'situation', question: 'Le tableau affiche 40-38, mais la feuille dit 40-36. Lequel compte ?',
    bonne: 'La feuille de match : on vérifie et on prévient l’arbitre.', mauvaises: ['Le tableau d’affichage.', 'Le plus gros pointage.', 'Celui que l’entraîneuse ou l’entraîneur choisit.'],
    explication: 'La feuille de match est la feuille officielle. Cherche l’erreur dans le pointage cumulatif. Ensuite, l’arbitre décide.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Tu remarques que tu as donné 2 points au mauvais numéro. Que fais-tu ?',
    bonne: 'Je barre proprement, je corrige et je préviens l’arbitre.', mauvaises: ['J’efface sans rien dire.', 'Je laisse l’erreur.', 'Je recommence sur une nouvelle feuille.'],
    explication: 'Ne corrige jamais en cachette. Barre proprement et préviens l’arbitre.' },
  { type: 'situation', question: 'Tu es au chronomètre des tirs. Le no 8 intercepte le ballon : c’est maintenant son équipe qui l’a. Que fais-tu ?',
    bonne: 'Je remets le chronomètre des tirs au départ pour la nouvelle équipe.', mauvaises: ['Je laisse tourner le chronomètre des tirs.', 'J’arrête le chronomètre du match.', 'Je fais sonner la sirène.'],
    explication: 'Quand l’autre équipe prend le ballon, elle a droit à un nouveau temps pour tirer.' },
  { type: 'choix', question: 'Le chronomètre des tirs arrive à zéro avant un tir. Qui décide de la suite ?',
    bonne: 'L’arbitre.', mauvaises: ['L’opératrice ou l’opérateur des 24 secondes.', 'La marqueuse ou le marqueur.', 'L’entraîneuse ou l’entraîneur.'],
    explication: 'La sirène sonne, puis l’arbitre décide. À la table de marque, on ne décide pas.' },
  { type: 'choix', question: 'Tu es marqueuse ou marqueur. Avant le match, que vérifies-tu avec l’entraîneuse ou l’entraîneur de chaque équipe ?',
    bonne: 'La liste de l’équipe et les numéros de maillot.', mauvaises: ['La couleur des souliers.', 'Le pointage du dernier match.', 'La durée des temps morts.'],
    explication: 'Les noms et les numéros doivent être justes avant le début du match.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Une joueuse ou un joueur atteint le nombre maximum de fautes prévu par le règlement. Que fais-tu ?',
    bonne: 'Je préviens l’arbitre.', mauvaises: ['Je lui dis de sortir du match.', 'Je ne fais rien.', 'J’efface une faute.'],
    explication: 'Préviens l’arbitre. C’est l’arbitre qui décide de la suite.' },
  { type: 'situation', question: 'Tu es chronométreuse ou chronométreur. Le temps du quart est fini, mais la sirène n’a pas sonné. Que fais-tu ?',
    bonne: 'Je préviens l’arbitre tout de suite.', mauvaises: ['J’attends le prochain quart.', 'Je ne dis rien.', 'Je rajoute du temps au chronomètre.'],
    explication: 'D’habitude, la sirène sonne toute seule. Si elle ne sonne pas, préviens l’arbitre. C’est l’arbitre qui décide.' },
  { type: 'choix', question: 'Tu es marqueuse ou marqueur. Que fais-tu à la fin du match ?',
    bonne: 'Je fais les totaux et j’écris le pointage final. Je signe et je fais signer la feuille.', mauvaises: ['Je donne la feuille à un parent.', 'Je jette la feuille.', 'Je signe, c’est tout.'],
    explication: 'La feuille doit être complète et signée avant d’être remise.' },
  { type: 'situation', question: 'Tu es chronométreuse ou chronométreur. Tu as raté un coup de sifflet et le chronomètre a continué. Que fais-tu ?',
    bonne: 'J’arrête le chronomètre et je préviens l’arbitre, qui décide.', mauvaises: ['J’enlève des secondes moi-même.', 'Je ne dis rien.', 'Je remets le quart à zéro.'],
    explication: 'Une erreur, ça arrive. L’arbitre décide s’il faut corriger le temps.' },
  { type: 'choix', question: 'Sur la feuille de match, où écrit-on l’équipe visiteuse ?',
    bonne: 'En haut de la feuille.', mauvaises: ['En bas de la feuille.', 'Au dos de la feuille.', 'Ça n’a pas d’importance.'],
    explication: 'Sur la feuille RSEQ, l’équipe visiteuse est en haut et l’équipe locale en bas.' },
  { type: 'choix', question: 'Tu t’occupes du tableau d’affichage. Après un panier, pourquoi dis-tu le numéro à voix haute ?',
    bonne: 'Pour ne pas donner les points au mauvais numéro.', mauvaises: ['Pour encourager la joueuse ou le joueur.', 'Pour que le public l’entende.', 'Ça ne sert à rien.'],
    explication: 'La marqueuse ou le marqueur et toi devez être d’accord sur qui a marqué.' },
  { type: 'choix', question: 'À la table de marque, qui a le dernier mot en cas de désaccord ?',
    bonne: 'L’arbitre.', mauvaises: ['La marqueuse ou le marqueur.', 'L’entraîneuse ou l’entraîneur de l’équipe locale.', 'La chronométreuse ou le chronométreur.'],
    explication: 'Les personnes à la table de marque aident l’arbitre. C’est l’arbitre qui décide.' },
  { type: 'choix', question: 'Tu es chronométreuse ou chronométreur. Pendant le jeu, où dois-tu regarder ?',
    bonne: 'L’arbitre, pour voir ses signaux.', mauvaises: ['Le ballon.', 'Le tableau d’affichage.', 'Les estrades.'],
    explication: 'Tu arrêtes et redémarres le chronomètre selon les signaux de l’arbitre. Garde les yeux sur l’arbitre.' },
]

function melanger<T>(liste: T[]): T[] {
  const a = [...liste]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export type QuestionTiree = QuestionExamen & { choix: string[] }

export function tirerExamen(): QuestionTiree[] {
  return melanger(BANQUE).slice(0, NB_QUESTIONS).map((q) => ({ ...q, choix: melanger([q.bonne, ...q.mauvaises]) }))
}
