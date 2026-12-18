import { useRouter, type Href } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ThemedText } from '@/components/themed-text';
import { Button } from '@/components/ui/button';
import { Palette } from '@/constants/palette';
import { BottomTabInset } from '@/constants/theme';
import { useAuth } from '@/context/auth-context';
import { useCollection } from '@/hooks/use-collection';
import { useTheme } from '@/hooks/use-theme';
import { authService } from '@/services/auth';
import { bugsService } from '@/services/bugs';
import { projectsService } from '@/services/projects';
import { sprintsService } from '@/services/sprints';
import { teamService } from '@/services/team';
import { ticketsService } from '@/services/tickets';

export default function DashboardScreen() {
  const theme = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const projects = useCollection(projectsService).items;
  const sprints = useCollection(sprintsService).items;
  const tickets = useCollection(ticketsService).items;
  const bugs = useCollection(bugsService).items;
  const team = useCollection(teamService).items;

  const doing = tickets.filter((t) => t.status === 'Doing').length;
  const done = tickets.filter((t) => t.status === 'Done').length;
  const progress = tickets.length ? Math.round((done / tickets.length) * 100) : 0;

  const stats: { label: string; value: number; color: string; href: Href }[] = [
    { label: 'Projets', value: projects.length, color: Palette.purple, href: '/projects' },
    { label: 'Sprints actifs', value: sprints.filter((s) => s.status === 'en_cours').length, color: Palette.primary, href: '/sprints' },
    { label: 'Tickets en cours', value: doing, color: Palette.warning, href: '/tickets' },
    { label: 'Bugs', value: bugs.length, color: Palette.danger, href: '/bugs' },
  ];

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, paddingTop: insets.top + 16, paddingBottom: BottomTabInset + 32, gap: 16 }}
      style={{ backgroundColor: theme.background }}>
      <View>
        <ThemedText themeColor="textSecondary">Bonjour,</ThemedText>
        <ThemedText type="subtitle" style={{ fontSize: 28, lineHeight: 34 }}>
          {user?.displayName || user?.email || 'Utilisateur'}
        </ThemedText>
      </View>

      <View style={styles.grid}>
        {stats.map((s) => (
          <Pressable key={s.label} onPress={() => router.push(s.href)} style={[styles.stat, { backgroundColor: theme.backgroundElement }]}>
            <ThemedText style={{ color: s.color, fontSize: 32, lineHeight: 38, fontWeight: '700' }}>{s.value}</ThemedText>
            <ThemedText type="small" themeColor="textSecondary">{s.label}</ThemedText>
          </Pressable>
        ))}
      </View>

      <View style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold">Avancement des tickets</ThemedText>
        <View style={[styles.track, { backgroundColor: theme.backgroundSelected }]}>
          <View style={{ width: `${progress}%`, height: '100%', backgroundColor: Palette.success, borderRadius: 6 }} />
        </View>
        <ThemedText type="small" themeColor="textSecondary">
          {done}/{tickets.length} terminés ({progress}%)
        </ThemedText>
      </View>

      <Pressable onPress={() => router.push('/team')} style={[styles.card, { backgroundColor: theme.backgroundElement }]}>
        <ThemedText type="smallBold">Équipe</ThemedText>
        <ThemedText type="small" themeColor="textSecondary">
          {team.length} membre{team.length > 1 ? 's' : ''} · gérer l'équipe et les rôles ›
        </ThemedText>
      </Pressable>

      <Button title="Se déconnecter" variant="secondary" onPress={() => authService.signOut()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  stat: { flexBasis: '47%', flexGrow: 1, borderRadius: 16, padding: 16, gap: 2 },
  card: { borderRadius: 16, padding: 16, gap: 8 },
  track: { height: 12, borderRadius: 6, overflow: 'hidden' },
});
