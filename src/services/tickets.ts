import type { Ticket } from '@/types/models';
import { createCrudService } from './crud';

/** Collection Firestore « tickets ». */
export const ticketsService = createCrudService<Ticket>('tickets');
