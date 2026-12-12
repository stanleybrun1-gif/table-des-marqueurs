// Règles du tournoi : réglables, jamais inventées.
// null = pas encore connue → les leçons disent « selon le règlement du tournoi ».
// Les seules valeurs remplies d'avance sont celles qu'on voit sur la feuille officielle RSEQ.
import { useEffect, useState } from 'react'
import { estExemple, reglesExemple } from './exemple'

export type Regles = {
  nomTournoi: string
  nbQuarts: number | null
  dureeQuart: number | null // minutes
  dureeProlongation: number | null // minutes
  fautesJoueurMax: number | null // fautes avant de sortir du match
  fautesEquipeBonus: number | null // à partir de quelle faute d'équipe il y a des lancers francs
  tempsMorts1reDemie: number | null
  tempsMorts2eDemie: number | null
  tempsMortsProlongation: number | null
  chrono24: 'oui' | 'non' | null // chronomètre des tirs utilisé ?
  dureeTir: number | null // secondes
  chronoArreteFin: string // quand le chrono s'arrête sur les paniers (texte libre)
  notes: string
}

// Ce que montre la feuille RSEQ Basketball Montréal : 4 quarts, et les cases de temps morts (2 / 3 / 1).
export const REGLES_FEUILLE_RSEQ: Regles = {
  nomTournoi: '',
  nbQuarts: 4,
  dureeQuart: null,
  dureeProlongation: null,
  fautesJoueurMax: 5, // confirmé par l'utilisateur (coach), 2026-12-11
  fautesEquipeBonus: 6, // confirmé par l'utilisateur (coach), 2026-12-11 : le bonus est actif à partir de la 6e faute d'équipe
  tempsMorts1reDemie: 2,
  tempsMorts2eDemie: 3,
  tempsMortsProlongation: 1,
  chrono24: null,
  dureeTir: null,
  chronoArreteFin: '',
  notes: '',
}

const CLE = 'table-marqueurs:regles'

// En mode exemple : autre clé, dans sessionStorage (les vraies règles ne sont pas touchées).
const stockage = () => (estExemple() ? sessionStorage : localStorage)
const cle = () => (estExemple() ? CLE + ':exemple' : CLE)

function lire(): Regles {
  const base = estExemple() ? reglesExemple() : REGLES_FEUILLE_RSEQ
  try {
    const brut = stockage().getItem(cle())
    const r: Regles = brut ? { ...base, ...JSON.parse(brut) } : base
    // Une ancienne sauvegarde vide ne doit pas effacer les chiffres confirmés par l'utilisateur.
    return {
      ...r,
      fautesJoueurMax: r.fautesJoueurMax ?? base.fautesJoueurMax,
      fautesEquipeBonus: r.fautesEquipeBonus ?? base.fautesEquipeBonus,
    }
  } catch {
    return base
  }
}

export function useRegles() {
  const [regles, setRegles] = useState<Regles>(lire)
  useEffect(() => {
    stockage().setItem(cle(), JSON.stringify(regles))
  }, [regles])
  const maj = (c: Partial<Regles>) => setRegles((r) => ({ ...r, ...c }))
  const remettre = () => setRegles(REGLES_FEUILLE_RSEQ)
  return { regles, maj, remettre }
}

export const SELON = 'selon le règlement du tournoi'

// Écrit une valeur connue, ou « selon le règlement du tournoi ».
export function val(v: number | null, unite = ''): string {
  return v === null ? `(${SELON})` : `${v}${unite ? ' ' + unite : ''}`
}

// Nombre de règles encore vides (pour avertir).
export function reglesManquantes(r: Regles): number {
  const champs = [r.dureeQuart, r.fautesJoueurMax, r.fautesEquipeBonus, r.chrono24]
  return champs.filter((c) => c === null).length + (r.chrono24 === 'oui' && r.dureeTir === null ? 1 : 0)
}
