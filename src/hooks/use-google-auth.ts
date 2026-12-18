import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useState } from 'react';

import { env } from '@/config/env';
import { authErrorMessage, authService } from '@/services/auth';

WebBrowser.maybeCompleteAuthSession();

// Le hook lève une exception si l'ID de la plateforme courante est vide: valeur de repli
// (l'absence réelle de configuration est signalée à l'appui sur le bouton).
const FALLBACK = 'missing-google-client-id';

/**
 * Connexion Google: OAuth via expo-auth-session (jeton OpenID) puis Firebase signInWithCredential.
 * NB: le fournisseur Google d'expo-auth-session est marqué « déprécié » par Expo mais reste
 * fonctionnel dans le SDK 58. Nécessite un development build (pas Expo Go).
 */
export function useGoogleAuth() {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [request, response, prompt] = Google.useIdTokenAuthRequest({
    webClientId: env.google.webClientId || FALLBACK,
    androidClientId: env.google.androidClientId || env.google.webClientId || FALLBACK,
    iosClientId: env.google.iosClientId || env.google.webClientId || FALLBACK,
  });

  useEffect(() => {
    if (!response) return;
    if (response.type === 'success') {
      const idToken = response.params?.id_token;
      if (!idToken) return setError("Google n'a pas retourné de jeton.");
      setBusy(true);
      authService
        .signInGoogle(idToken)
        .catch((e) => setError(authErrorMessage(e)))
        .finally(() => setBusy(false));
    } else if (response.type === 'error') {
      setError(response.error?.message ?? 'Connexion Google échouée.');
    }
  }, [response]);

  const signIn = useCallback(() => {
    setError(null);
    if (!env.google.webClientId) return setError('EXPO_PUBLIC_GOOGLE_CLIENT_ID manquant dans .env');
    prompt();
  }, [prompt]);

  return { signIn, ready: !!request, busy, error };
}
