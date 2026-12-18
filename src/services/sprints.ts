import type { Sprint } from '@/types/models';
import { createCrudService } from './crud';
import { seedSprints } from './seed';

export const sprintsService = createCrudService<Sprint>('sprints', seedSprints);
