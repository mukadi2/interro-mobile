import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';

import { db } from '@/config/firebase';
import type { Entity } from '@/types/models';

export type Input<T extends Entity> = Omit<T, 'id' | 'createdAt'>;

const SERVER_ACK_TIMEOUT_MS = 3000;

/**
 * Une écriture Firestore n'est « résolue » qu'après confirmation du serveur. Hors-ligne ou
 * réseau lent, elle reste en attente alors que l'écriture locale est déjà faite et visible
 * via onSnapshot. On attend donc la confirmation au plus 3 s: les vraies erreurs (règles de
 * sécurité refusées…) arrivent vite et sont propagées; sinon on considère l'écriture
 * acceptée (elle sera synchronisée dès que le réseau revient).
 */
function settle(write: Promise<unknown>): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, SERVER_ACK_TIMEOUT_MS);
    write.then(
      () => {
        clearTimeout(timer);
        resolve();
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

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
      const newRef = doc(ref); // id généré côté client, sans appel réseau
      await settle(setDoc(newRef, { ...data, createdAt: serverTimestamp() }));
      return newRef.id;
    },
    async update(id: string, data: Partial<Input<T>>) {
      await settle(updateDoc(doc(db, name, id), data as Record<string, unknown>));
    },
    async remove(id: string) {
      await settle(deleteDoc(doc(db, name, id)));
    },
  };
}
