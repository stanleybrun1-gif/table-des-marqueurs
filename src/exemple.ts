// Mode exemple : un parcours tout rempli (inventé) pour voir l'appli complète.
// Rien n'est sauvegardé pendant l'exemple ; les vraies données du jeune ne sont pas touchées.
// Aucune règle inventée : les règles restent celles de la feuille RSEQ (le reste « selon le règlement »).
import type { Progres } from './progres'
import { REGLES_FEUILLE_RSEQ, type Regles } from './regles'

const CLE = 'table-marqueurs:exemple'

export function estExemple(): boolean {
  if (new URLSearchParams(window.location.search).has('exemple')) sessionStorage.setItem(CLE, '1')
  return sessionStorage.getItem(CLE) === '1'
}

export function ouvrirExemple() {
  sessionStorage.setItem(CLE, '1')
  window.location.hash = '#/'
  window.location.reload()
}

export function quitterExemple() {
  sessionStorage.removeItem(CLE)
  const url = window.location.pathname + '#/'
  window.location.replace(url)
  window.location.reload()
}

export const PROGRES_EXEMPLE: Progres = {
  prenom: 'Maya',
  leconsFinies: ['marqueur', 'aide-marqueur', 'chronometreur', 'operateur-24'],
  meilleureNoteExamen: 87,
  pratiqueValidee: true,
  formateur: 'Mme Exemple',
  datePratique: '2026-12-13',
  attestationObtenue: false,
  nomAttestation: 'Maya Exemple',
  numeroAttestation: 'TM-2026-EXEMPLE',
}

// Fonction (et pas constante) : évite un problème d'ordre de chargement entre regles.ts et ce fichier.
export const reglesExemple = (): Regles => ({
  ...REGLES_FEUILLE_RSEQ,
  nomTournoi: 'Tournoi exemple',
  notes: 'Exemple : les vraies règles viennent du règlement du tournoi.',
})
