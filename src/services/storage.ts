import { deleteObject, getDownloadURL, ref, uploadBytes } from 'firebase/storage';

import { storage } from '@/config/firebase';

/** Envoie une image locale dans Firebase Storage et retourne son URL de téléchargement. */
export async function uploadScreenshot(localUri: string): Promise<string> {
  const blob = await (await fetch(localUri)).blob();
  const fileRef = ref(storage, `bug-screenshots/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`);
  await uploadBytes(fileRef, blob, { contentType: blob.type || 'image/jpeg' });
  return getDownloadURL(fileRef);
}

/** Supprime un fichier à partir de son URL de téléchargement (sans erreur s'il n'existe plus). */
export async function deleteScreenshot(url: string): Promise<void> {
  if (!url) return;
  try {
    await deleteObject(ref(storage, url));
  } catch {
    // déjà supprimé ou URL externe: on ignore
  }
}
