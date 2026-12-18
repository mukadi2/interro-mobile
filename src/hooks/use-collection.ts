import { useEffect, useState } from 'react';

import type { createCrudService } from '@/services/crud';
import type { Entity } from '@/types/models';

/** Abonnement temps réel (onSnapshot) à une collection via son service. */
export function useCollection<T extends Entity>(service: ReturnType<typeof createCrudService<T>>) {
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const unsub = service.subscribe(
      (data) => {
        setItems(data);
        setError(null);
        setLoading(false);
      },
      (e) => {
        setError(e.message);
        setLoading(false);
      },
    );
    return unsub;
  }, [service]);

  return { items, loading, error };
}
