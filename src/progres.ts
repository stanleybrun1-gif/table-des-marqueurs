// Sauvegarde locale (sur l'appareil du jeune, sans compte).
import { useEffect, useState } from 'react'
import { estExemple, PROGRES_EXEMPLE } from './exemple'

export type Progres = {
  prenom: string
  leconsFinies: string[] // identifiants des postes terminés
  meilleureNoteExamen: number | null // en %
  pratiqueValidee: boolean
  formateur: string // nom écrit par le jeune, la feuille signée sert de preuve
  datePratique: string
  attestationObtenue: boolean
  nomAttestation: string
  numeroAttestation: string
}

const CLE = 'table-marqueurs:progres'

const VIDE: Progres = {
  prenom: '',
  leconsFinies: [],
  meilleureNoteExamen: null,
  pratiqueValidee: false,
  formateur: '',
  datePratique: '',
  attestationObtenue: false,
  nomAttestation: '',
  numeroAttestation: '',
}

// En mode exemple : autre clé, dans sessionStorage (les vraies données ne sont pas touchées).
const stockage = () => (estExemple() ? sessionStorage : localStorage)
const cle = () => (estExemple() ? CLE + ':exemple' : CLE)

function lire(): Progres {
  const base = estExemple() ? PROGRES_EXEMPLE : VIDE
  try {
    const brut = stockage().getItem(cle())
    return brut ? { ...base, ...JSON.parse(brut) } : base
  } catch {
    return base
  }
}

// Plusieurs pages utilisent le progrès : on prévient les autres quand il change.
const EVT = 'table-marqueurs:progres-change'

export function useProgres() {
  const [progres, setProgres] = useState<Progres>(lire)
  useEffect(() => {
    const relire = () => setProgres(lire())
    window.addEventListener(EVT, relire)
    return () => window.removeEventListener(EVT, relire)
  }, [])
  const maj = (changement: Partial<Progres>) => {
    const nouveau = { ...lire(), ...changement }
    stockage().setItem(cle(), JSON.stringify(nouveau))
    setProgres(nouveau)
    window.dispatchEvent(new Event(EVT))
  }
  return { progres, maj }
}

export const NB_POSTES = 4

// Étapes terminées, dans l'ordre du parcours (pour la barre de progression).
export function etapesFinies(p: Progres): boolean[] {
  return [
    p.leconsFinies.length >= NB_POSTES,
    (p.meilleureNoteExamen ?? 0) >= 80,
    p.pratiqueValidee,
    p.attestationObtenue,
  ]
}
