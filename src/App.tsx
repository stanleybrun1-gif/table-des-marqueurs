import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { ETAPES, OUTILS, type Section } from './etapes'
import { etapesFinies, useProgres } from './progres'
import { ListeLecons, PageLecon } from './pages/Lecons'
import { PageRegles } from './pages/Regles'
import { PageExamen } from './pages/Examen'
import { PagePratique } from './pages/Pratique'
import { PageAttestation } from './pages/Attestation'
import { PageSignes } from './pages/Signes'
import { estExemple, ouvrirExemple, quitterExemple } from './exemple'
import './App.css'

function Entete() {
  return (
    <header className="entete">
      {estExemple() && (
        <div className="bandeau-exemple">
          <span>MODE EXEMPLE — tout est inventé, rien n’est sauvegardé.</span>
          <button onClick={quitterExemple}>Quitter</button>
        </div>
      )}
      <Link to="/" className="marque">
        <span className="ballon" aria-hidden>●</span>
        <span>
          <strong>Table des marqueurs</strong>
          <small>Parcours Basketball</small>
        </span>
      </Link>
    </header>
  )
}

// Menu du bas, toujours visible (pratique au pouce sur iPhone).
function MenuBas() {
  const liens: Section[] = [
    { chemin: '/', titre: 'Accueil', court: 'Accueil', icone: '⌂', resume: '' },
    ...ETAPES.slice(0, 3),
    OUTILS[0],
  ]
  return (
    <nav className="menu-bas" aria-label="Menu principal">
      {liens.map((s) => (
        <NavLink key={s.chemin} to={s.chemin} end={s.chemin === '/'} className="menu-lien">
          <span className="menu-icone" aria-hidden>{s.icone}</span>
          <span>{s.court}</span>
        </NavLink>
      ))}
    </nav>
  )
}

function Accueil() {
  const { progres, maj } = useProgres()
  const finies = etapesFinies(progres)
  const nbFinies = finies.filter(Boolean).length
  const prochaine = ETAPES[finies.findIndex((f) => !f)] ?? ETAPES[3]

  return (
    <main className="page">
      <section className="heros">
        <p className="slogan">
          <span>APPRENDS.</span> <span>PRATIQUE.</span> <span className="orange">RÉUSSIS.</span>
        </p>
        <p className="intro">
          Apprends à travailler à la table de marque pendant les tournois scolaires de basketball. C’est gratuit.
        </p>
        <label className="prenom">
          Ton prénom
          <input
            value={progres.prenom}
            onChange={(e) => maj({ prenom: e.target.value })}
            placeholder="Ex. : Maya"
            autoComplete="given-name"
          />
        </label>
        <div className="barre" aria-label={`${nbFinies} étapes sur 4 terminées`}>
          {finies.map((f, i) => (
            <span key={i} className={f ? 'faite' : ''} />
          ))}
        </div>
        <p className="petit">{nbFinies} étape{nbFinies > 1 ? 's' : ''} sur 4 terminée{nbFinies > 1 ? 's' : ''}</p>
        <Link to={prochaine.chemin} className="bouton">
          {nbFinies === 0 ? 'Commencer' : 'Continuer'} : {prochaine.titre}
        </Link>
      </section>

      <h2>Les 4 étapes</h2>
      <div className="grille">
        {ETAPES.map((s, i) => (
          <Link key={s.chemin} to={s.chemin} className={`carte ${finies[i] ? 'carte-faite' : ''}`}>
            <span className="numero">{finies[i] ? '✓' : s.numero}</span>
            <h3>{s.titre}</h3>
            <p>{s.resume}</p>
          </Link>
        ))}
      </div>

      <h2>Outils</h2>
      <div className="grille">
        {OUTILS.map((s) => (
          <Link key={s.chemin} to={s.chemin} className="carte carte-outil">
            <span className="numero">{s.icone}</span>
            <h3>{s.titre}</h3>
            <p>{s.resume}</p>
          </Link>
        ))}
      </div>

      {!estExemple() && (
        <button className="lien lien-exemple" onClick={ouvrirExemple}>Voir un exemple tout rempli</button>
      )}
      <p className="pied">Gratuit · Sans compte · Tes progrès restent sur ton appareil.</p>
    </main>
  )
}

function RemonterEnHaut() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

export default function App() {
  return (
    <div className="appli">
      <RemonterEnHaut />
      <Entete />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/lecons" element={<ListeLecons />} />
        <Route path="/lecons/:id" element={<PageLecon />} />
        <Route path="/regles" element={<PageRegles />} />
        <Route path="/examen" element={<PageExamen />} />
        <Route path="/pratique" element={<PagePratique />} />
        <Route path="/attestation" element={<PageAttestation />} />
        <Route path="/signes" element={<PageSignes />} />
        <Route path="*" element={<Accueil />} />
      </Routes>
      <MenuBas />
    </div>
  )
}
