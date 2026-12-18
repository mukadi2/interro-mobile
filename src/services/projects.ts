import type { Project } from '@/types/models';
import { createCrudService } from './crud';
import { seedProjects } from './seed';

export const projectsService = createCrudService<Project>('projects', seedProjects);
