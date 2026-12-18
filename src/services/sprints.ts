import type { Sprint } from '@/types/models';
import { createCrudService } from './crud';

/** Collection Firestore « sprints ». */
export const sprintsService = createCrudService<Sprint>('sprints');
