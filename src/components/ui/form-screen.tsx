import { Stack } from 'expo-router';
import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView } from 'react-native';

import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/use-theme';

type Props = {
  title: string;
  children: ReactNode;
  onSave: () => void;
  saving: boolean;
  onDelete?: () => void;
};

/** Gabarit commun des formulaires (créer / modifier / supprimer). */
export function FormScreen({ title, children, onSave, saving, onDelete }: Props) {
  const theme = useTheme();
  return (
    <KeyboardAvoidingView style={{ flex: 1, backgroundColor: theme.background }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title }} />
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ padding: 16, gap: 18, paddingBottom: 48 }}>
        {children}
        <Button title={onDelete ? 'Enregistrer les modifications' : 'Créer'} onPress={onSave} loading={saving} />
        {onDelete ? <Button title="Supprimer" variant="danger" onPress={onDelete} disabled={saving} /> : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
