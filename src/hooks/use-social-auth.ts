import { useCallback, useState } from 'react';

import { authErrorMessage, authService } from '@/services/auth';

/**
 * Boutons Google / GitHub (SIMULÉS pour la maquette).
 * La version réelle (expo-auth-session + Firebase) est décrite dans
 * docs/FIREBASE_INTEGRATION.md; l'interface du hook ne change pas.
 */
export function useSocialAuth() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = useCallback(async (provider: 'google' | 'github') => {
    setError(null);
    setBusy(true);
    try {
      await authService.signInSocial(provider);
    } catch (e) {
      setError(authErrorMessage(e));
      setBusy(false);
    }
  }, []);

  return {
    signInWithGoogle: () => run('google'),
    signInWithGithub: () => run('github'),
    ready: true,
    busy,
    error,
  };
}
