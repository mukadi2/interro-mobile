import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { Chips } from '@/components/ui/chips';
import { Field } from '@/components/ui/field';
import { FormScreen } from '@/components/ui/form-screen';
import { useCollection } from '@/hooks/use-collection';
import { teamService } from '@/services/team';
import { ticketsService } from '@/services/tickets';
import { PRIORITIES, TICKET_STATUSES, type Priority, type TicketStatus } from '@/types/models';
import { confirmDelete, notifyError } from '@/utils/confirm';

const UNASSIGNED = '__none__';

export default function TicketForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { items } = useCollection(ticketsService);
  const { items: team } = useCollection(teamService);
  const existing = items.find((t) => t.id === id);

  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<Priority>('Low');
  const [assigneeId, setAssigneeId] = useState(UNASSIGNED);
  const [status, setStatus] = useState<TicketStatus>('Backlog');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (existing && loadedId !== existing.id) {
    setLoadedId(existing.id);
    setTitle(existing.title);
    setPriority(existing.priority);
    setAssigneeId(existing.assigneeId || UNASSIGNED);
    setStatus(existing.status);
  }

  const save = async () => {
    if (!title.trim()) return setErrors({ title: 'Le titre est requis' });
    setErrors({});
    setSaving(true);
    try {
      const data = { title: title.trim(), priority, assigneeId: assigneeId === UNASSIGNED ? '' : assigneeId, status };
      if (id) await ticketsService.update(id, data);
      else await ticketsService.create(data);
      router.back();
    } catch (err) {
      notifyError((err as Error).message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title={id ? 'Modifier le ticket' : 'Nouveau ticket'}
      saving={saving}
      onSave={save}
      onDelete={id ? () => confirmDelete('ce ticket', async () => { await ticketsService.remove(id); router.back(); }) : undefined}>
      <Field label="Titre" value={title} onChangeText={setTitle} error={errors.title} placeholder="Ex: Écran de connexion" />
      <Chips label="Priorité" value={priority} onChange={setPriority} options={PRIORITIES.map((p) => ({ value: p, label: p }))} />
      <Chips
        label="Développeur assigné"
        value={assigneeId}
        onChange={setAssigneeId}
        options={[{ value: UNASSIGNED, label: 'Non assigné' }, ...team.map((m) => ({ value: m.id, label: m.name }))]}
      />
      <Chips label="État" value={status} onChange={setStatus} options={TICKET_STATUSES.map((s) => ({ value: s, label: s }))} />
    </FormScreen>
  );
}
