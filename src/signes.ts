// Signes de la main des arbitres utiles à la table (signes officiels FIBA).
// Ajoutés le 2026-12-11 à la demande de l'utilisateur. Dessins : voir pages/Signes.tsx.
// Le bonhomme : tête en (50,18), épaules en (50,35). Chaque bras est une ligne de points.

export type Signe = {
  id: string
  titre: string
  geste: string // ce que fait l'arbitre
  table: string // ce que tu fais à la table
  bras: [number, number][][]
  etiquettes?: { x: number; y: number; texte: string }[]
  fleche?: 'bas' | 'tourne' | 'cote'
  forme?: 'T' // le T du temps mort ou de la faute technique
}

const BRAS_BAS: [number, number][] = [[50, 35], [38, 55], [36, 72]]
const BRAS_HAUT_D: [number, number][] = [[50, 35], [66, 22], [72, 5]]
const BRAS_HAUT_G: [number, number][] = [[50, 35], [34, 22], [28, 5]]
const BRAS_DEVANT: [number, number][] = [[50, 35], [70, 36], [90, 36]]

export const GROUPES: { titre: string; signes: Signe[] }[] = [
  {
    titre: 'Les points',
    signes: [
      { id: 'un-point', titre: '1 point', geste: 'Un doigt levé, puis la main tombe vers le bas.',
        table: 'Lancer franc réussi : ajoute 1 au pointage cumulatif et écris le numéro dessous. Sur la ligne de la joueuse ou du joueur, fais un cercle plein (●) dans la case du quart.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 80, y: 10, texte: '1' }], fleche: 'bas' },
      { id: 'deux-points', titre: '2 points', geste: 'Deux doigts levés, puis la main tombe vers le bas.',
        table: 'Ajoute 2 au pointage cumulatif. Dessous, écris le numéro de la joueuse ou du joueur.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 80, y: 10, texte: '2' }], fleche: 'bas' },
      { id: 'tir-trois', titre: 'Tir à 3 points', geste: 'Un bras levé, trois doigts tendus, pendant le tir.',
        table: 'Rien à écrire pour l’instant. Regarde si le tir est réussi.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 80, y: 10, texte: '3' }] },
      { id: 'trois-points', titre: '3 points réussis', geste: 'Les deux bras levés, trois doigts tendus à chaque main.',
        table: 'Ajoute 3 au pointage cumulatif. Dessous, écris le numéro.',
        bras: [BRAS_HAUT_D, BRAS_HAUT_G], etiquettes: [{ x: 80, y: 10, texte: '3' }, { x: 20, y: 10, texte: '3' }] },
      { id: 'annule', titre: 'Panier annulé', geste: 'Les bras se croisent et se décroisent devant le corps, comme des ciseaux.',
        table: 'Le panier ne compte pas : n’écris pas les points. S’ils sont déjà écrits, barre proprement et préviens l’arbitre.',
        bras: [[[50, 35], [36, 46], [74, 58]], [[50, 35], [64, 46], [26, 58]]], fleche: 'cote' },
    ],
  },
  {
    titre: 'Le chronomètre',
    signes: [
      { id: 'arret', titre: 'Arrête le chronomètre', geste: 'Un bras levé, la main ouverte.',
        table: 'Chronométreuse ou chronométreur : arrête le chronomètre tout de suite.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 82, y: 10, texte: '✋' }] },
      { id: 'faute', titre: 'Faute', geste: 'Un bras levé, le poing fermé.',
        table: 'Le chronomètre s’arrête. Marqueuse ou marqueur : attends que l’arbitre vienne te montrer le numéro.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 82, y: 10, texte: '✊' }] },
      { id: 'depart', titre: 'Démarre le chronomètre', geste: 'Le bras levé descend d’un coup, la main tendue comme un couteau.',
        table: 'Chronométreuse ou chronométreur : démarre le chronomètre.',
        bras: [BRAS_HAUT_D, BRAS_BAS], fleche: 'bas' },
      { id: 'tirs', titre: 'Remets le chronomètre des tirs', geste: 'Le bras levé, l’index fait des cercles au-dessus de la tête.',
        table: 'Opératrice ou opérateur des 24 secondes : remets le chronomètre des tirs au départ.',
        bras: [BRAS_HAUT_D, BRAS_BAS], etiquettes: [{ x: 80, y: 10, texte: '☝' }], fleche: 'tourne' },
    ],
  },
  {
    titre: 'Les autres signes vers la table',
    signes: [
      { id: 'numero', titre: 'Numéro de la joueuse ou du joueur', geste: 'L’arbitre montre le numéro avec ses doigts. Pour un numéro à deux chiffres : le premier chiffre, puis le deuxième.',
        table: 'Écris la faute dans la case « Fautes » de ce numéro. Barre aussi la prochaine case libre des fautes d’équipe, dans le quart en cours.',
        bras: [BRAS_DEVANT, BRAS_BAS], etiquettes: [{ x: 92, y: 28, texte: '4' }] },
      { id: 'lancers', titre: 'Nombre de lancers francs', geste: 'Le bras tendu devant, 1, 2 ou 3 doigts à l’horizontale.',
        table: 'Tu sais maintenant combien de lancers francs il y aura. Pour chacun : cercle plein (●) s’il est réussi, cercle vide (○) s’il est raté.',
        bras: [BRAS_DEVANT, BRAS_BAS], etiquettes: [{ x: 92, y: 28, texte: '2' }] },
      { id: 'temps-mort', titre: 'Temps mort', geste: 'Les mains forment un T : une main à plat, l’index de l’autre main dessous.',
        table: 'Le chronomètre est arrêté. Barre la prochaine case libre de temps mort de cette équipe, dans la bonne demie.',
        bras: [[[50, 35], [30, 48], [36, 42]], [[50, 35], [68, 52], [50, 60]]], forme: 'T' },
      { id: 'technique', titre: 'Faute technique', geste: 'Les deux mains, paumes ouvertes, forment un T.',
        table: 'C’est une faute spéciale. Écoute bien l’arbitre et écris-la comme on te le dit.',
        bras: [[[50, 35], [30, 48], [36, 42]], [[50, 35], [68, 52], [50, 60]]], forme: 'T', etiquettes: [{ x: 76, y: 40, texte: '✋' }] },
      { id: 'changement', titre: 'Changement', geste: 'Les avant-bras se croisent devant la poitrine.',
        table: 'Une joueuse ou un joueur entre sur le terrain. Le chronomètre reste arrêté.',
        bras: [[[50, 35], [34, 52], [62, 44]], [[50, 35], [66, 52], [38, 44]]] },
    ],
  },
]
