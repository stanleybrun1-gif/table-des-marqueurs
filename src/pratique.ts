// Compétences de la pratique au tournoi, reprises des leçons (aucune règle inventée).
// La formatrice ou le formateur les coche sur la feuille papier pendant un vrai match.
import type { Regles } from './regles'

export type GroupeCompetences = { id: string; poste: string; competences: string[] }

export function competences(r: Regles): GroupeCompetences[] {
  const groupes: GroupeCompetences[] = [
    { id: 'general', poste: 'À la table de marque', competences: [
      'Se présente à l’arbitre avant le match.',
      'Reste attentif ou attentive pendant tout le match.',
      'Prévient l’arbitre en cas de doute ou d’erreur, sans corriger en cachette.',
    ] },
    { id: 'marqueur', poste: 'Marqueuse / Marqueur', competences: [
      'Remplit le haut de la feuille (ligue, catégorie, lieu, date, heure de début).',
      'Vérifie la liste et les numéros de maillot avec chaque équipe.',
      'Écrit chaque panier dans le pointage cumulatif, avec le bon numéro.',
      'Écrit chaque faute pour la joueuse ou le joueur ET pour l’équipe.',
      'Barre les temps morts de la bonne équipe, dans la bonne demie.',
      'Dit à l’entraîneuse ou à l’entraîneur quand une joueuse ou un joueur a 4 fautes.',
      'Prévient l’arbitre quand une joueuse ou un joueur atteint le maximum de fautes.',
      'Fait les totaux, le pointage final et fait signer la feuille.',
    ] },
    { id: 'aide-marqueur', poste: 'Aide-marqueuse / Aide-marqueur', competences: [
      'Garde le tableau d’affichage à jour (pointage, fautes d’équipe, quart).',
      'Dit à voix haute le numéro et les points après chaque panier.',
      'Vérifie souvent que le tableau et la feuille sont pareils.',
    ] },
    { id: 'chronometreur', poste: 'Chronométreuse / Chronométreur', competences: [
      'Vérifie le chronomètre et la sirène avant le match.',
      'Arrête le chronomètre à chaque coup de sifflet.',
      'Redémarre le chronomètre au bon moment.',
      'Compte la durée des temps morts.',
      'Regarde l’arbitre, pas le ballon.',
    ] },
  ]
  if (r.chrono24 !== 'non') {
    groupes.push({ id: 'operateur-24', poste: 'Opératrice / Opérateur des 24 secondes', competences: [
      'Démarre le chronomètre des tirs quand une équipe prend le ballon.',
      'Le remet au départ quand l’autre équipe prend le ballon.',
      'L’arrête au coup de sifflet.',
    ] })
  }
  return groupes
}
