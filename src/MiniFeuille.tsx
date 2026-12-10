// Feuille de match redessinée et simplifiée, inspirée de la feuille RSEQ.
// Noms inventés (prénom seulement) : on ne montre jamais une vraie feuille avec des mineurs.
import type { Zone } from './lecons'

const JOUEURS = [
  { no: 4, prenom: 'Léa', fautes: 1, q: ['2', '', '3', ''] },
  { no: 7, prenom: 'Samuel', fautes: 2, q: ['', '2', '', '2'] },
  { no: 12, prenom: 'Maya', fautes: 0, q: ['2 2', '1 2', '2', ''] },
  { no: 23, prenom: 'Karim', fautes: 3, q: ['', '3', '', '2 1'] },
]
const CUMUL = [
  { pts: 2, no: 4 }, { pts: 4, no: 12 }, { pts: 6, no: 12 }, { pts: 7, no: 12 },
  { pts: 10, no: 23 }, { pts: 12, no: 7 }, { pts: 14, no: 12 },
]

export function MiniFeuille({ zone }: { zone?: Zone }) {
  const z = (nom: Zone) => `mf-zone ${zone === nom ? 'mf-active' : zone ? 'mf-pale' : ''}`
  return (
    <figure className="mini-feuille" aria-label="Feuille de match d’exemple">
      <div className={z('entete')}>
        <div className="mf-titre">FEUILLE DE MATCH — exemple</div>
        <div className="mf-ligne"><span>Ligue : Tournoi scolaire</span><span>Catégorie : Cadet</span></div>
        <div className="mf-ligne"><span>Lieu : École exemple</span><span>Date : ____ · Début : ____</span></div>
        <div className="mf-ligne"><span>Équipe locale : Les Comètes</span></div>
      </div>
      <div className="mf-deux">
        <div className={z('temps-morts')}>
          <div className="mf-etiquette">Temps morts</div>
          <div className="mf-cases"><span className="x">1</span><span>2</span><b>|</b><span>1</span><span>2</span><span>3</span><b>|</b><span>P</span></div>
        </div>
        <div className={z('fautes-equipe')}>
          <div className="mf-etiquette">Fautes d’équipe</div>
          <div className="mf-cases"><em>1Q</em><span className="x">1</span><span className="x">2</span><span>3</span><span>4</span><span>5</span></div>
          <div className="mf-cases"><em>2Q</em><span className="x">1</span><span>2</span><span>3</span><span>4</span><span>5</span></div>
        </div>
      </div>
      <div className={z('joueurs')}>
        <table className="mf-table">
          <thead><tr><th>#</th><th>Nom</th><th>Fautes</th><th>1Q</th><th>2Q</th><th>3Q</th><th>4Q</th></tr></thead>
          <tbody>
            {JOUEURS.map((j) => (
              <tr key={j.no}>
                <td>{j.no}</td><td>{j.prenom}</td>
                <td>{'■'.repeat(j.fautes)}{'□'.repeat(5 - j.fautes)}</td>
                {j.q.map((p, i) => <td key={i}>{p}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={z('pointage')}>
        <div className="mf-etiquette">Pointage cumulatif — Local</div>
        <div className="mf-cumul">
          {CUMUL.map((c) => (
            <span key={c.pts}><b>{c.pts}</b><small>{c.no}</small></span>
          ))}
          <span><b>…</b><small /></span>
        </div>
      </div>
      <div className="mf-deux">
        <div className={z('totaux')}>
          <div className="mf-etiquette">Pointage</div>
          <div className="mf-ligne"><span>1re demie : ___</span><span>Final : ___</span></div>
        </div>
        <div className={z('signatures')}>
          <div className="mf-etiquette">Signatures</div>
          <div className="mf-ligne"><span>Marqueur ____</span><span>Chronométreur ____</span><span>Arbitres ____</span><span>Entraîneurs ____</span></div>
        </div>
      </div>
    </figure>
  )
}
