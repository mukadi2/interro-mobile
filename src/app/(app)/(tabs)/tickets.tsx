import { View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { ListScreen } from '@/components/ui/list-screen';
import { Palette } from '@/constants/palette';
import { TICKET_COLOR } from '@/constants/status-colors';
import { useCollection } from '@/hooks/use-collection';
import { teamService } from '@/services/team';
import { ticketsService } from '@/services/tickets';


export default function TicketsScreen() {
  const { items, loading, error } = useCollection(ticketsService);
  const { items: team } = useCollection(teamService);
  const who = (id: string) => team.find((m) => m.id === id)?.name ?? 'Non assigné';
  return (
    <ListScreen
      inTabs
      title="Tickets"
      items={items}
      loading={loading}
      error={error}
      emptyText="Aucun ticket. Appuyez sur + pour en créer un."
      createHref="/forms/ticket"
      itemHref={(t) => ({ pathname: '/forms/ticket', params: { id: t.id } })}
      renderItem={(t) => (
        <>
          <ThemedText type="smallBold" style={{ fontSize: 17 }}>{t.title}</ThemedText>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Badge label={t.status} color={TICKET_COLOR[t.status]} />
            <Badge label={t.priority} color={t.priority === 'High' ? Palette.danger : Palette.primary} />
          </View>
          <ThemedText type="small" themeColor="textSecondary">Assigné à: {who(t.assigneeId)}</ThemedText>
        </>
      )}
    />
  );
}
