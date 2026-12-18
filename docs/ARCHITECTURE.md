# Architecture

Contrainte du sujet : **séparer les vues de la logique métier/services**. Voici comment c'est organisé.

```
src/
├─ app/                     VUES : une route = un fichier (Expo Router). Aucune logique de données ici.
│  ├─ _layout.tsx           Racine : AuthProvider + garde (connecté -> (app), sinon -> (auth))
│  ├─ (auth)/               login.tsx, register.tsx
│  └─ (app)/
│     ├─ _layout.tsx        Pile de navigation de l'app connectée
│     ├─ (tabs)/            5 onglets : index (accueil), projects, sprints, tickets, bugs
│     ├─ team.tsx           Liste de l'équipe (ouverte depuis l'accueil)
│     └─ forms/             Formulaires créer/modifier/supprimer : project, sprint, ticket, bug, member
├─ components/
│  ├─ auth-form.tsx         Formulaire partagé login/register
│  └─ ui/                   Composants réutilisables (voir docs/SCREENS.md)
├─ services/                LOGIQUE / ACCÈS AUX DONNÉES (avec config/ et les hooks d’auth: seul code qui touche Firebase)
│  ├─ crud.ts               Service CRUD générique sur Firestore (onSnapshot = temps réel)
│  ├─ projects|sprints|tickets|bugs|team.ts   1 service par collection
│  ├─ auth.ts               Firebase Auth (Email, Google, GitHub via credential)
│  └─ storage.ts            Firebase Storage (captures d'écran des bugs)
├─ config/
│  ├─ env.ts                Lecture du .env + détection des variables manquantes
│  └─ firebase.ts           Initialisation unique: auth (persistance AsyncStorage), db, storage
├─ hooks/
│  ├─ use-collection.ts     S'abonne à un service -> { items, loading, error } (temps réel)
│  └─ use-social-auth.ts    Compose use-google-auth.ts et use-github-auth.ts (OAuth expo-auth-session)
├─ context/auth-context.tsx Fournit l'utilisateur courant à toute l'app (useAuth)
├─ types/models.ts          Types + énumérations des 5 collections
├─ constants/               theme.ts (couleurs du gabarit Expo), palette.ts, status-colors.ts
└─ utils/confirm.ts         Alertes de confirmation / d'erreur
```

## Flux de données

```
Écran (src/app)  ──useCollection(service)──►  service.subscribe(cb)
     │                                              │ (abonnement temps réel :
     │ service.create/update/remove                 │  Firestore onSnapshot)
     └──────────────────────────────────────────────┘
                les écrans se remettent à jour tout seuls à chaque émission
```

Règle d'or : **un écran n'importe jamais `firebase/*`**. Il parle uniquement aux services et aux hooks (seuls `src/config`, `src/services` et les hooks d'auth touchent Firebase). Changer de backend ne toucherait donc que ces dossiers.

## Conventions

- **Routes** : tout fichier de `src/app` est un écran ; les groupes `(auth)`, `(app)`, `(tabs)` ne figurent pas dans l'URL.
- **Garde d'authentification** : `Stack.Protected` dans `src/app/_layout.tsx`. Déconnexion -> retour automatique au login.
- **Formulaires** : un même fichier gère création et édition. Sans paramètre `id` = création ; `?id=xxx` = modification (+ bouton Supprimer).
  Le formulaire se pré-remplit une seule fois quand l'élément arrive depuis `useCollection`.
- **Style** : `StyleSheet` + `useTheme()` (clair/sombre automatique). Couleurs métier dans `constants/palette.ts`.
- **Textes** : en français.
- **Alias** : `@/` pointe vers `src/`.
