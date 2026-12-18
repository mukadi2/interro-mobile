/**
 * Stockage des captures d'écran (MAQUETTE): on garde simplement l'URI locale
 * de l'image choisie. Avec Firebase Storage, `uploadScreenshot` enverra le
 * fichier et retournera son URL de téléchargement (docs/FIREBASE_INTEGRATION.md).
 */
export async function uploadScreenshot(localUri: string): Promise<string> {
  return localUri;
}

export async function deleteScreenshot(_url: string): Promise<void> {
  // rien à supprimer en local
}
