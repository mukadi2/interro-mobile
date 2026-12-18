import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { ListScreen } from '@/components/ui/list-screen';
import { Palette } from '@/constants/palette';
import { useCollection } from '@/hooks/use-collection';
import { projectsService } from '@/services/projects';
import { sprintsService } from '@/services/sprints';
import { SPRINT_STATUS_LABEL } from '@/types/models';

export default function SprintsScreen() {
  const { items, loading, error } = useCollection(sprintsService);
  const { items: projects } = useCollection(projectsService);
  const projectName = (id: string) => projects.find((p) => p.id === id)?.name ?? 'Projet supprimé';
  return (
    <ListScreen
      inTabs
      title="Sprints"
      items={items}
      loading={loading}
      error={error}
      emptyText="Aucun sprint. Appuyez sur + pour en créer un."
      createHref="/forms/sprint"
      itemHref={(s) => ({ pathname: '/forms/sprint', params: { id: s.id } })}
      renderItem={(s) => (
        <>
          <ThemedText type="smallBold" style={{ fontSize: 17 }}>{s.goal}</ThemedText>
          <ThemedText type="small" themeColor="textSecondary">{projectName(s.projectId)} · fin: {s.endDate}</ThemedText>
          <Badge label={SPRINT_STATUS_LABEL[s.status]} color={s.status === 'en_cours' ? Palette.primary : Palette.success} />
        </>
      )}
    />
  );
}
