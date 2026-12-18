import {
  GithubAuthProvider,
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithCredential,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';

import { auth } from '@/config/firebase';

/** Utilisateur exposé aux écrans (indépendant du SDK Firebase). */
export type AppUser = { uid: string; displayName: string | null; email: string | null };

const toAppUser = (u: User): AppUser => ({ uid: u.uid, displayName: u.displayName, email: u.email });

export const authService = {
  onChange(cb: (user: AppUser | null) => void) {
    return onAuthStateChanged(auth, (u) => cb(u ? toAppUser(u) : null));
  },
  async signInEmail(email: string, password: string) {
    await signInWithEmailAndPassword(auth, email.trim(), password);
  },
  async registerEmail(name: string, email: string, password: string) {
    const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
    if (name.trim()) await updateProfile(cred.user, { displayName: name.trim() });
  },
  /** `idToken`: jeton OpenID obtenu via hooks/use-google-auth. */
  async signInGoogle(idToken: string) {
    await signInWithCredential(auth, GoogleAuthProvider.credential(idToken));
  },
  /** `accessToken`: jeton OAuth GitHub obtenu via hooks/use-github-auth. */
  async signInGithub(accessToken: string) {
    await signInWithCredential(auth, GithubAuthProvider.credential(accessToken));
  },
  signOut: () => signOut(auth),
};

/** Traduit les erreurs Firebase en messages lisibles pour l'utilisateur. */
export function authErrorMessage(e: unknown): string {
  const code = (e as { code?: string })?.code ?? '';
  const map: Record<string, string> = {
    'auth/invalid-credential': 'Email ou mot de passe incorrect.',
    'auth/user-not-found': 'Aucun compte avec cet email.',
    'auth/wrong-password': 'Mot de passe incorrect.',
    'auth/invalid-email': 'Adresse email invalide.',
    'auth/email-already-in-use': 'Cet email est déjà utilisé.',
    'auth/weak-password': 'Mot de passe trop faible (6 caractères minimum).',
    'auth/network-request-failed': 'Problème de connexion réseau.',
    'auth/too-many-requests': 'Trop de tentatives, réessayez plus tard.',
    'auth/operation-not-allowed': "Ce mode de connexion n'est pas activé dans la console Firebase.",
    'auth/invalid-api-key': 'Clé API Firebase invalide: vérifiez le fichier .env.',
    'auth/account-exists-with-different-credential':
      'Un compte existe déjà avec cet email via une autre méthode de connexion.',
  };
  return map[code] ?? (e instanceof Error ? e.message : 'Une erreur est survenue.');
}
