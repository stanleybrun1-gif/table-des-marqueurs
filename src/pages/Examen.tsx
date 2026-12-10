import { useState } from 'react'
import { Link } from 'react-router-dom'
import { NB_QUESTIONS, NOTE_PASSAGE, tirerExamen, type QuestionTiree } from '../examen'
import { NB_POSTES, useProgres } from '../progres'

type Etat = 'accueil' | 'en-cours' | 'resultat'

export function PageExamen() {
  const { progres, maj } = useProgres()
  const [etat, setEtat] = useState<Etat>('accueil')
  const [questions, setQuestions] = useState<QuestionTiree[]>([])
  const [reponses, setReponses] = useState<string[]>([])
  const [choisi, setChoisi] = useState<string | null>(null)

  const commencer = () => {
    setQuestions(tirerExamen())
    setReponses([])
    setChoisi(null)
    setEtat('en-cours')
    window.scrollTo(0, 0)
  }

  const suivante = () => {
    if (choisi === null) return
    const toutes = [...reponses, choisi]
    setReponses(toutes)
    setChoisi(null)
    window.scrollTo(0, 0)
    if (toutes.length === questions.length) {
      const note = Math.round((toutes.filter((r, i) => r === questions[i].bonne).length / questions.length) * 100)
      maj({ meilleureNoteExamen: Math.max(note, progres.meilleureNoteExamen ?? 0) })
      setEtat('resultat')
    }
  }

  if (etat === 'accueil') {
    const leconsOk = progres.leconsFinies.length >= NB_POSTES
    return (
      <main className="page">
        <p className="surtitre">Étape 2</p>
        <h1>Examen</h1>
        <p className="intro">
          {NB_QUESTIONS} questions : des questions à choix de réponses et des mises en situation. Il faut {NOTE_PASSAGE} % pour réussir
          ({Math.ceil((NB_QUESTIONS * NOTE_PASSAGE) / 100)} bonnes réponses sur {NB_QUESTIONS}). Tu vois la correction à la fin. Tu peux recommencer autant de fois que tu veux.
        </p>
        {progres.meilleureNoteExamen !== null && (
          <div className={`avis ${progres.meilleureNoteExamen >= NOTE_PASSAGE ? 'avis-ok' : ''}`}>
            Ta meilleure note : {progres.meilleureNoteExamen} %
            {progres.meilleureNoteExamen >= NOTE_PASSAGE ? ' — examen réussi ✓' : ''}
          </div>
        )}
        {!leconsOk && (
          <Link to="/lecons" className="avis">
            Conseil : finis d’abord les 4 leçons ({progres.leconsFinies.length} sur 4 faites). Aller aux leçons →
          </Link>
        )}
        <button className="bouton" onClick={commencer}>
          {progres.meilleureNoteExamen === null ? 'Commencer l’examen' : 'Repasser l’examen'}
        </button>
      </main>
    )
  }

  if (etat === 'en-cours') {
    const i = reponses.length
    const q = questions[i]
    return (
      <main className="page">
        <div className="exam-haut">
          <span>Question {i + 1} sur {questions.length}</span>
          <button className="lien" onClick={() => setEtat('accueil')}>Arrêter</button>
        </div>
        <div className="barre-exam"><span style={{ width: `${(i / questions.length) * 100}%` }} /></div>
        <div className="question">
          <p className="surtitre">{q.type === 'situation' ? 'Mise en situation' : 'Question'}</p>
          <p className="q-texte">{q.question}</p>
          <div className="choix">
            {q.choix.map((c) => (
              <button key={c} className={`choix-bouton ${choisi === c ? 'choisi' : ''}`} onClick={() => setChoisi(c)}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <button className="bouton" disabled={choisi === null} onClick={suivante}>
          {i + 1 === questions.length ? 'Voir mon résultat' : 'Question suivante'}
        </button>
      </main>
    )
  }

  // Résultat + correction
  const bonnes = reponses.filter((r, i) => r === questions[i].bonne).length
  const note = Math.round((bonnes / questions.length) * 100)
  const reussi = note >= NOTE_PASSAGE
  return (
    <main className="page">
      <section className={`resultat ${reussi ? 'reussi' : 'rate'}`}>
        <p className="gros-chiffre">{note} %</p>
        <p>{bonnes} bonnes réponses sur {questions.length}</p>
        <h2>{reussi ? `Examen réussi${progres.prenom ? `, ${progres.prenom}` : ''} !` : 'Pas encore réussi'}</h2>
        <p className="petit">
          {reussi ? 'Prochaine étape : la pratique pendant un vrai match.' : `Il faut ${NOTE_PASSAGE} %. Relis la correction, puis recommence.`}
        </p>
        <div className="boutons">
          {reussi && <Link to="/pratique" className="bouton">Passer à la pratique</Link>}
          <button className={`bouton ${reussi ? 'bouton-clair' : ''}`} onClick={commencer}>Recommencer</button>
        </div>
      </section>

      <h2>Correction</h2>
      {questions.map((q, i) => {
        const bon = reponses[i] === q.bonne
        return (
          <div key={i} className={`question correction ${bon ? 'bon' : 'mauvais'}`}>
            <p className="q-texte">{bon ? '✓' : '✗'} {i + 1}. {q.question}</p>
            {!bon && <p className="ta-reponse">Ta réponse : {reponses[i]}</p>}
            <p className="la-reponse">Bonne réponse : {q.bonne}</p>
            <p className="petit">{q.explication}</p>
          </div>
        )
      })}
    </main>
  )
}
