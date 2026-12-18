import type { Entity } from '@/types/models';

export type Input<T extends Entity> = Omit<T, 'id' | 'createdAt'>;

/**
 * Service CRUD EN MÉMOIRE (maquette visuelle, aucun backend).
 *
 * Il expose la même API que ce que fournira la version Firebase plus tard:
 *   subscribe(onData, onError) -> unsubscribe   (équivalent de onSnapshot)
 *   create / update / remove
 * Les écrans et le hook `useCollection` n'ont donc PAS à changer lors du
 * branchement: seul ce fichier est à remplacer (voir docs/FIREBASE_INTEGRATION.md).
 *
 * Les données sont perdues quand l'app est relancée.
 */
export function createCrudService<T extends Entity>(_name: string, seed: T[] = []) {
  let items: T[] = seed.map((s, i) => ({ ...s, createdAt: s.createdAt ?? Date.now() - i * 1000 }));
  const listeners = new Set<(items: T[]) => void>();

  const emit = () => {
    const sorted = [...items].sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
    listeners.forEach((l) => l(sorted));
  };

  return {
    subscribe(onData: (items: T[]) => void, _onError: (e: Error) => void) {
      listeners.add(onData);
      emit(); // envoi immédiat de l'état courant
      return () => {
        listeners.delete(onData);
      };
    },
    async create(data: Input<T>) {
      const id = `${_name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      items = [...items, { ...data, id, createdAt: Date.now() } as T];
      emit();
      return id;
    },
    async update(id: string, data: Partial<Input<T>>) {
      items = items.map((i) => (i.id === id ? { ...i, ...data } : i));
      emit();
    },
    async remove(id: string) {
      items = items.filter((i) => i.id !== id);
      emit();
    },
  };
}
