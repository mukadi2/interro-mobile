# Welcome to your Expo app 👋

> ⚠️ **Ce projet utilise pnpm, pas npm ni yarn.** Utilisez toujours `pnpm install`, `pnpm start`, `pnpm exec expo …` (à la place de `npx expo …`) et `pnpm add`. Ne lancez jamais `npm install` : cela créerait un `package-lock.json` en conflit avec `pnpm-lock.yaml`. Installer pnpm : `npm i -g pnpm` (ou `corepack enable`).

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   pnpm install
   ```

2. Start the app

   ```bash
   pnpm start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **src/app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
pnpm run reset-project
```

This command will move the starter code to the **example** directory and create a blank **src/app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `pnpm exec expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.


---

# Agile Board – Plateforme mobile de gestion de projets agiles

Projet d'exposé (UPL – Faculté de Sciences Informatiques, BAC4 GL, *Langage de programmation mobile*).
Application React Native (Expo SDK 58, Expo Router) pour gérer Projets, Sprints, Tickets, Bugs et Équipe.

> **État : application complète**, branchée sur Firebase (Auth Email/Google/GitHub, Firestore temps réel, Storage).
> Il suffit de remplir le fichier `.env` : voir [docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md).

## Démarrage rapide

```bash
pnpm install                 # pnpm uniquement (pnpm-lock.yaml), pas npm
cp .env.example .env          # puis remplir les variables (voir docs/FIREBASE_SETUP.md)
pnpm start -c                 # -c: vide le cache pour prendre en compte le .env
```

Ouvrir avec Expo Go (Android/iOS) ou un émulateur. **Email/mot de passe, Firestore et Storage marchent dans Expo Go ; Google et GitHub exigent un development build** (`pnpm exec expo run:android`).

Vérification avant de livrer : `pnpm exec tsc --noEmit`.

## Captures d'écran

<!-- Déposer les images dans docs/images/ avec exactement ces noms (PNG, ~1080 px de large). -->

| Connexion | Accueil | Projets |
|:--:|:--:|:--:|
| ![Connexion](docs/images/login.png) | ![Accueil](docs/images/dashboard.png) | ![Projets](docs/images/projects.png) |

| Sprints | Tickets | Bugs |
|:--:|:--:|:--:|
| ![Sprints](docs/images/sprints.png) | ![Tickets](docs/images/tickets.png) | ![Bugs](docs/images/bugs.png) |

| Équipe | Formulaire (exemple : ticket) |
|:--:|:--:|
| ![Équipe](docs/images/team.png) | ![Formulaire ticket](docs/images/ticket-form.png) |

## Documentation

| Document | Contenu |
|---|---|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Structure des dossiers, couches, flux de données, conventions |
| [docs/SCREENS.md](docs/SCREENS.md) | Liste des écrans, routes, composants UI, comment ajouter un écran |
| [docs/DATA_MODEL.md](docs/DATA_MODEL.md) | Les 5 collections, champs, relations, données de démo |
| [docs/FIREBASE_SETUP.md](docs/FIREBASE_SETUP.md) | Configuration Firebase pas à pas (.env, Firestore, Storage, Auth Email/Google/GitHub), build, erreurs fréquentes |
| [docs/BUILD_APK.md](docs/BUILD_APK.md) | Générer un APK avec EAS (variables d'environnement, Google Android) |
| [docs/TEAM_WORKFLOW.md](docs/TEAM_WORKFLOW.md) | Répartition du travail à deux, git, checklist de défense orale |

## Notes techniques

- `ios/` et `android/` n'existent pas (Continuous Native Generation) : ne jamais les éditer à la main, configurer via `app.json`.
- Installer les paquets avec `pnpm exec expo install <paquet>` (versions compatibles SDK).
- Le sujet demande un projet nommé `Expose_GL_Matricule1_Matricule2` : renommer le dossier et `name` dans `package.json` / `app.json` avec vos matricules.
- Les onglets utilisent `NativeTabs` (Expo Router) : prévus pour Android/iOS, non testés sur le web.
