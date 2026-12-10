import { useState } from 'react'
import { Link } from 'react-router-dom'
import { dateLisible, numeroAttestation, telechargerAttestation } from '../attestation'
import { NOTE_PASSAGE } from '../examen'
import { NB_POSTES, useProgres } from '../progres'
import { useRegles } from '../regles'

export function PageAttestation() {
  const { progres, maj } = useProgres()
  const { regles } = useRegles()
  const [nom, setNom] = useState(progres.nomAttestation || progres.prenom)
  const [occupe, setOccupe] = useState(false)

  const conditions = [
    { ok: progres.leconsFinies.length >= NB_POSTES, texte: `Les 4 leçons (${progres.leconsFinies.length} sur 4)`, lien: '/lecons' },
    { ok: (progres.meilleureNoteExamen ?? 0) >= NOTE_PASSAGE, texte: `L’examen à ${NOTE_PASSAGE} % (meilleure note : ${progres.meilleureNoteExamen ?? '—'} %)`, lien: '/examen' },
    { ok: progres.pratiqueValidee, texte: 'La pratique au tournoi, avec la feuille signée', lien: '/pratique' },
  ]
  // Les leçons sont conseillées ; l'examen et la pratique sont obligatoires (demande de départ).
  const debloquee = conditions[1].ok && conditions[2].ok

  const telecharger = async () => {
    if (!nom.trim()) return
    setOccupe(true)
    const numero = progres.numeroAttestation || numeroAttestation()
    try {
      await telechargerAttestation({
        nom: nom.trim(),
        note: progres.meilleureNoteExamen ?? 0,
        formateur: progres.formateur,
        datePratique: progres.datePratique,
        tournoi: regles.nomTournoi,
        numero,
      })
      maj({ attestationObtenue: true, nomAttestation: nom.trim(), numeroAttestation: numero })
    } finally {
      setOccupe(false)
    }
  }

  return (
    <main className="page">
      <p className="surtitre">Étape 4</p>
      <h1>Attestation</h1>

      {!debloquee ? (
        <>
          <p className="intro">Ton attestation se débloque quand tu as réussi l’examen et la pratique au tournoi.</p>
          <div className="conditions">
            {conditions.map((c) => (
              <Link key={c.lien} to={c.lien} className={`condition ${c.ok ? 'ok' : ''}`}>
                <span>{c.ok ? '✓' : '○'}</span> {c.texte}
              </Link>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="intro">Bravo ! Tu as réussi la formation. Télécharge ton attestation en PDF.</p>

          <div className="apercu-attestation">
            <div className="aa-bande">● TABLE DES MARQUEURS</div>
            <p className="aa-titre">ATTESTATION</p>
            <p className="aa-petit">remise à</p>
            <p className="aa-nom">{nom || '…'}</p>
            <div className="aa-blocs">
              <span><b>Examen</b>{progres.meilleureNoteExamen} %</span>
              <span><b>Pratique</b>{progres.formateur}</span>
              <span><b>Date</b>{dateLisible(progres.datePratique)}</span>
            </div>
            <p className="aa-slogan">APPRENDS. PRATIQUE. <span className="orange">RÉUSSIS.</span></p>
          </div>

          <label className="champ">
            <span>Nom écrit sur l’attestation</span>
            <input value={nom} onChange={(e) => setNom(e.target.value)} placeholder="Ton prénom et ton nom" autoComplete="name" />
            <small>Il reste sur ton appareil. Il n’est envoyé nulle part.</small>
          </label>
          <button className="bouton" disabled={!nom.trim() || occupe} onClick={telecharger}>
            {occupe ? 'Préparation…' : 'Télécharger mon attestation (PDF)'}
          </button>
          <p className="petit">Sur iPhone : le PDF s’ouvre. Touche le bouton Partager pour l’enregistrer dans Fichiers ou l’envoyer.</p>
        </>
      )}
    </main>
  )
}
