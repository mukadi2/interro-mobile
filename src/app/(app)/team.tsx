import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { ListScreen } from '@/components/ui/list-screen';
import { Palette } from '@/constants/palette';
import { useCollection } from '@/hooks/use-collection';
import { teamService } from '@/services/team';
import type { Role } from '@/types/models';

const ROLE_COLOR: Record<Role, string> = {
  'Product Owner': Palette.purple,
  'Scrum Master': Palette.warning,
  Dev: Palette.primary,
};

export default function TeamScreen() {
  const { items, loading, error } = useCollection(teamService);
  return (
    <ListScreen
      title="Équipe"
      items={items}
      loading={loading}
      error={error}
      emptyText="Aucun membre. Appuyez sur + pour en ajouter un."
      createHref="/forms/member"
      itemHref={(m) => ({ pathname: '/forms/member', params: { id: m.id } })}
      renderItem={(m) => (
        <>
          <ThemedText type="smallBold" style={{ fontSize: 17 }}>{m.name}</ThemedText>
          {m.email ? <ThemedText type="small" themeColor="textSecondary">{m.email}</ThemedText> : null}
          <Badge label={m.role} color={ROLE_COLOR[m.role]} />
        </>
      )}
    />
  );
}
