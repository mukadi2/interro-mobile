import type { Project } from '@/types/models';
import { createCrudService } from './crud';

/** Collection Firestore « projects ». */
export const projectsService = createCrudService<Project>('projects');
