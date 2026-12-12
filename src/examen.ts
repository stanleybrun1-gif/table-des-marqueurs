// Banque de questions de l'examen. Aucune ne dépend d'un chiffre du règlement (jamais inventé).
// À chaque essai : 25 questions au hasard sur 37 (les 4 leçons + les signes des arbitres), choix mélangés.
// Réussite : 80 % (20 sur 25). Passé de 15 à 25 questions le 2026-12-11, à la demande de l'utilisateur.

export type QuestionExamen = {
  type: 'choix' | 'situation'
  question: string
  bonne: string
  mauvaises: string[]
  explication: string
}

export const NB_QUESTIONS = 25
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
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Le no 11 de l’équipe locale reçoit sa 5e faute. Que fais-tu ?',
    bonne: 'Je préviens l’arbitre.', mauvaises: ['Je lui dis moi-même de sortir du match.', 'Je ne dis rien à personne.', 'J’efface une de ses fautes.'],
    explication: 'Préviens l’arbitre : la joueuse ou le joueur ne peut plus jouer ce match.' },
  { type: 'situation', question: 'Tu es chronométreuse ou chronométreur. Le temps du quart est fini, mais la sirène n’a pas sonné. Que fais-tu ?',
    bonne: 'Je préviens l’arbitre tout de suite.', mauvaises: ['J’attends le prochain quart.', 'Je ne dis rien.', 'Je rajoute du temps au chronomètre.'],
    explication: 'D’habitude, la sirène sonne toute seule. Si elle ne sonne pas, préviens l’arbitre. C’est l’arbitre qui décide.' },
  { type: 'choix', question: 'Tu es marqueuse ou marqueur. Que fais-tu à la fin du match ?',
    bonne: 'Je fais les totaux et j’écris le pointage final. Je signe et je fais signer la feuille.', mauvaises: ['Je donne la feuille à un parent.', 'Je jette la feuille.', 'Je signe, c’est tout.'],
    explication: 'La feuille doit être complète et signée avant d’être remise.' },
  { type: 'situation', question: 'Tu es chronométreuse ou chronométreur. Tu as raté un coup de sifflet et le chronomètre a continué. Que fais-tu ?',
    bonne: 'J’arrête le chronomètre et je préviens l’arbitre, qui décide.', mauvaises: ['J’enlève des secondes moi-même.', 'Je ne dis rien.', 'Je remets le quart à zéro.'],
    explication: 'Une erreur, ça arrive. L’arbitre décide s’il faut corriger le temps.' },
  { type: 'choix', question: 'Sur la feuille de match, où écris-tu l’équipe visiteuse ?',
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
  // Règle confirmée par l'utilisateur (coach) le 2026-12-11 : à 4 fautes, on le dit à l'entraîneur.
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Le no 11 de l’équipe locale vient d’avoir sa 4e faute. Que dois-tu faire ?',
    bonne: 'Je le dis à l’entraîneuse ou à l’entraîneur de l’équipe locale.', mauvaises: ['Je le dis à l’entraîneuse ou à l’entraîneur de l’autre équipe.', 'Je ne dis rien : ce n’est pas mon travail.', 'Je dis au no 11 de sortir du match.'],
    explication: 'À 4 fautes, c’est obligatoire : préviens l’entraîneuse ou l’entraîneur de son équipe.' },
  { type: 'choix', question: 'Quand dois-tu OBLIGATOIREMENT dire à l’entraîneuse ou à l’entraîneur qu’une joueuse ou un joueur a des fautes ?',
    bonne: 'À 4 fautes. (À 3 fautes, tu peux aussi le dire.)', mauvaises: ['Seulement à la toute première faute du match.', 'Jamais : c’est l’arbitre qui s’en occupe.', 'Seulement à la fin du match, avec les totaux.'],
    explication: 'À 3 fautes, tu peux le dire. À 4 fautes, c’est obligatoire.' },
  { type: 'choix', question: 'Une joueuse ou un joueur reçoit sa 5e faute. Que se passe-t-il ?',
    bonne: 'Elle ou il ne joue plus ce match. Son entraîneuse ou son entraîneur fait un changement.', mauvaises: ['Elle ou il continue de jouer jusqu’à la fin du quart en cours.', 'Elle ou il sort 2 minutes, puis revient au jeu sans changement.', 'Son équipe perd le match tout de suite, à cause de la faute.'],
    explication: 'À 5 fautes, la joueuse ou le joueur ne peut plus jouer ce match et reste sur le banc. Son entraîneuse ou son entraîneur fait un changement.' },
  { type: 'situation', question: 'L’équipe visiteuse a déjà 5 fautes d’équipe dans ce quart. Le no 6 de l’équipe visiteuse fait une faute. Que se passe-t-il ?',
    bonne: 'L’équipe locale est en bonus : il y a des lancers francs.', mauvaises: ['Rien de spécial : le jeu reprend comme d’habitude.', 'L’équipe visiteuse perd un de ses temps morts.', 'Le no 6 doit sortir du match tout de suite.'],
    explication: 'C’est la 6e faute d’équipe de l’équipe visiteuse dans ce quart. À partir de la 6e faute d’équipe, l’autre équipe est en bonus : chaque faute individuelle donne des lancers francs.' },
  // Ajoutées le 2026-12-11 : cercles des lancers francs (confirmés par l'utilisateur), postes, signes des arbitres (FIBA).
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Le no 4 réussit un lancer franc au 2e quart. Que fais-tu sur sa ligne ?',
    bonne: 'Je fais un cercle plein (●) dans la case du 2e quart.', mauvaises: ['Je fais un cercle vide (○) dans la case du 2e quart.', 'J’écris 2 dans la case du 4e quart.', 'Rien : le pointage cumulatif suffit.'],
    explication: 'Lancer franc réussi : cercle plein, sur la ligne de la joueuse ou du joueur, dans la case du quart en cours.' },
  { type: 'situation', question: 'Tu es marqueuse ou marqueur. Le no 4 rate son lancer franc. Que fais-tu sur sa ligne ?',
    bonne: 'Je fais un cercle vide (○) dans la case du quart.', mauvaises: ['Je fais un cercle plein (●) dans la case du quart.', 'Je barre la case du quart.', 'J’ajoute 1 point au pointage cumulatif.'],
    explication: 'Lancer franc raté : cercle vide, au même endroit. Il ne donne pas de point.' },
  { type: 'choix', question: 'Tu es marqueuse ou marqueur. Après un panier, où écris-tu les points de la joueuse ou du joueur, en plus du pointage cumulatif ?',
    bonne: 'Sur sa ligne, dans la case du bon quart.', mauvaises: ['Dans les fautes d’équipe.', 'Dans les cases de temps mort.', 'Nulle part : le pointage cumulatif suffit.'],
    explication: 'Les points vont dans le pointage cumulatif et sur la ligne de la personne qui a marqué, dans le bon quart.' },
  { type: 'choix', question: 'Tu t’occupes du tableau d’affichage. Que fais-tu avant le match ?',
    bonne: 'Je mets le tableau à zéro et je vérifie qu’il marche.', mauvaises: ['Je remplis le haut de la feuille de match.', 'Je démarre le chronomètre des tirs.', 'Rien : je commence au premier panier.'],
    explication: 'Avant le match, apprends à te servir du tableau, mets-le à zéro et vérifie qu’il marche.' },
  { type: 'choix', question: 'Tu t’occupes du tableau d’affichage. En plus du pointage, que mets-tu à jour ?',
    bonne: 'Les fautes d’équipe et le quart.', mauvaises: ['Les noms des joueuses et des joueurs.', 'Les signatures.', 'Rien d’autre.'],
    explication: 'Le tableau montre le pointage, les fautes d’équipe et le quart.' },
  { type: 'choix', question: 'Tu es chronométreuse ou chronométreur. Que fais-tu pendant un temps mort ?',
    bonne: 'Je compte le temps et je préviens quand il est fini.', mauvaises: ['Je laisse tourner le chronomètre du match.', 'Je barre une case de temps mort.', 'Je vais boire de l’eau.'],
    explication: 'Pendant un temps mort, tu comptes le temps et tu préviens quand il est fini.' },
  { type: 'choix', question: 'Tu es chronométreuse ou chronométreur. Avant le match, que demandes-tu à l’arbitre ?',
    bonne: 'Les signaux qu’il ou elle va faire.', mauvaises: ['Le pointage du dernier match.', 'La liste des joueuses et des joueurs.', 'Rien : je n’ai rien à demander.'],
    explication: 'Présente-toi à l’arbitre et demande-lui ses signaux : tu travailles avec ses gestes.' },
  { type: 'choix', question: 'Tu es au chronomètre des tirs. Quand le démarres-tu ?',
    bonne: 'Quand une équipe prend le ballon.', mauvaises: ['Au début de chaque quart seulement.', 'Quand l’arbitre siffle.', 'Quand la sirène sonne.'],
    explication: 'Le chronomètre des tirs démarre quand une équipe prend le ballon.' },
  { type: 'situation', question: 'Tu es au chronomètre des tirs. L’arbitre siffle. Que fais-tu ?',
    bonne: 'J’arrête le chronomètre des tirs.', mauvaises: ['Je le remets au départ tout de suite.', 'Je le laisse tourner.', 'Je fais sonner la sirène.'],
    explication: 'Comme le chronomètre du match, le chronomètre des tirs s’arrête quand l’arbitre siffle.' },
  { type: 'situation', question: 'L’arbitre lève les deux bras, avec trois doigts tendus à chaque main. Que veut dire ce signe ?',
    bonne: 'Un panier à 3 points est réussi.', mauvaises: ['Un tir à 3 points est tenté, pas encore réussi.', 'Il y aura 3 lancers francs.', 'Le no 33 a fait une faute.'],
    explication: 'Deux bras levés, trois doigts : 3 points réussis. Un seul bras levé avec trois doigts : le tir à 3 points est seulement tenté.' },
  { type: 'situation', question: 'L’arbitre siffle et lève un bras, le poing fermé. Que fait la table ?',
    bonne: 'Le chronomètre s’arrête et la marqueuse ou le marqueur attend le numéro.', mauvaises: ['On ajoute 1 point au pointage cumulatif.', 'On remet le chronomètre des tirs au départ.', 'On démarre le chronomètre du match.'],
    explication: 'Le poing fermé, c’est une faute. Le chronomètre s’arrête, puis l’arbitre vient montrer le numéro.' },
  { type: 'situation', question: 'L’arbitre forme un T avec ses mains : une main à plat, l’index de l’autre main dessous. Que fais-tu sur la feuille ?',
    bonne: 'Je barre une case de temps mort de cette équipe, dans la bonne demie.', mauvaises: ['J’écris une faute technique pour cette équipe.', 'J’ajoute 2 points au pointage cumulatif.', 'Rien : ce n’est pas à moi de l’écrire.'],
    explication: 'Ce T, c’est un temps mort. (La faute technique, c’est un T fait avec les deux paumes.)' },
  { type: 'situation', question: 'Après un panier, l’arbitre croise et décroise les bras devant son corps, comme des ciseaux. Que fais-tu ?',
    bonne: 'Le panier ne compte pas : je n’écris pas les points.', mauvaises: ['J’écris les points deux fois.', 'Je barre une case de faute d’équipe.', 'Je démarre le chronomètre du match.'],
    explication: 'C’est le signe du panier annulé. Si les points sont déjà écrits, barre proprement et préviens l’arbitre.' },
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
