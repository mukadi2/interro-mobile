# Travail à deux

Évaluation : **défense orale individuelle**. Chacun doit comprendre *tout* le projet, pas seulement sa partie.

## Répartition suggérée

| Personne A | Personne B |
|---|---|
| Authentification (`(auth)`, `services/auth.ts`, `context`) | Équipe + Bugs (capture d'écran) |
| Projets + Sprints | Tickets + Accueil (statistiques) |
| Brancher Firebase Auth | Brancher Firestore + Storage |

Un fichier = un seul auteur à la fois, pour éviter les conflits (surtout `_layout.tsx`, `models.ts`, `seed.ts`).

## Git

- Fichiers par issue et règles anti-conflit : [FILE_OWNERSHIP.md](FILE_OWNERSHIP.md).
- Branche par fonctionnalité : `git checkout -b feature/tickets`, puis fusion dans `main`.
- Commits courts et clairs, en français ou en anglais mais de façon cohérente.
- **Ne jamais commiter** `.env` ni de clés/secrets.
- Après un `git pull` : `pnpm install`.

## Checklist de défense (questions probables)

- Pourquoi cette architecture ? → vues dans `src/app`, accès aux données dans `src/services` (docs/ARCHITECTURE.md).
- Comment fonctionne le temps réel ? → `useCollection` s'abonne au service (`onSnapshot` avec Firestore).
- Comment fonctionne la navigation ? → Expo Router : fichiers = routes, `Stack.Protected` pour l'auth.
- Pourquoi `signInWithPopup` ne marche pas en mobile ? → pas de popup navigateur : OAuth via `expo-auth-session` puis `signInWithCredential`.
- Comment une relation est-elle gérée ? → par id (`projectId`, `assigneeId`, `ticketId`), voir docs/DATA_MODEL.md.
- Où est le CRUD de chaque table ? → liste dans `(tabs)` ou `team.tsx`, formulaire dans `forms/`.
