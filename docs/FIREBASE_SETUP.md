# Configuration Firebase (à faire une fois)

Tout le code est déjà branché. Il reste uniquement à créer le projet Firebase, activer les services et remplir le fichier `.env`.

## 1. Créer le projet et récupérer les clés

1. https://console.firebase.google.com > **Ajouter un projet**.
2. **Paramètres du projet > Vos applications > Web (`</>`)** > enregistrer l'app > copier `firebaseConfig`.
3. `cp .env.example .env` puis reporter les valeurs :

| Variable `.env` | Valeur `firebaseConfig` |
|---|---|
| `EXPO_PUBLIC_FIREBASE_API_KEY` | `apiKey` |
| `EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN` | `authDomain` |
| `EXPO_PUBLIC_FIREBASE_PROJECT_ID` | `projectId` |
| `EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET` | `storageBucket` |
| `EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | `messagingSenderId` |
| `EXPO_PUBLIC_FIREBASE_APP_ID` | `appId` |

4. Relancer **avec vidage du cache** : `pnpm start -c` (les variables `EXPO_PUBLIC_*` sont figées au démarrage de Metro).
   Tant que le `.env` est incomplet, l'écran de connexion affiche un encadré « Configuration Firebase manquante » avec la liste des variables absentes.

## 2. Firestore (base temps réel)

1. Console > **Firestore Database > Créer** (mode production, région proche).
2. Onglet **Règles** : coller `firestore.rules` (ou `firebase deploy --only firestore:rules`).
3. Les 5 collections (`projects`, `sprints`, `tickets`, `bugs`, `team`) se créent toutes seules au premier ajout.

## 3. Storage (captures d'écran des bugs)

Console > **Storage > Commencer**, puis onglet **Règles** : coller `storage.rules`.
(Storage peut demander le plan Blaze selon la date de création du projet ; le quota gratuit suffit pour un exposé.)

## 4. Authentification

Console > **Authentication > Sign-in method**.

### Email / mot de passe
Activer « Adresse e-mail/Mot de passe ». Rien d'autre.

### Google
1. Activer **Google** (renseigner l'email d'assistance).
2. Variables : `EXPO_PUBLIC_GOOGLE_CLIENT_ID` = *ID client Web*. Il se trouve dans Firebase (Google > « Configuration du SDK Web » > ID client Web) ou Google Cloud Console > Identifiants.
3. **Android/iOS : l'ID client natif est OBLIGATOIRE** (l'ID Web seul donne « Erreur 400 : invalid_request »). Créer dans Google Cloud Console > Identifiants un ID client **Android** (package `com.mukadi2.agileboard` + empreinte SHA-1 du keystore qui signe l'APK, voir `bunx eas-cli credentials` pour un build EAS) et/ou **iOS**, à placer dans `EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID` / `..._IOS_CLIENT_ID`.
4. Si l'écran de consentement est en mode « Test », ajouter les comptes testeurs.

### GitHub
1. GitHub > Settings > Developer settings > **OAuth Apps > New**.
   - *Authorization callback URL* : `exposegl://auth/github` (le `scheme` est défini dans `app.json`).
2. Copier **Client ID** et générer un **Client secret** → `EXPO_PUBLIC_GITHUB_CLIENT_ID` et `EXPO_PUBLIC_GITHUB_CLIENT_SECRET`.
3. Firebase > Authentication > **GitHub** > activer et y coller le même Client ID / Client secret.
4. ⚠️ Le secret est embarqué dans l'app (GitHub l'exige pour échanger le code). Acceptable pour un exposé ; en production, déplacer l'échange dans une Cloud Function.

## 5. Lancer

`signInWithPopup` n'existe pas en React Native, donc Google et GitHub passent par `expo-auth-session`. Conséquences :

- **Email/mot de passe, Firestore, Storage : fonctionnent dans Expo Go** (`pnpm start`, scanner le QR code).
- **Google et GitHub : nécessitent un development build** (le schéma `exposegl://` n'est pas géré par Expo Go) :
  ```bash
  pnpm exec expo run:android      # téléphone branché en USB (débogage USB activé), Android SDK installé
  # ou, dans le cloud :
  pnpm dlx eas-cli build --profile development --platform android
  ```

## 6. Vérifications

- Créer un élément sur deux appareils : il apparaît sur l'autre sans rafraîchir (temps réel).
- Se déconnecter / relancer l'app : la session est conservée.
- Ajouter une capture à un bug : la miniature s'affiche ; la remplacer ou la retirer supprime l'ancien fichier dans Storage.
- Sans connexion : l'accès Firestore est refusé (règles).

## Erreurs fréquentes

| Message | Cause |
|---|---|
| `Missing or insufficient permissions` | Règles Firestore/Storage non publiées, ou utilisateur non connecté |
| `auth/operation-not-allowed` | Mode de connexion non activé dans la console |
| `auth/invalid-api-key` / encadré « configuration manquante » | `.env` absent ou incomplet, ou Metro lancé sans `-c` |
| Google : `redirect_uri_mismatch` / erreur 400 | ID client Android/iOS non créé ou SHA-1 incorrect ; utiliser un development build |
| GitHub : `redirect_uri` invalide | Callback de l'OAuth App différent de `exposegl://auth/github` |
| Liste vide avec un message « Erreur Firestore » | Base non créée ou règles refusent l'accès |
