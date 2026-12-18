import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore';

import { db } from '@/config/firebase';
import type { Entity } from '@/types/models';

export type Input<T extends Entity> = Omit<T, 'id' | 'createdAt'>;

/**
 * Service CRUD générique sur une collection Firestore.
 * `subscribe` s'appuie sur onSnapshot: les écrans reçoivent les changements en temps réel
 * (y compris ceux faits depuis un autre appareil).
 */
export function createCrudService<T extends Entity>(name: string) {
  const ref = collection(db, name);

  return {
    subscribe(onData: (items: T[]) => void, onError: (e: Error) => void) {
      return onSnapshot(
        ref,
        (snap) => {
          const items = snap.docs.map((d) => {
            // 'estimate': affiche tout de suite l'écriture locale avant la réponse du serveur
            const data = d.data({ serverTimestamps: 'estimate' });
            return { ...data, id: d.id, createdAt: data.createdAt?.toMillis?.() ?? 0 } as unknown as T;
          });
          // tri côté client (plus récent d'abord): évite un index Firestore et les documents sans createdAt
          items.sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0));
          onData(items);
        },
        onError,
      );
    },
    async create(data: Input<T>) {
      const res = await addDoc(ref, { ...data, createdAt: serverTimestamp() });
      return res.id;
    },
    async update(id: string, data: Partial<Input<T>>) {
      await updateDoc(doc(db, name, id), data as Record<string, unknown>);
    },
    async remove(id: string) {
      await deleteDoc(doc(db, name, id));
    },
  };
}
