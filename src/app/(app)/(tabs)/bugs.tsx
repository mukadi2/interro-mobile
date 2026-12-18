import { Image } from 'expo-image';

import { ThemedText } from '@/components/themed-text';
import { Badge } from '@/components/ui/badge';
import { ListScreen } from '@/components/ui/list-screen';
import { SEVERITY_COLOR } from '@/constants/status-colors';
import { useCollection } from '@/hooks/use-collection';
import { bugsService } from '@/services/bugs';
import { ticketsService } from '@/services/tickets';

export default function BugsScreen() {
  const { items, loading, error } = useCollection(bugsService);
  const { items: tickets } = useCollection(ticketsService);
  const ticketTitle = (id: string) => tickets.find((t) => t.id === id)?.title;
  return (
    <ListScreen
      inTabs
      title="Bugs"
      items={items}
      loading={loading}
      error={error}
      emptyText="Aucun bug signalé. Appuyez sur + pour en déclarer un."
      createHref="/forms/bug"
      itemHref={(b) => ({ pathname: '/forms/bug', params: { id: b.id } })}
      renderItem={(b) => (
        <>
          {b.screenshotUrl ? (
            <Image source={{ uri: b.screenshotUrl }} style={{ width: '100%', height: 140, borderRadius: 10 }} contentFit="cover" />
          ) : null}
          <ThemedText numberOfLines={3}>{b.description}</ThemedText>
          <Badge label={b.severity} color={SEVERITY_COLOR[b.severity]} />
          <ThemedText type="small" themeColor="textSecondary">
            Ticket lié: {b.ticketId ? (ticketTitle(b.ticketId) ?? 'Ticket supprimé') : 'aucun'}
          </ThemedText>
        </>
      )}
    />
  );
}
