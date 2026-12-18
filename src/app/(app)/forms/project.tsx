import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { DateField } from '@/components/ui/date-field';
import { Field } from '@/components/ui/field';
import { FormScreen } from '@/components/ui/form-screen';
import { useCollection } from '@/hooks/use-collection';
import { projectsService } from '@/services/projects';
import { confirmDelete, notifyError } from '@/utils/confirm';

export default function ProjectForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { items } = useCollection(projectsService);
  const existing = items.find((p) => p.id === id);

  // On (ré)initialise le formulaire une seule fois quand le document arrive
  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [startDate, setStartDate] = useState(new Date().toISOString().slice(0, 10));
  const [technology, setTechnology] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (existing && loadedId !== existing.id) {
    setLoadedId(existing.id);
    setName(existing.name);
    setDescription(existing.description);
    setStartDate(existing.startDate);
    setTechnology(existing.technology);
  }

  const save = async () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Le nom est requis';
    if (!technology.trim()) e.technology = 'La technologie est requise';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    try {
      const data = { name: name.trim(), description: description.trim(), startDate, technology: technology.trim() };
      if (id) await projectsService.update(id, data);
      else await projectsService.create(data);
      router.back();
    } catch (err) {
      notifyError((err as Error).message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title={id ? 'Modifier le projet' : 'Nouveau projet'}
      saving={saving}
      onSave={save}
      onDelete={id ? () => confirmDelete('ce projet', async () => { await projectsService.remove(id); router.back(); }) : undefined}>
      <Field label="Nom" value={name} onChangeText={setName} error={errors.name} placeholder="Ex: Application e-commerce" />
      <Field label="Description" value={description} onChangeText={setDescription} multiline placeholder="Objectif du projet" />
      <DateField label="Date de début" value={startDate} onChange={setStartDate} />
      <Field label="Technologie principale" value={technology} onChangeText={setTechnology} error={errors.technology} placeholder="React Native, Node.js…" />
    </FormScreen>
  );
}
