import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Palette } from '@/constants/palette';
import { useTheme } from '@/hooks/use-theme';

type Option<V extends string> = { value: V; label: string };
type Props<V extends string> = {
  label: string;
  options: readonly Option<V>[];
  value: V | '';
  onChange: (v: V) => void;
  error?: string;
};

/** Sélecteur à choix unique (énumérations et références vers d'autres collections). */
export function Chips<V extends string>({ label, options, value, onChange, error }: Props<V>) {
  const theme = useTheme();
  return (
    <View style={{ gap: 6 }}>
      <ThemedText type="smallBold">{label}</ThemedText>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {options.length === 0 ? (
          <ThemedText type="small" themeColor="textSecondary">Aucune option disponible</ThemedText>
        ) : null}
        {options.map((o) => {
          const active = o.value === value;
          return (
            <Pressable
              key={o.value}
              onPress={() => onChange(o.value)}
              style={[styles.chip, { backgroundColor: active ? Palette.primary : theme.backgroundElement }]}>
              <ThemedText type="small" style={{ color: active ? '#fff' : theme.text }}>{o.label}</ThemedText>
            </Pressable>
          );
        })}
      </ScrollView>
      {error ? <ThemedText type="small" style={{ color: Palette.danger }}>{error}</ThemedText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { gap: 8, paddingVertical: 2 },
  chip: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: 999 },
});
