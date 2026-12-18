import { exchangeCodeAsync, makeRedirectUri, useAuthRequest } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { useCallback, useEffect, useState } from 'react';

import { env } from '@/config/env';
import { authErrorMessage, authService } from '@/services/auth';

WebBrowser.maybeCompleteAuthSession();

const discovery = {
  authorizationEndpoint: 'https://github.com/login/oauth/authorize',
  tokenEndpoint: 'https://github.com/login/oauth/access_token',
};

/**
 * Connexion GitHub: OAuth (code + PKCE) via expo-auth-session, échange du code contre un
 * access token, puis Firebase signInWithCredential. `signInWithPopup` n'existe pas en React Native.
 *
 * SÉCURITÉ: GitHub exige le client secret pour l'échange du code. Il est ici lu depuis
 * EXPO_PUBLIC_GITHUB_CLIENT_SECRET, donc embarqué dans l'app (OK pour un exposé).
 * En production, faire cet échange dans une Cloud Function.
 */
export function useGithubAuth() {
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const [request, response, prompt] = useAuthRequest(
    {
      clientId: env.github.clientId || 'missing-github-client-id',
      scopes: ['read:user', 'user:email'],
      redirectUri: makeRedirectUri({ scheme: 'exposegl', path: 'auth/github' }),
    },
    discovery,
  );

  useEffect(() => {
    if (!response) return;
    if (response.type === 'error') {
      setError(response.error?.message ?? 'Connexion GitHub échouée.');
      return;
    }
    if (response.type !== 'success' || !request) return;

    setBusy(true);
    exchangeCodeAsync(
      {
        clientId: env.github.clientId,
        clientSecret: env.github.clientSecret,
        code: response.params.code,
        redirectUri: request.redirectUri,
        extraParams: request.codeVerifier ? { code_verifier: request.codeVerifier } : undefined,
      },
      discovery,
    )
      .then((token) => authService.signInGithub(token.accessToken))
      .catch((e) => setError(authErrorMessage(e)))
      .finally(() => setBusy(false));
  }, [response, request]);

  const signIn = useCallback(() => {
    setError(null);
    if (!env.github.clientId || !env.github.clientSecret) {
      return setError('EXPO_PUBLIC_GITHUB_CLIENT_ID / _CLIENT_SECRET manquants dans .env');
    }
    prompt();
  }, [prompt]);

  return { signIn, ready: !!request, busy, error };
}
