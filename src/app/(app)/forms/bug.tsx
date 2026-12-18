import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Chips } from '@/components/ui/chips';
import { Field } from '@/components/ui/field';
import { FormScreen } from '@/components/ui/form-screen';
import { useCollection } from '@/hooks/use-collection';
import { bugsService } from '@/services/bugs';
import { deleteScreenshot, uploadScreenshot } from '@/services/storage';
import { ticketsService } from '@/services/tickets';
import { SEVERITIES, type Severity } from '@/types/models';
import { confirmDelete, notifyError } from '@/utils/confirm';

const NONE = '__none__';

export default function BugForm() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const { items } = useCollection(bugsService);
  const { items: tickets } = useCollection(ticketsService);
  const existing = items.find((b) => b.id === id);

  const [loadedId, setLoadedId] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<Severity>('Medium');
  const [ticketId, setTicketId] = useState(NONE);
  const [remoteUrl, setRemoteUrl] = useState(''); // capture déjà stockée
  const [localUri, setLocalUri] = useState(''); // nouvelle capture à envoyer
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  if (existing && loadedId !== existing.id) {
    setLoadedId(existing.id);
    setDescription(existing.description);
    setSeverity(existing.severity);
    setTicketId(existing.ticketId || NONE);
    setRemoteUrl(existing.screenshotUrl);
  }

  const pick = async () => {
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) return notifyError("Autorisez l'accès aux photos pour joindre une capture.");
    const res = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!res.canceled) setLocalUri(res.assets[0].uri);
  };

  const save = async () => {
    if (!description.trim()) return setErrors({ description: 'La description est requise' });
    setErrors({});
    setSaving(true);
    try {
      let screenshotUrl = remoteUrl;
      if (localUri) {
        screenshotUrl = await uploadScreenshot(localUri);
      }
      // supprime l'ancien fichier s'il est remplacé ou retiré
      if (existing?.screenshotUrl && existing.screenshotUrl !== screenshotUrl) await deleteScreenshot(existing.screenshotUrl);
      const data = { description: description.trim(), severity, ticketId: ticketId === NONE ? '' : ticketId, screenshotUrl };
      if (id) await bugsService.update(id, data);
      else await bugsService.create(data);
      router.back();
    } catch (err) {
      notifyError((err as Error).message);
      setSaving(false);
    }
  };

  const preview = localUri || remoteUrl;

  return (
    <FormScreen
      title={id ? 'Modifier le bug' : 'Nouveau bug'}
      saving={saving}
      onSave={save}
      onDelete={
        id
          ? () =>
              confirmDelete('ce bug', async () => {
                await bugsService.remove(id);
                await deleteScreenshot(remoteUrl);
                router.back();
              })
          : undefined
      }>
      <Field label="Description du crash" value={description} onChangeText={setDescription} error={errors.description} multiline placeholder="Que s'est-il passé ? Étapes pour reproduire…" />
      <Chips label="Sévérité" value={severity} onChange={setSeverity} options={SEVERITIES.map((s) => ({ value: s, label: s }))} />
      <Chips
        label="Ticket lié"
        value={ticketId}
        onChange={setTicketId}
        options={[{ value: NONE, label: 'Aucun' }, ...tickets.map((t) => ({ value: t.id, label: t.title }))]}
      />
      <View style={{ gap: 8 }}>
        <ThemedText type="smallBold">Capture d'écran</ThemedText>
        {preview ? <Image source={{ uri: preview }} style={{ width: '100%', height: 200, borderRadius: 12 }} contentFit="cover" /> : null}
        <Button title={preview ? "Changer l'image" : 'Ajouter une capture'} variant="secondary" onPress={pick} disabled={saving} />
        {preview ? (
          <Button
            title="Retirer l'image"
            variant="secondary"
            onPress={() => {
              setLocalUri('');
              setRemoteUrl('');
            }}
            disabled={saving}
          />
        ) : null}
      </View>
    </FormScreen>
  );
}
