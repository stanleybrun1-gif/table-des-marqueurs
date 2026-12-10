import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { lecons, MOTS, type Lecon } from '../lecons'
import { MiniFeuille } from '../MiniFeuille'
import { useProgres } from '../progres'
import { reglesManquantes, useRegles } from '../regles'

export function ListeLecons() {
  const { regles } = useRegles()
  const { progres } = useProgres()
  const manquantes = reglesManquantes(regles)
  return (
    <main className="page">
      <p className="surtitre">Étape 1</p>
      <h1>Leçons</h1>
      <p className="intro">
        À la table de marque, chaque personne a un poste. Les 4 postes sont pour les filles et pour les garçons. Fais les 4 leçons : chacune finit par 3 questions.
      </p>
      {manquantes > 0 && (
        <Link to="/regles" className="avis">
          {manquantes} règle{manquantes > 1 ? 's' : ''} du tournoi pas encore remplie{manquantes > 1 ? 's' : ''}. Les leçons
          diront « selon le règlement du tournoi ». Remplir les règles →
        </Link>
      )}
      <details className="mots">
        <summary>Les mots à connaître ({MOTS.length})</summary>
        <dl>
          {MOTS.map(([mot, sens]) => (
            <div key={mot}><dt>{mot}</dt><dd>{sens}</dd></div>
          ))}
        </dl>
      </details>
      <div className="grille">
        {lecons(regles).map((l) => {
          const finie = progres.leconsFinies.includes(l.id)
          return (
            <Link key={l.id} to={`/lecons/${l.id}`} className={`carte ${finie ? 'carte-faite' : ''}`}>
              <span className="numero">{finie ? '✓' : l.icone}</span>
              <h3>{l.poste}</h3>
              <p>{l.role}</p>
            </Link>
          )
        })}
      </div>
    </main>
  )
}

function Quiz({ lecon, quandReussi }: { lecon: Lecon; quandReussi: () => void }) {
  const [reponses, setReponses] = useState<(number | null)[]>(lecon.quiz.map(() => null))
  const toutes = reponses.every((r) => r !== null)
  const bonnes = reponses.filter((r, i) => r === lecon.quiz[i].bonne).length
  const reussi = toutes && bonnes === lecon.quiz.length

  return (
    <section className="quiz">
      <h2>Vérifie ce que tu as appris</h2>
      {lecon.quiz.map((q, i) => (
        <div key={i} className="question">
          <p className="q-texte">{i + 1}. {q.question}</p>
          <div className="choix">
            {q.choix.map((c, j) => {
              const choisi = reponses[i] === j
              const etat = reponses[i] === null ? '' : j === q.bonne ? 'bon' : choisi ? 'mauvais' : 'eteint'
              return (
                <button
                  key={j}
                  className={`choix-bouton ${etat}`}
                  disabled={reponses[i] !== null}
                  onClick={() => setReponses((r) => r.map((v, k) => (k === i ? j : v)))}
                >
                  {c}
                </button>
              )
            })}
          </div>
          {reponses[i] !== null && (
            <p className={`explication ${reponses[i] === q.bonne ? 'bon' : 'mauvais'}`}>
              {reponses[i] === q.bonne ? 'Bonne réponse ! ' : 'Pas tout à fait. '}
              {q.explication}
            </p>
          )}
        </div>
      ))}
      {toutes && (reussi ? (
        <button className="bouton" onClick={quandReussi}>Leçon terminée ✓</button>
      ) : (
        <div>
          <p className="petit">{bonnes} sur {lecon.quiz.length}. Il faut toutes les bonnes réponses pour finir la leçon.</p>
          <button className="bouton bouton-clair" onClick={() => setReponses(lecon.quiz.map(() => null))}>
            Recommencer les questions
          </button>
        </div>
      ))}
    </section>
  )
}

export function PageLecon() {
  const { id } = useParams()
  const { regles } = useRegles()
  const { progres, maj } = useProgres()
  const toutes = lecons(regles)
  const index = toutes.findIndex((l) => l.id === id)
  const lecon = toutes[index]
  const [terminee, setTerminee] = useState(false)

  if (!lecon) return <ListeLecons />
  const suivante = toutes[index + 1]

  const finir = () => {
    if (!progres.leconsFinies.includes(lecon.id)) maj({ leconsFinies: [...progres.leconsFinies, lecon.id] })
    setTerminee(true)
  }

  return (
    <main className="page">
      <Link to="/lecons" className="retour">← Les leçons</Link>
      <p className="surtitre">Leçon {index + 1} sur {toutes.length}</p>
      <h1>{lecon.poste}</h1>
      <p className="intro">{lecon.role}</p>
      {lecon.avertissement && <div className="avis">{lecon.avertissement}</div>}

      {lecon.blocs.map((b) => (
        <section key={b.titre} className="bloc">
          <h2>{b.titre}</h2>
          <ul>{b.points.map((p) => <li key={p}>{p}</li>)}</ul>
          {b.zone && <MiniFeuille zone={b.zone} />}
        </section>
      ))}

      {terminee ? (
        <section className="quiz fini">
          <h2>Bravo{progres.prenom ? `, ${progres.prenom}` : ''} !</h2>
          <p className="intro">La leçon « {lecon.poste} » est terminée.</p>
          {suivante ? (
            <Link to={`/lecons/${suivante.id}`} className="bouton" onClick={() => setTerminee(false)}>
              Leçon suivante : {suivante.poste}
            </Link>
          ) : (
            <Link to="/examen" className="bouton">Passer à l’examen</Link>
          )}
        </section>
      ) : (
        <Quiz key={lecon.id} lecon={lecon} quandReussi={finir} />
      )}
    </main>
  )
}
