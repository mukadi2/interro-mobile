import { ThemedText } from '@/components/themed-text';

export function ScreenTitle({ children }: { children: string }) {
  return <ThemedText type="subtitle" style={{ fontSize: 28, lineHeight: 34, marginBottom: 4 }}>{children}</ThemedText>;
}
