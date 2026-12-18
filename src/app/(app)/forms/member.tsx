import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';

import { Chips } from '@/components/ui/chips';
import { Field } from '@/components/ui/field';
import { FormScreen } from '@/components/ui/form-screen';
import { useCollection } from '@/hooks/use-collection';
import { teamService } from '@/services/team';
import { ROLES, type Role } from '@/types/models';
import { confirmDelete, notifyError } from '@/utils/confirm';

export default function MemberForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { items } = useCollection(teamService);
  const existing = items.find((m) => m.id === id);

  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<Role>('Dev');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (existing && loadedId !== existing.id) {
    setLoadedId(existing.id);
    setName(existing.name);
    setEmail(existing.email);
    setRole(existing.role);
  }

  const save = async () => {
    const e: Record<string, string> = {};
    if (!name.trim()) e.name = 'Le nom est requis';
    if (email.trim() && !/^\S+@\S+\.\S+$/.test(email.trim())) e.email = 'Email invalide';
    setErrors(e);
    if (Object.keys(e).length) return;
    setSaving(true);
    try {
      const data = { name: name.trim(), email: email.trim(), role };
      if (id) await teamService.update(id, data);
      else await teamService.create(data);
      router.back();
    } catch (err) {
      notifyError((err as Error).message);
      setSaving(false);
    }
  };

  return (
    <FormScreen
      title={id ? 'Modifier le membre' : 'Nouveau membre'}
      saving={saving}
      onSave={save}
      onDelete={id ? () => confirmDelete('ce membre', async () => { await teamService.remove(id); router.back(); }) : undefined}>
      <Field label="Nom" value={name} onChangeText={setName} error={errors.name} placeholder="Jean Dupont" />
      <Field label="Email" value={email} onChangeText={setEmail} error={errors.email} autoCapitalize="none" keyboardType="email-address" placeholder="jean@exemple.com" />
      <Chips label="Rôle" value={role} onChange={setRole} options={ROLES.map((r) => ({ value: r, label: r }))} />
    </FormScreen>
  );
}
