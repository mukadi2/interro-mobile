import { useGithubAuth } from './use-github-auth';
import { useGoogleAuth } from './use-google-auth';

/** Regroupe les connexions Google et GitHub pour le formulaire d'authentification. */
export function useSocialAuth() {
  const google = useGoogleAuth();
  const github = useGithubAuth();
  return {
    signInWithGoogle: google.signIn,
    signInWithGithub: github.signIn,
    ready: google.ready && github.ready,
    busy: google.busy || github.busy,
    error: google.error ?? github.error,
  };
}
