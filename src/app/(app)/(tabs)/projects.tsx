import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { ListScreen } from '@/components/ui/list-screen';
import { Palette } from '@/constants/palette';
import { useCollection } from '@/hooks/use-collection';
import { projectsService } from '@/services/projects';

export default function ProjectsScreen() {
  const { items, loading, error } = useCollection(projectsService);
  return (
    <ListScreen
      inTabs
      title="Projets"
      items={items}
      loading={loading}
      error={error}
      emptyText="Aucun projet. Appuyez sur + pour en créer un."
      createHref="/forms/project"
      itemHref={(p) => ({ pathname: '/forms/project', params: { id: p.id } })}
      renderItem={(p) => (
        <>
          <ThemedText type="smallBold" style={{ fontSize: 17 }}>{p.name}</ThemedText>
          {p.description ? <ThemedText type="small" themeColor="textSecondary" numberOfLines={2}>{p.description}</ThemedText> : null}
          <Badge label={p.technology} color={Palette.purple} />
          <ThemedText type="small" themeColor="textSecondary">Début: {p.startDate}</ThemedText>
        </>
      )}
    />
  );
}
