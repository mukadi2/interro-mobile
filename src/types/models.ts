export type Entity = { id: string; createdAt?: number };

export type Project = Entity & {
  name: string;
  description: string;
  startDate: string; // ISO yyyy-mm-dd
  technology: string;
};

export const SPRINT_STATUSES = ['en_cours', 'termine'] as const;
export type SprintStatus = (typeof SPRINT_STATUSES)[number];
export const SPRINT_STATUS_LABEL: Record<SprintStatus, string> = {
  en_cours: 'En cours',
  termine: 'Terminé',
};
export type Sprint = Entity & {
  projectId: string;
  goal: string;
  endDate: string;
  status: SprintStatus;
};

export const PRIORITIES = ['High', 'Low'] as const;
export type Priority = (typeof PRIORITIES)[number];
export const TICKET_STATUSES = ['Backlog', 'Doing', 'Done'] as const;
export type TicketStatus = (typeof TICKET_STATUSES)[number];
export type Ticket = Entity & {
  title: string;
  priority: Priority;
  assigneeId: string; // id d'un membre de l'équipe ('' = non assigné)
  status: TicketStatus;
};

export const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'] as const;
export type Severity = (typeof SEVERITIES)[number];
export type Bug = Entity & {
  description: string;
  severity: Severity;
  screenshotUrl: string; // lien Firebase Storage ('' = aucune)
  ticketId: string;
};

export const ROLES = ['Product Owner', 'Scrum Master', 'Dev'] as const;
export type Role = (typeof ROLES)[number];
export type Member = Entity & {
  name: string;
  email: string;
  role: Role;
};
