import { useState } from 'react'
import { Link } from 'react-router-dom'
import { competences } from '../pratique'
import { useProgres } from '../progres'
import { useRegles } from '../regles'
import { NOTE_PASSAGE } from '../examen'

// La feuille papier : visible à l'écran et seule chose imprimée (voir @media print).
function FeuillePratique({ prenom, tournoi }: { prenom: string; tournoi: string }) {
  const { regles } = useRegles()
  return (
    <div className="feuille-pratique">
      <div className="fp-entete">
        <div>
          <strong>PRATIQUE À LA TABLE DE MARQUE</strong>
          <small>Table des marqueurs — Parcours Renaissance Montréal</small>
        </div>
        <span className="fp-ballon">●</span>
      </div>
      <div className="fp-infos">
        <span>Prénom : <b>{prenom || '________________'}</b></span>
        <span>Tournoi : <b>{tournoi || '________________'}</b></span>
        <span>Date du match : ____________</span>
        <span>Match : ____________ contre ____________</span>
      </div>
      <p className="fp-consigne">
        Formatrice ou formateur : cochez les compétences observées pendant le match, seulement pour les postes essayés.
      </p>
      {competences(regles).map((g) => (
        <table key={g.id} className="fp-table">
          <thead><tr><th>{g.poste}</th><th>Réussi</th><th>À revoir</th></tr></thead>
          <tbody>
            {g.competences.map((c) => (
              <tr key={c}><td>{c}</td><td className="fp-case">☐</td><td className="fp-case">☐</td></tr>
            ))}
          </tbody>
        </table>
      ))}
      <div className="fp-bas">
        <p><b>Pratique réussie :</b> ☐ Oui &nbsp;&nbsp; ☐ Pas encore</p>
        <p>Commentaires : ______________________________________________</p>
        <p>Nom de la formatrice ou du formateur : ___________________________</p>
        <p>Signature : ______________________ &nbsp; Date : ____________</p>
      </div>
    </div>
  )
}

export function PagePratique() {
  const { progres, maj } = useProgres()
  const { regles } = useRegles()
  const [formateur, setFormateur] = useState(progres.formateur)
  const [date, setDate] = useState(progres.datePratique)
  const [signee, setSignee] = useState(progres.pratiqueValidee)
  const examenOk = (progres.meilleureNoteExamen ?? 0) >= NOTE_PASSAGE

  const enregistrer = () => {
    maj({ pratiqueValidee: true, formateur: formateur.trim(), datePratique: date })
  }
  const peutEnregistrer = signee && formateur.trim() !== '' && date !== ''

  return (
    <main className="page">
      <div className="non-imprime">
        <p className="surtitre">Étape 3</p>
        <h1>Pratique au tournoi</h1>
        <p className="intro">Maintenant, on pratique pendant un vrai match. Voici comment faire :</p>
        <ol className="etapes-liste">
          <li><b>Imprime la feuille</b> plus bas (ou montre-la sur ton téléphone).</li>
          <li><b>Pendant un vrai match</b>, travaille à la table de marque.</li>
          <li><b>Ta formatrice ou ton formateur</b> coche tes compétences, puis signe la feuille.</li>
          <li><b>Écris son nom ici</b> pour débloquer ton attestation. Garde la feuille signée : c’est ta preuve.</li>
        </ol>
        {!examenOk && (
          <Link to="/examen" className="avis">Il faut aussi réussir l’examen ({NOTE_PASSAGE} %) pour avoir l’attestation. Aller à l’examen →</Link>
        )}
        <button className="bouton" onClick={() => window.print()}>Imprimer la feuille</button>
        <p className="petit">Sur iPhone : le bouton ouvre l’impression. Tu peux aussi l’enregistrer en PDF.</p>
      </div>

      <FeuillePratique prenom={progres.prenom} tournoi={regles.nomTournoi} />

      <section className="bloc non-imprime">
        <h2>Ma feuille est signée</h2>
        {progres.pratiqueValidee ? (
          <>
            <div className="avis avis-ok">
              Pratique validée par {progres.formateur} le {progres.datePratique} ✓
            </div>
            {examenOk
              ? <Link to="/attestation" className="bouton">Voir mon attestation</Link>
              : <Link to="/examen" className="bouton">Réussir l’examen</Link>}
            <button className="lien" onClick={() => maj({ pratiqueValidee: false })}>Modifier</button>
          </>
        ) : (
          <>
            <label className="champ">
              <span>Nom de ta formatrice ou de ton formateur</span>
              <input value={formateur} onChange={(e) => setFormateur(e.target.value)} placeholder="Ex. : Mme Tremblay" />
            </label>
            <label className="champ">
              <span>Date du match</span>
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>
            <label className="case-a-cocher">
              <input type="checkbox" checked={signee} onChange={(e) => setSignee(e.target.checked)} />
              <span>Ma feuille est signée et cochée « Pratique réussie : Oui ».</span>
            </label>
            <button className="bouton" disabled={!peutEnregistrer} onClick={enregistrer}>Enregistrer ma pratique</button>
          </>
        )}
      </section>
    </main>
  )
}
