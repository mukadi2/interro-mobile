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
├─ services/                LOGIQUE / ACCÈS AUX DONNÉES (seule couche à modifier pour Firebase)
│  ├─ crud.ts               Service CRUD générique (aujourd'hui en mémoire)
│  ├─ projects|sprints|tickets|bugs|team.ts   1 service par collection
│  ├─ seed.ts               Données de démo
│  ├─ auth.ts               Authentification simulée
│  └─ storage.ts            Stockage des captures (simulé)
├─ hooks/
│  ├─ use-collection.ts     S'abonne à un service -> { items, loading, error } (temps réel)
│  └─ use-social-auth.ts    Boutons Google / GitHub (simulés)
├─ context/auth-context.tsx Fournit l'utilisateur courant à toute l'app (useAuth)
├─ types/models.ts          Types + énumérations des 5 collections
├─ constants/               theme.ts (couleurs du gabarit Expo), palette.ts, status-colors.ts
└─ utils/confirm.ts         Alertes de confirmation / d'erreur
```

## Flux de données

```
Écran (src/app)  ──useCollection(service)──►  service.subscribe(cb)
     │                                              │ (aujourd'hui : tableau en mémoire ;
     │ service.create/update/remove                 │  demain : Firestore onSnapshot)
     └──────────────────────────────────────────────┘
                les écrans se remettent à jour tout seuls à chaque émission
```

Règle d'or : **un écran n'importe jamais `firebase/*`**. Il parle uniquement aux services et aux hooks.
C'est ce qui permettra de brancher Firebase en ne touchant que `src/services/`.

## Conventions

- **Routes** : tout fichier de `src/app` est un écran ; les groupes `(auth)`, `(app)`, `(tabs)` ne figurent pas dans l'URL.
- **Garde d'authentification** : `Stack.Protected` dans `src/app/_layout.tsx`. Déconnexion -> retour automatique au login.
- **Formulaires** : un même fichier gère création et édition. Sans paramètre `id` = création ; `?id=xxx` = modification (+ bouton Supprimer).
  Le formulaire se pré-remplit une seule fois quand l'élément arrive depuis `useCollection`.
- **Style** : `StyleSheet` + `useTheme()` (clair/sombre automatique). Couleurs métier dans `constants/palette.ts`.
- **Textes** : en français.
- **Alias** : `@/` pointe vers `src/`.
