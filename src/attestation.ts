// Fabrique l'attestation en PDF, sur l'appareil (aucun serveur).
// Polices standard du PDF : on remplace ’ par ' (caractère absent de ces polices).

export type InfosAttestation = {
  nom: string
  note: number
  formateur: string
  datePratique: string // AAAA-MM-JJ
  tournoi: string
  numero: string
}

const NOIR: [number, number, number] = [11, 11, 11]
const ORANGE: [number, number, number] = [242, 107, 29]
const GRIS: [number, number, number] = [110, 110, 110]

const propre = (t: string) => t.replace(/[’‘]/g, "'").replace(/[«»]/g, '"')

export function dateLisible(iso: string): string {
  if (!iso) return ''
  const [a, m, j] = iso.split('-').map(Number)
  return new Date(a, m - 1, j).toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function numeroAttestation(): string {
  const d = new Date()
  const hasard = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `TM-${d.getFullYear()}-${hasard}`
}

export async function telechargerAttestation(i: InfosAttestation) {
  const { jsPDF } = await import('jspdf') // chargé seulement quand on en a besoin
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'letter' })
  const L = 279.4
  const H = 215.9
  const centre = (texte: string, y: number) => doc.text(propre(texte), L / 2, y, { align: 'center' })

  // Cadre et bandes
  doc.setFillColor(...NOIR)
  doc.rect(0, 0, L, 30, 'F')
  doc.rect(0, H - 16, L, 16, 'F')
  doc.setFillColor(...ORANGE)
  doc.rect(0, 30, L, 2.5, 'F')
  doc.rect(0, H - 18.5, L, 2.5, 'F')

  // Ballon
  doc.setFillColor(...ORANGE)
  doc.circle(24, 15, 9, 'F')
  doc.setDrawColor(...NOIR)
  doc.setLineWidth(0.8)
  doc.line(15, 15, 33, 15)
  doc.line(24, 6, 24, 24)

  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.text('TABLE DES MARQUEURS', 38, 14)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(10)
  doc.text(propre('Parcours Renaissance Montréal (OBNL)'), 38, 20.5)

  // Corps
  doc.setTextColor(...ORANGE)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(34)
  centre('ATTESTATION', 58)

  doc.setTextColor(...NOIR)
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(13)
  centre('Cette attestation est remise à', 74)

  doc.setFont('helvetica', 'bold')
  doc.setFontSize(30)
  centre(i.nom, 92)
  doc.setDrawColor(...ORANGE)
  doc.setLineWidth(0.6)
  doc.line(L / 2 - 70, 96, L / 2 + 70, 96)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(13)
  centre('pour avoir réussi la formation à la table de marque de basketball :', 110)
  doc.setFontSize(11)
  doc.setTextColor(...GRIS)
  centre('marqueuse / marqueur  ·  aide-marqueuse / aide-marqueur  ·  chronométreuse / chronométreur', 118)
  centre('opératrice / opérateur du chronomètre des tirs', 124)

  // Trois blocs : examen, pratique, tournoi
  const blocs: [string, string][] = [
    ['EXAMEN RÉUSSI', `${i.note} %`],
    ['PRATIQUE SUPERVISÉE', i.formateur],
    ['DATE DE LA PRATIQUE', dateLisible(i.datePratique)],
  ]
  const largeur = 70
  const depart = L / 2 - (largeur * 3 + 16) / 2
  blocs.forEach(([titre, valeur], k) => {
    const x = depart + k * (largeur + 8)
    doc.setDrawColor(220, 220, 220)
    doc.setLineWidth(0.4)
    doc.roundedRect(x, 134, largeur, 24, 3, 3, 'S')
    doc.setTextColor(...ORANGE)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8.5)
    doc.text(propre(titre), x + largeur / 2, 142, { align: 'center' })
    doc.setTextColor(...NOIR)
    doc.setFontSize(12.5)
    const v = doc.splitTextToSize(propre(valeur), largeur - 6)
    doc.text(v[0] ?? '', x + largeur / 2, 151, { align: 'center' })
  })

  if (i.tournoi) {
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10.5)
    doc.setTextColor(...GRIS)
    centre(`Tournoi : ${i.tournoi}`, 167)
  }

  // Slogan et pied
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(15)
  doc.setTextColor(...NOIR)
  const slogan = 'APPRENDS.  PRATIQUE.  '
  const w1 = doc.getTextWidth(slogan)
  const w2 = doc.getTextWidth('RÉUSSIS.')
  const x0 = L / 2 - (w1 + w2) / 2
  doc.text(slogan, x0, 182)
  doc.setTextColor(...ORANGE)
  doc.text(propre('RÉUSSIS.'), x0 + w1, 182)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(9)
  doc.setTextColor(255, 255, 255)
  doc.text(propre(`No ${i.numero}`), 12, H - 6.5)
  doc.text(propre(`Remise le ${new Date().toLocaleDateString('fr-CA', { day: 'numeric', month: 'long', year: 'numeric' })}`), L - 12, H - 6.5, { align: 'right' })

  const fichier = `Attestation table de marque - ${i.nom}.pdf`.replace(/[\\/:*?"<>|]/g, '')
  doc.save(fichier)
}
