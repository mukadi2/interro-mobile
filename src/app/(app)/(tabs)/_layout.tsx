import { NativeTabs } from 'expo-router/native-tabs';
import { useColorScheme } from 'react-native';

import { Colors } from '@/constants/theme';

const TABS = [
  { name: 'index', label: 'Accueil', sf: 'house', md: 'home' },
  { name: 'projects', label: 'Projets', sf: 'folder', md: 'folder' },
  { name: 'sprints', label: 'Sprints', sf: 'timer', md: 'timer' },
  { name: 'tickets', label: 'Tickets', sf: 'checklist', md: 'checklist' },
  { name: 'bugs', label: 'Bugs', sf: 'ladybug', md: 'bug_report' },
] as const;

export default function TabsLayout() {
  const scheme = useColorScheme();
  const colors = Colors[scheme === 'dark' ? 'dark' : 'light'];

  return (
    <NativeTabs
      backgroundColor={colors.background}
      indicatorColor={colors.backgroundElement}
      labelStyle={{ selected: { color: colors.text } }}>
      {TABS.map((t) => (
        <NativeTabs.Trigger key={t.name} name={t.name}>
          <NativeTabs.Trigger.Label>{t.label}</NativeTabs.Trigger.Label>
          <NativeTabs.Trigger.Icon sf={t.sf} md={t.md} />
        </NativeTabs.Trigger>
      ))}
    </NativeTabs>
  );
}
