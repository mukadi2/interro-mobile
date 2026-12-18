import type { Member } from '@/types/models';
import { createCrudService } from './crud';

/** Collection Firestore « team ». */
export const teamService = createCrudService<Member>('team');
