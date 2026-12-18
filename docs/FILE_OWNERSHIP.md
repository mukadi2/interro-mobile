# Fichiers par issue (éviter les conflits git)

Les numéros renvoient aux issues GitHub `[Backend n/10]`. **Une issue = ses fichiers.** Si vous devez toucher un fichier d'une autre issue, prévenez l'autre personne d'abord.

## Tableau

| # | Issue | Créer | Modifier | Supprimer |
|---|---|---|---|---|
| 1 | Projet Firebase + config | `.env.example` (**toutes** les clés, voir règle 2), `.env` (local, jamais commité) | `package.json` + `pnpm-lock.yaml` (**toutes** les dépendances, règle 1), `.gitignore`, `README.md` (section config) | – |
| 2 | Initialiser Firebase | `src/config/firebase.ts` | – | – |
| 3 | Auth Email + découpage social | `src/hooks/use-google-auth.ts` et `src/hooks/use-github-auth.ts` (**squelettes**, règle 3) | `src/services/auth.ts`, `src/context/auth-context.tsx`, `src/hooks/use-social-auth.ts` | – |
| 4 | Google | – | `src/hooks/use-google-auth.ts`, `app.json` (plugins/scheme si besoin) | – |
| 5 | GitHub | – | `src/hooks/use-github-auth.ts` | – |
| 6 | CRUD Firestore générique | – | `src/services/crud.ts` | – |
| 7 | 5 collections | – | `src/services/projects.ts`, `sprints.ts`, `tickets.ts`, `bugs.ts`, `team.ts` | `src/services/seed.ts` |
| 8 | Storage captures | – | `src/services/storage.ts`, `src/app/(app)/forms/bug.tsx` | – |
| 9 | Règles de sécurité | `firestore.rules`, `storage.rules`, `firebase.json`, `.firebaserc` | – | – |
| 10 | Tests + nettoyage + docs | – | `README.md`, `docs/*`, commentaires « maquette » dans `src/services/*` | restes de code simulé |

Les écrans (`src/app/**`) et `src/components/**` ne changent pas, sauf `forms/bug.tsx` (#8). Si vous devez en modifier un autre, c'est un signal que la logique Firebase a fuité dans la vue : la remettre dans `src/services/`.

## Règles anti-conflit

1. **Un seul `pnpm add`, par la personne de l'issue #1** : installer *toutes* les dépendances d'un coup (`firebase`, `@react-native-async-storage/async-storage`, `expo-auth-session`, `expo-crypto`, `expo-web-browser`) via `pnpm exec expo install …`. Ainsi `package.json` et `pnpm-lock.yaml` ne sont modifiés qu'une fois. En cas de conflit sur `pnpm-lock.yaml` : ne jamais le fusionner à la main, garder la version de `main` puis lancer `pnpm install`.
2. **`.env.example` écrit une seule fois (#1)** avec toutes les variables : Firebase, `EXPO_PUBLIC_GOOGLE_CLIENT_ID` (+ `_ANDROID_`/`_IOS_` si besoin), `EXPO_PUBLIC_GITHUB_CLIENT_ID`, `EXPO_PUBLIC_GITHUB_CLIENT_SECRET`. Les issues #4 et #5 n'y touchent pas.
3. **Découpage de l'auth (#3)** : `auth.ts` expose `signInEmail`, `registerEmail`, `signInGoogle(idToken)`, `signInGithub(accessToken)`, `signOut`, `onChange` (les deux méthodes sociales peuvent lever « non implémenté » au départ). `use-social-auth.ts` se contente de composer `use-google-auth.ts` et `use-github-auth.ts`. Résultat : #4 et #5 modifient chacune **leur propre fichier** et peuvent avancer en parallèle.
4. **Ordre de fusion** : #1 → #2 → (#3, #6 en parallèle) → (#4, #5, #7, #8 en parallèle) → #9 → #10.
5. Branche par issue : `feature/backend-3-auth-email`, puis Pull Request vers `main`. `git pull --rebase origin main` avant de pousser, `pnpm install` après chaque pull.
6. Ne jamais commiter `.env`.
7. `src/types/models.ts` est partagé : toute modification de type se fait dans sa propre PR courte, annoncée à l'autre personne.
