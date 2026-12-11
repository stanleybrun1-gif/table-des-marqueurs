import { GROUPES, type Signe } from '../signes'

// Petit bonhomme dessiné : corps fixe, bras et indices qui changent selon le signe.
function Dessin({ s }: { s: Signe }) {
  return (
    <svg viewBox="0 0 100 112" className="signe-dessin" role="img" aria-label={s.geste}>
      <g stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <circle cx="50" cy="18" r="9" />
        <line x1="50" y1="27" x2="50" y2="72" />
        <polyline points="50,72 40,106" />
        <polyline points="50,72 60,106" />
        {s.bras.map((b, i) => (
          <polyline key={i} points={b.map((p) => p.join(',')).join(' ')} />
        ))}
      </g>
      {s.forme === 'T' && (
        <g stroke="var(--orange)" strokeWidth="5" strokeLinecap="round">
          <line x1="36" y1="42" x2="64" y2="42" />
          <line x1="50" y1="42" x2="50" y2="60" />
        </g>
      )}
      <g stroke="var(--orange)" strokeWidth="3" fill="none" strokeLinecap="round">
        {s.fleche === 'bas' && <path d="M88 16 V40 M82 34 L88 41 L94 34" />}
        {s.fleche === 'tourne' && <path d="M66 6 A10 6 0 1 0 86 4 M86 4 L88 11 M86 4 L79 5" />}
        {s.fleche === 'cote' && <path d="M14 76 H86 M20 71 L14 76 L20 81 M80 71 L86 76 L80 81" />}
      </g>
      {s.etiquettes?.map((e, i) => (
        <text key={i} x={e.x} y={e.y} className="signe-etiquette" textAnchor="middle" dominantBaseline="middle">
          {e.texte}
        </text>
      ))}
    </svg>
  )
}

export function PageSignes() {
  return (
    <main className="page">
      <p className="surtitre">Outil</p>
      <h1>Signes des arbitres</h1>
      <p className="intro">
        Voici les gestes que l’arbitre fait vers la table, et ce que tu fais quand tu les vois. Ce sont les signes
        officiels de la FIBA (Fédération internationale de basketball). Avant le match, demande à l’arbitre s’il ou
        elle utilise d’autres signes.
      </p>
      {GROUPES.map((g) => (
        <section key={g.titre}>
          <h2>{g.titre}</h2>
          <div className="signes-grille">
            {g.signes.map((s) => (
              <article key={s.id} className="signe-carte">
                <Dessin s={s} />
                <div>
                  <h3>{s.titre}</h3>
                  <p className="signe-geste">{s.geste}</p>
                  <p className="signe-table"><b>À la table :</b> {s.table}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </main>
  )
}
