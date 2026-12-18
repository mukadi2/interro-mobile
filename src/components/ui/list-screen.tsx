import { Stack, useRouter, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { ScreenTitle } from '@/components/ui/screen-title';
import { Palette } from '@/constants/palette';
import { BottomTabInset } from '@/constants/theme';
import { useTheme } from '@/hooks/use-theme';

type Props<T extends { id: string }> = {
  title: string;
  items: T[];
  loading: boolean;
  error: string | null;
  emptyText: string;
  createHref: Href;
  renderItem: (item: T) => ReactNode;
  itemHref: (item: T) => Href;
  header?: ReactNode;
  /** true si l'écran est dans les onglets (marge pour la barre du bas) */
  inTabs?: boolean;
};

/** Écran liste générique: temps réel, état vide, erreur, bouton « + ». */
export function ListScreen<T extends { id: string }>(p: Props<T>) {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const bottom = (p.inTabs ? BottomTabInset : insets.bottom) + 88;

  return (
    <View style={{ flex: 1, backgroundColor: theme.background }}>
      {p.inTabs ? null : <Stack.Screen options={{ title: p.title }} />}
      {p.loading ? (
        <ActivityIndicator style={{ marginTop: 48 }} />
      ) : (
        <FlatList
          data={p.items}
          keyExtractor={(i) => i.id}
          contentInsetAdjustmentBehavior="automatic"
          contentContainerStyle={{ padding: 16, paddingTop: p.inTabs ? insets.top + 16 : 16, gap: 12, paddingBottom: bottom }}
          ListHeaderComponent={
            <>
              {p.inTabs ? <ScreenTitle>{p.title}</ScreenTitle> : null}
              {p.error ? (
                <ThemedText style={{ color: Palette.danger }}>
                  Erreur Firestore: {p.error}
                </ThemedText>
              ) : null}
              {p.header}
            </>
          }
          ListEmptyComponent={
            <ThemedText themeColor="textSecondary" style={{ textAlign: 'center', marginTop: 48 }}>
              {p.emptyText}
            </ThemedText>
          }
          renderItem={({ item }) => (
            <Pressable
              onPress={() => router.push(p.itemHref(item))}
              style={({ pressed }) => [
                styles.card,
                { backgroundColor: theme.backgroundElement, opacity: pressed ? 0.7 : 1 },
              ]}>
              {p.renderItem(item)}
            </Pressable>
          )}
        />
      )}
      <Pressable
        accessibilityLabel="Ajouter"
        onPress={() => router.push(p.createHref)}
        style={[styles.fab, { bottom: (p.inTabs ? BottomTabInset : insets.bottom) + 16 }]}>
        <ThemedText style={styles.plus}>+</ThemedText>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: 16, padding: 16, gap: 8 },
  fab: {
    position: 'absolute',
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Palette.primary,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  plus: { color: '#fff', fontSize: 30, lineHeight: 34, fontWeight: '500' },
});
