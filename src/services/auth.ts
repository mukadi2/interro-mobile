/**
 * Authentification SIMULÉE (maquette): aucun serveur, aucun vrai contrôle.
 * Tout email/mot de passe non vide est accepté; Google et GitHub connectent
 * un utilisateur fictif. Même API que la future version Firebase
 * (docs/FIREBASE_INTEGRATION.md).
 */
export type AppUser = { uid: string; displayName: string | null; email: string | null };

let current: AppUser | null = null;
const listeners = new Set<(u: AppUser | null) => void>();

const setUser = (u: AppUser | null) => {
  current = u;
  listeners.forEach((l) => l(u));
};
const wait = (ms = 400) => new Promise((r) => setTimeout(r, ms)); // simule la latence réseau

export const authService = {
  onChange(cb: (user: AppUser | null) => void) {
    listeners.add(cb);
    cb(current);
    return () => {
      listeners.delete(cb);
    };
  },
  async signInEmail(email: string, _password: string) {
    await wait();
    setUser({ uid: 'demo', displayName: email.split('@')[0] || 'Utilisateur', email: email.trim() });
  },
  async registerEmail(name: string, email: string, _password: string) {
    await wait();
    setUser({ uid: 'demo', displayName: name.trim() || null, email: email.trim() });
  },
  async signInSocial(provider: 'google' | 'github') {
    await wait();
    const label = provider === 'google' ? 'Google' : 'GitHub';
    setUser({ uid: `demo-${provider}`, displayName: `Utilisateur ${label}`, email: `demo@${provider}.com` });
  },
  async signOut() {
    setUser(null);
  },
};

export function authErrorMessage(e: unknown): string {
  return e instanceof Error ? e.message : 'Une erreur est survenue.';
}
