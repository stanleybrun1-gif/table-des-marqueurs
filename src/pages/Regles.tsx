import { useRegles, type Regles } from '../regles'

type ChampNombre = { cle: keyof Regles; titre: string; unite: string; aide?: string }

const NOMBRES: ChampNombre[] = [
  { cle: 'nbQuarts', titre: 'Nombre de quarts', unite: 'quarts', aide: 'La feuille RSEQ a 4 quarts.' },
  { cle: 'dureeQuart', titre: 'Durée d’un quart', unite: 'minutes' },
  { cle: 'dureeProlongation', titre: 'Durée d’une prolongation', unite: 'minutes' },
  { cle: 'fautesJoueurMax', titre: 'Nombre de fautes pour sortir du match', unite: 'fautes', aide: 'Dans nos tournois : 5 fautes.' },
  { cle: 'fautesEquipeBonus', titre: 'À quelle faute d’équipe (dans un quart) l’autre équipe est en bonus', unite: 'e faute', aide: 'Dans nos tournois : à partir de la 6e faute d’équipe dans un quart.' },
  { cle: 'tempsMorts1reDemie', titre: 'Temps morts en 1re demie', unite: 'par équipe', aide: 'La feuille RSEQ a 2 cases.' },
  { cle: 'tempsMorts2eDemie', titre: 'Temps morts en 2e demie', unite: 'par équipe', aide: 'La feuille RSEQ a 3 cases.' },
  { cle: 'tempsMortsProlongation', titre: 'Temps morts par prolongation', unite: 'par équipe', aide: 'La feuille RSEQ a 1 case.' },
]

export function PageRegles() {
  const { regles, maj, remettre } = useRegles()

  const nombre = (c: ChampNombre) => {
    const v = regles[c.cle] as number | null
    return (
      <label key={c.cle} className="champ">
        <span>{c.titre}</span>
        <span className="champ-ligne">
          <input
            type="number" inputMode="numeric" min={0}
            value={v ?? ''}
            placeholder="?"
            onChange={(e) => maj({ [c.cle]: e.target.value === '' ? null : Number(e.target.value) } as Partial<Regles>)}
          />
          <small>{c.unite}</small>
        </span>
        {c.aide && <small className="aide">{c.aide}</small>}
      </label>
    )
  }

  return (
    <main className="page">
      <p className="surtitre">Outil</p>
      <h1>Règles du tournoi</h1>
      <p className="intro">
        Remplis ces cases avec le règlement de ton tournoi scolaire. Demande-le aux responsables du tournoi ou à l’arbitre.
        Laisse vide ce que tu ne sais pas : les leçons diront « selon le règlement du tournoi ».
      </p>

      <label className="champ">
        <span>Nom du tournoi</span>
        <input value={regles.nomTournoi} onChange={(e) => maj({ nomTournoi: e.target.value })} placeholder="Ex. : Tournoi scolaire de décembre" />
      </label>

      <div className="champs">{NOMBRES.map(nombre)}</div>

      <fieldset className="champ">
        <legend>Le tournoi utilise-t-il le chronomètre des tirs (24 secondes) ?</legend>
        <div className="choix-ligne">
          {(['oui', 'non', null] as const).map((o) => (
            <button key={String(o)} className={`pastille ${regles.chrono24 === o ? 'pastille-on' : ''}`} onClick={() => maj({ chrono24: o })}>
              {o === null ? 'Je ne sais pas' : o === 'oui' ? 'Oui' : 'Non'}
            </button>
          ))}
        </div>
      </fieldset>
      {regles.chrono24 === 'oui' && nombre({ cle: 'dureeTir', titre: 'Temps pour tirer', unite: 'secondes' })}

      <label className="champ">
        <span>Après un panier, quand le chronomètre s’arrête-t-il ?</span>
        <input value={regles.chronoArreteFin} onChange={(e) => maj({ chronoArreteFin: e.target.value })} placeholder="À recopier du règlement" />
      </label>

      <label className="champ">
        <span>Autres notes du règlement</span>
        <textarea rows={3} value={regles.notes} onChange={(e) => maj({ notes: e.target.value })} />
      </label>

      <button className="bouton bouton-clair" onClick={remettre}>Tout remettre comme au départ</button>
      <p className="petit">Ces règles sont gardées sur cet appareil.</p>
    </main>
  )
}
