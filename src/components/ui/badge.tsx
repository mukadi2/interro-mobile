import { StyleSheet, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';

export function Badge({ label, color }: { label: string; color: string }) {
  return (
    <View style={[styles.badge, { backgroundColor: color + '26' }]}>
      <ThemedText type="small" style={{ color, fontWeight: '700', fontSize: 12, lineHeight: 16 }}>{label}</ThemedText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 10, paddingVertical: 3, borderRadius: 999, alignSelf: 'flex-start' },
});
