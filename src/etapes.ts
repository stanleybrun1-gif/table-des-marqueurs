// Liste unique des sections de l'appli : sert au menu, à l'accueil et aux routes.
// Version courte (2026-12-03) : vidéo, simulateur et espace formateur repoussés.
export type Section = {
  chemin: string
  numero?: number // les 4 étapes du parcours ont un numéro
  titre: string
  court: string // nom dans le menu du bas
  icone: string
  resume: string
}

export const ETAPES: Section[] = [
  { chemin: '/lecons', numero: 1, titre: 'Leçons', court: 'Leçons', icone: '✎',
    resume: 'Les 4 postes de la table de marque : feuille de match, tableau d’affichage, chronomètre du match et chronomètre des tirs.' },
  { chemin: '/examen', numero: 2, titre: 'Examen', court: 'Examen', icone: '✓',
    resume: '15 questions, avec la correction et les explications. Il faut 80 % pour réussir. Tu peux recommencer.' },
  { chemin: '/pratique', numero: 3, titre: 'Pratique au tournoi', court: 'Pratique', icone: '★',
    resume: 'Une feuille de compétences à imprimer. Pendant un vrai match, ta formatrice ou ton formateur la remplit et la signe.' },
  { chemin: '/attestation', numero: 4, titre: 'Attestation', court: 'Attestation', icone: '◆',
    resume: 'Quand l’examen et la pratique sont réussis, tu télécharges ton attestation en PDF.' },
]

export const OUTILS: Section[] = [
  { chemin: '/regles', titre: 'Règles du tournoi', court: 'Règles', icone: '⚙',
    resume: 'Durée des quarts, fautes, temps morts, chronomètre des tirs : à remplir avec le règlement du tournoi scolaire.' },
]
