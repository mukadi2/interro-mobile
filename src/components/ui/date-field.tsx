import DateTimePicker from '@react-native-community/datetimepicker';
import { useState } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Palette } from '@/constants/palette';
import { useTheme } from '@/hooks/use-theme';

type Props = { label: string; value: string; onChange: (iso: string) => void; error?: string };

const toIso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromIso = (s: string) => {
  const [y, m, d] = s.split('-').map(Number);
  return y ? new Date(y, m - 1, d) : new Date();
};

export function DateField({ label, value, onChange, error }: Props) {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        style={[styles.box, { backgroundColor: theme.backgroundElement, borderColor: error ? Palette.danger : 'transparent' }]}>
        <ThemedText themeColor={value ? 'text' : 'textSecondary'}>{value || 'Choisir une date'}</ThemedText>
      </Pressable>
      {open ? (
        <DateTimePicker
          value={fromIso(value)}
          mode="date"
          display={Platform.OS === 'ios' ? 'inline' : 'default'}
          onChange={(_, d) => {
            if (Platform.OS !== 'ios') setOpen(false);
            if (d) onChange(toIso(d));
          }}
        />
      ) : null}
      {error ? <ThemedText type="small" style={{ color: Palette.danger }}>{error}</ThemedText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { minHeight: 48, borderRadius: 12, borderWidth: 1, paddingHorizontal: 14, justifyContent: 'center' },
});
