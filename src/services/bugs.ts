import type { Bug } from '@/types/models';
import { createCrudService } from './crud';
import { seedBugs } from './seed';

export const bugsService = createCrudService<Bug>('bugs', seedBugs);
