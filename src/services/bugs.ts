import type { Bug } from '@/types/models';
import { createCrudService } from './crud';

/** Collection Firestore « bugs ». */
export const bugsService = createCrudService<Bug>('bugs');
