// Contenu des leçons. Les chiffres qui dépendent du tournoi viennent des règles (jamais inventés).
import { SELON, val, type Regles } from './regles'

export type Zone = 'entete' | 'temps-morts' | 'fautes-equipe' | 'joueurs' | 'pointage' | 'totaux' | 'signatures'

export type Question = {
  question: string
  choix: string[]
  bonne: number
  explication: string
}

export type Bloc = { titre: string; points: string[]; zone?: Zone }

export type Lecon = {
  id: string
  poste: string
  icone: string
  role: string
  blocs: Bloc[]
  quiz: Question[]
  avertissement?: string
}

export function lecons(r: Regles): Lecon[] {
  const sortie = r.fautesJoueurMax === null
    ? `quand une joueuse ou un joueur atteint le nombre maximum de fautes (${SELON})`
    : `quand une joueuse ou un joueur atteint ${r.fautesJoueurMax} fautes`
  const bonus = r.fautesEquipeBonus === null
    ? `quand une équipe atteint le nombre de fautes d’équipe prévu (${SELON})`
    : `quand une équipe fait sa ${r.fautesEquipeBonus}e faute d’équipe dans un quart`
  const tir = r.dureeTir === null ? `le temps prévu (${SELON})` : `${r.dureeTir} secondes`

  return [
    {
      id: 'marqueur',
      poste: 'Marqueuse / Marqueur',
      icone: '✎',
      role: 'Tu remplis la feuille de match. C’est la feuille officielle : ce qui est écrit dessus compte.',
      blocs: [
        { titre: 'Avant le match', zone: 'entete', points: [
          'Remplis le haut de la feuille : ligue, catégorie, niveau, lieu, date et heure de début.',
          'Écris le nom des deux équipes : l’équipe visiteuse en haut, l’équipe locale en bas.',
          'Vérifie la liste de l’équipe et les numéros de maillot avec l’entraîneuse ou l’entraîneur de chaque équipe.',
        ] },
        { titre: 'À chaque panier', zone: 'pointage', points: [
          'Écris le nouveau pointage de l’équipe dans le pointage cumulatif.',
          'Sous ce pointage, écris le numéro de la joueuse ou du joueur qui a marqué.',
          'Ajoute aussi les points sur sa ligne, dans la case du bon quart.',
          'Pour un lancer franc, fais un cercle sur sa ligne, dans la case du quart : plein (●) s’il est réussi, vide (○) s’il est raté.',
          'Pour 2 et 3 points, utilise les signes demandés par le tournoi. Demande-les à l’arbitre avant le match.',
        ] },
        { titre: 'À chaque faute', zone: 'fautes-equipe', points: [
          'Écris la faute dans la case « Fautes » de la joueuse ou du joueur.',
          'Barre aussi la prochaine case libre des fautes d’équipe, dans le quart en cours.',
          'Quand une joueuse ou un joueur a 3 fautes, tu peux le dire à son entraîneuse ou à son entraîneur.',
          'Quand une joueuse ou un joueur a 4 fautes, dis-le obligatoirement à son entraîneuse ou à son entraîneur.',
          `Préviens l’arbitre ${sortie}.`,
          'Elle ou il ne peut plus jouer ce match et reste sur le banc. Son entraîneuse ou son entraîneur fait un changement.',
          `Préviens aussi l’arbitre ${bonus}.`,
          'À partir de cette faute, chaque faute individuelle de cette équipe donne des lancers francs : on dit que l’autre équipe est « en bonus ».',
        ] },
        { titre: 'À chaque temps mort', zone: 'temps-morts', points: [
          'Barre la prochaine case libre de temps mort de la bonne équipe, dans la bonne demie.',
          `Nombre de cases sur la feuille : ${val(r.tempsMorts1reDemie)} en 1re demie, ${val(r.tempsMorts2eDemie)} en 2e demie, ${val(r.tempsMortsProlongation)} par prolongation.`,
        ] },
        { titre: 'À la fin', zone: 'signatures', points: [
          'Additionne les points de chaque quart. Écris ensuite le pointage de chaque demie.',
          'Écris le pointage final et l’équipe gagnante.',
          'Signe la feuille. Fais-la signer aussi par la personne au chronomètre, par les arbitres et par l’entraîneuse ou l’entraîneur de chaque équipe.',
          'Si tu te trompes, barre proprement et préviens l’arbitre. N’efface jamais en cachette.',
        ] },
      ],
      quiz: [
        { question: 'Le no 12 de l’équipe locale marque 2 points. Son équipe passe de 14 à 16 points. Que fais-tu dans le pointage cumulatif ?',
          choix: ['J’écris 16 et je mets 12 sous le 16.', 'J’écris 2 sous le 12.', 'Rien : l’aide-marqueuse ou l’aide-marqueur s’en occupe.'],
          bonne: 0,
          explication: 'Tu écris toujours le nouveau pointage de l’équipe (16). Dessous, tu mets le numéro de la personne qui a marqué (12).' },
        { question: 'Une faute est sifflée contre le no 7 de l’équipe visiteuse, au 2e quart. Où l’écris-tu ?',
          choix: ['Seulement dans la case du no 7.', 'Dans la case du no 7 ET dans les fautes d’équipe du 2e quart.', 'Seulement dans les fautes d’équipe.'],
          bonne: 1,
          explication: 'Une faute compte deux fois : pour la joueuse ou le joueur, et pour son équipe, dans le quart en cours.' },
        { question: 'Le tableau d’affichage et la feuille de match ne montrent pas le même pointage. Lequel compte ?',
          choix: ['Le tableau d’affichage.', 'La feuille de match : on vérifie et on prévient l’arbitre.', 'Celui que l’entraîneuse ou l’entraîneur préfère.'],
          bonne: 1,
          explication: 'La feuille de match est la feuille officielle. Cherche l’erreur dans le pointage cumulatif, puis préviens l’arbitre.' },
      ],
    },
    {
      id: 'aide-marqueur',
      poste: 'Aide-marqueuse / Aide-marqueur',
      icone: '☷',
      role: 'Tu t’occupes du tableau d’affichage. Tu aides aussi la marqueuse ou le marqueur à ne rien oublier.',
      blocs: [
        { titre: 'Avant le match', points: [
          'Apprends à te servir du tableau d’affichage : pointage, fautes d’équipe, quart.',
          'Mets le tableau à zéro et vérifie qu’il marche.',
        ] },
        { titre: 'Pendant le match', zone: 'pointage', points: [
          'À chaque panier, dis à voix haute le numéro et les points à la marqueuse ou au marqueur. Ex. : « no 12, 2 points ».',
          'Mets le pointage à jour sur le tableau.',
          'Mets aussi à jour les fautes d’équipe et le quart.',
          'Vérifie souvent que le tableau et la feuille montrent la même chose.',
        ] },
        { titre: 'Si ce n’est pas pareil', points: [
          'Dis-le tout de suite à la marqueuse ou au marqueur.',
          'Ensemble, relisez le pointage cumulatif pour trouver l’erreur.',
          'Prévenez l’arbitre : c’est l’arbitre qui décide.',
        ] },
      ],
      quiz: [
        { question: 'Le tableau affiche 22-18, mais la feuille dit 22-20. Que fais-tu ?',
          choix: ['Je corrige le tableau sans rien dire.', 'Je préviens la marqueuse ou le marqueur. On vérifie la feuille, puis on prévient l’arbitre.', 'J’attends la fin du match.'],
          bonne: 1,
          explication: 'Ne corrige jamais en cachette. Vérifiez ensemble le pointage cumulatif. Ensuite, l’arbitre décide.' },
        { question: 'Pourquoi dire le numéro à voix haute après un panier ?',
          choix: ['Pour être d’accord avec la marqueuse ou le marqueur sur qui a marqué.', 'Pour encourager la joueuse ou le joueur.', 'Ça ne sert à rien.'],
          bonne: 0,
          explication: 'Dire le numéro à voix haute évite de donner les points au mauvais numéro.' },
        { question: 'Qui met le pointage à jour sur le tableau d’affichage ?',
          choix: ['L’arbitre.', 'La chronométreuse ou le chronométreur.', 'L’aide-marqueuse ou l’aide-marqueur.'],
          bonne: 2,
          explication: 'C’est ton travail. La marqueuse ou le marqueur, de son côté, écrit sur la feuille.' },
      ],
    },
    {
      id: 'chronometreur',
      poste: 'Chronométreuse / Chronométreur',
      icone: '⏱',
      role: 'Tu t’occupes du chronomètre du match, des temps morts et de la sirène.',
      blocs: [
        { titre: 'Avant le match', points: [
          'Vérifie que le chronomètre et la sirène marchent.',
          `Retiens la durée d’un quart : ${val(r.dureeQuart, 'minutes')}. Et celle d’une prolongation : ${val(r.dureeProlongation, 'minutes')}.`,
          'Présente-toi à l’arbitre et demande-lui ses signaux.',
        ] },
        { titre: 'Pendant le match', points: [
          'Arrête le chronomètre à chaque coup de sifflet de l’arbitre.',
          'Redémarre-le au moment prévu par le règlement. Pose tes questions à l’arbitre avant le match.',
          r.chronoArreteFin
            ? `Après un panier : ${r.chronoArreteFin}`
            : `Après un panier, le chronomètre s’arrête ou non, ${SELON}.`,
          'Garde les yeux sur l’arbitre, pas sur le ballon.',
        ] },
        { titre: 'Temps morts et fins de quart', zone: 'temps-morts', points: [
          'Pendant un temps mort, compte le temps. Préviens quand il est fini.',
          'À la fin de chaque quart, la sirène sonne toute seule. Si elle ne sonne pas, préviens l’arbitre tout de suite.',
        ] },
      ],
      quiz: [
        { question: 'L’arbitre siffle une faute. Que fais-tu ?',
          choix: ['J’arrête le chronomètre tout de suite.', 'J’attends que le ballon sorte du terrain.', 'Je laisse tourner le chronomètre.'],
          bonne: 0,
          explication: 'Le chronomètre s’arrête à chaque coup de sifflet de l’arbitre.' },
        { question: 'Avant le match, que dois-tu vérifier ?',
          choix: ['Les numéros de maillot.', 'Que le chronomètre et la sirène marchent, et la durée des quarts.', 'Le pointage du dernier match.'],
          bonne: 1,
          explication: 'Avant de commencer, tu vérifies ton matériel et la durée des quarts.' },
        { question: 'Tu as raté un coup de sifflet et le chronomètre a continué. Que fais-tu ?',
          choix: ['Je ne dis rien.', 'J’enlève des secondes moi-même.', 'J’arrête le chronomètre et je préviens l’arbitre. C’est l’arbitre qui décide.'],
          bonne: 2,
          explication: 'Une erreur, ça arrive. Préviens l’arbitre. C’est l’arbitre qui décide s’il faut corriger le temps.' },
      ],
    },
    {
      id: 'operateur-24',
      poste: 'Opératrice / Opérateur des 24 secondes',
      icone: '24',
      role: `Tu t’occupes du chronomètre des tirs. Il compte le temps qu’une équipe a pour tirer : ${tir}.`,
      avertissement: r.chrono24 === 'non'
        ? 'Ce tournoi n’utilise pas le chronomètre des tirs. Apprends quand même ce poste : il sert dans d’autres tournois.'
        : r.chrono24 === null
          ? `On ne sait pas encore si ce tournoi utilise le chronomètre des tirs (${SELON}).`
          : undefined,
      blocs: [
        { titre: 'Comment ça marche', points: [
          `Quand une équipe prend le ballon, elle a ${tir} pour tirer.`,
          'Démarre le chronomètre des tirs quand une équipe prend le ballon.',
          'Arrête-le quand l’arbitre siffle.',
        ] },
        { titre: 'Remettre le chronomètre au départ', points: [
          'Remets le chronomètre des tirs au départ quand l’autre équipe prend le ballon.',
          `Pour les autres cas (ballon qui touche l’anneau, fautes…), c’est ${SELON}. Pose la question à l’arbitre.`,
        ] },
        { titre: 'Quand il arrive à zéro', points: [
          'La sirène du chronomètre des tirs sonne.',
          'L’arbitre décide de la suite. Toi, tu ne décides rien.',
        ] },
      ],
      quiz: [
        { question: 'Le no 8 intercepte le ballon : c’est maintenant son équipe qui l’a. Que fais-tu ?',
          choix: ['Je laisse tourner le chronomètre des tirs.', 'Je remets le chronomètre des tirs au départ pour la nouvelle équipe.', 'J’arrête le chronomètre du match.'],
          bonne: 1,
          explication: 'Quand l’autre équipe prend le ballon, elle a droit à un nouveau temps pour tirer.' },
        { question: 'Le chronomètre des tirs arrive à zéro avant un tir. Qui décide de la suite ?',
          choix: ['Moi.', 'L’entraîneuse ou l’entraîneur.', 'L’arbitre.'],
          bonne: 2,
          explication: 'La sirène sonne, puis l’arbitre décide. À la table de marque, on ne décide pas.' },
        { question: 'Le tournoi n’utilise pas le chronomètre des tirs. Faut-il quelqu’un aux 24 secondes ?',
          choix: ['Non.', 'Oui, toujours.', 'Seulement en prolongation.'],
          bonne: 0,
          explication: 'Sans chronomètre des tirs, ce poste n’est pas utilisé pendant ce tournoi.' },
      ],
    },
  ]
}

