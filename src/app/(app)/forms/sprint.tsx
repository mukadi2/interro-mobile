import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { Chips } from '@/components/ui/chips';
import { DateField } from '@/components/ui/date-field';
import { Field } from '@/components/ui/field';
import { FormScreen } from '@/components/ui/form-screen';
import { useCollection } from '@/hooks/use-collection';
import { projectsService } from '@/services/projects';
import { sprintsService } from '@/services/sprints';
import { SPRINT_STATUSES, SPRINT_STATUS_LABEL, type SprintStatus } from '@/types/models';
import { confirmDelete, notifyError } from '@/utils/confirm';

export default function SprintForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { items } = useCollection(sprintsService);
  const { items: projects } = useCollection(projectsService);
  const existing = items.find((s) => s.id === id);

  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [projectId, setProjectId] = useState('');
  const [goal, setGoal] = useState('');
  const [endDate, setEndDate] = useState(new Date().toISOString().slice(0, 10));
  const [status, setStatus] = useState<SprintStatus>('en_cours');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (existing && loadedId !== existing.id) {
    setLoadedId(existing.id);
    setProjectId(existing.projectId);
    setGoal(existing.goal);
    setEndDate(existing.endDate);
    setStatus(existing.status);
  }

  const save = async () => {
    const e: Record<string, string> = {};
    if (!projectId) e.projectId = 'Choisissez un projet';
    if (!goal.trim()) e.goal = "L'objectif est requis";
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    try {
      const data = { projectId, goal: goal.trim(), endDate, status };
      if (id) await sprintsService.update(id, data);
      else await sprintsService.create(data);
      router.back();
    } catch (err) {
      notifyError((err as Error).message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title={id ? 'Modifier le sprint' : 'Nouveau sprint'}
      saving={saving}
      onSave={save}
      onDelete={id ? () => confirmDelete('ce sprint', async () => { await sprintsService.remove(id); router.back(); }) : undefined}>
      <Chips label="Projet" value={projectId} onChange={setProjectId} error={errors.projectId} options={projects.map((p) => ({ value: p.id, label: p.name }))} />
      <Field label="Objectif" value={goal} onChangeText={setGoal} error={errors.goal} multiline placeholder="Ex: Livrer l'authentification" />
      <DateField label="Date de fin" value={endDate} onChange={setEndDate} />
      <Chips label="Statut" value={status} onChange={setStatus} options={SPRINT_STATUSES.map((s) => ({ value: s, label: SPRINT_STATUS_LABEL[s] }))} />
    </FormScreen>
  );
}
