import type { Ticket } from '@/types/models';
import { createCrudService } from './crud';
import { seedTickets } from './seed';

export const ticketsService = createCrudService<Ticket>('tickets', seedTickets);
