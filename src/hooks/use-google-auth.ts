import * as Google from 'expo-auth-session/providers/google';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useState } from 'react';
import { Platform } from 'react-native';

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

  // Pas de repli sur l'ID client Web pour Android/iOS: Google refuse (erreur 400 invalid_request)
  // un ID Web avec la redirection native `<package>:/oauthredirect`. Il faut un ID client
  // Android (package + SHA-1) ou iOS (bundle id).
  const [request, response, prompt] = Google.useIdTokenAuthRequest({
    webClientId: env.google.webClientId || FALLBACK,
    androidClientId: env.google.androidClientId || FALLBACK,
    iosClientId: env.google.iosClientId || FALLBACK,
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
    if (Platform.OS === 'android' && !env.google.androidClientId) {
      return setError('EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID manquant dans .env (ID client OAuth de type Android)');
    }
    if (Platform.OS === 'ios' && !env.google.iosClientId) {
      return setError('EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID manquant dans .env (ID client OAuth de type iOS)');
    }
    if (Platform.OS === 'web' && !env.google.webClientId) {
      return setError('EXPO_PUBLIC_GOOGLE_CLIENT_ID manquant dans .env');
    }
    prompt();
  }, [prompt]);

  return { signIn, ready: !!request, busy, error };
}
