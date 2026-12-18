/**
 * Données de démonstration (maquette). Les ids sont fixes pour que les
 * références entre collections (projectId, assigneeId, ticketId) restent valides.
 */
import type { Bug, Member, Project, Sprint, Ticket } from '@/types/models';

export const seedProjects: Project[] = [
  { id: 'p1', name: 'Application e-commerce', description: 'Boutique mobile avec panier et paiement.', startDate: '2026-10-05', technology: 'React Native' },
  { id: 'p2', name: 'Portail étudiant', description: 'Consultation des notes et horaires.', startDate: '2026-11-12', technology: 'Node.js' },
];

export const seedTeam: Member[] = [
  { id: 'm1', name: 'Alice Kabongo', email: 'alice@exemple.com', role: 'Product Owner' },
  { id: 'm2', name: 'Bob Ilunga', email: 'bob@exemple.com', role: 'Scrum Master' },
  { id: 'm3', name: 'Chantal Mwamba', email: 'chantal@exemple.com', role: 'Dev' },
];

export const seedSprints: Sprint[] = [
  { id: 's1', projectId: 'p1', goal: "Livrer l'authentification et le catalogue", endDate: '2026-12-20', status: 'en_cours' },
  { id: 's2', projectId: 'p2', goal: 'Maquettes et base de données', endDate: '2026-11-30', status: 'termine' },
];

export const seedTickets: Ticket[] = [
  { id: 't1', title: 'Écran de connexion', priority: 'High', assigneeId: 'm3', status: 'Doing' },
  { id: 't2', title: 'Liste des produits', priority: 'High', assigneeId: 'm3', status: 'Backlog' },
  { id: 't3', title: 'Charte graphique', priority: 'Low', assigneeId: 'm1', status: 'Done' },
];

export const seedBugs: Bug[] = [
  { id: 'b1', description: "Crash au clic sur « Se connecter » avec un email vide.", severity: 'High', screenshotUrl: '', ticketId: 't1' },
];
