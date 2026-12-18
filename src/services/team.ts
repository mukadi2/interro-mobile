import type { Member } from '@/types/models';
import { createCrudService } from './crud';
import { seedTeam } from './seed';

export const teamService = createCrudService<Member>('team', seedTeam);