// Les mots du basket à connaître avant les leçons (définitions simples, aucune règle chiffrée).
export const MOTS: [string, string][] = [
  ['Feuille de match', 'La feuille officielle où on écrit tout ce qui se passe pendant le match.'],
  ['Pointage cumulatif', 'La grande grille de chiffres au milieu de la feuille. On y suit le pointage de chaque équipe, panier après panier.'],
  ['Quart', 'Une des 4 parties du match.'],
  ['Demie', 'La moitié du match. La 1re demie, ce sont les 1er et 2e quarts. La 2e demie, ce sont les 3e et 4e quarts.'],
  ['Prolongation', 'Du temps de jeu en plus, quand les deux équipes sont à égalité à la fin du match.'],
  ['Temps mort', 'Une courte pause demandée par une équipe.'],
  ['Faute d’équipe', 'Chaque faute d’une joueuse ou d’un joueur compte aussi pour son équipe.'],
  ['Lancer franc', 'Un tir sans défense, donné après certaines fautes. Il vaut 1 point.'],
  ['Équipe locale', 'L’équipe qui joue chez elle, souvent dans son école.'],
  ['Équipe visiteuse', 'L’équipe qui vient jouer chez l’autre.'],
  ['Chronomètre des tirs', 'Le petit chronomètre qui compte le temps qu’une équipe a pour tirer.'],
  ['Table de marque', 'La table au bord du terrain. On y tient la feuille de match, le tableau d’affichage et les chronomètres.'],
]
