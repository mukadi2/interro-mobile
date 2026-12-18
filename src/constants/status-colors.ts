import type { Severity, TicketStatus } from '@/types/models';
import { Palette } from './palette';

export const TICKET_COLOR: Record<TicketStatus, string> = {
  Backlog: Palette.grey,
  Doing: Palette.warning,
  Done: Palette.success,
};

export const SEVERITY_COLOR: Record<Severity, string> = {
  Low: Palette.grey,
  Medium: Palette.warning,
  High: Palette.danger,
  Critical: '#A3122A',
};
