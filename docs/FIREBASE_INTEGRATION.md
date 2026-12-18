# Brancher Firebase (à faire plus tard)

Aujourd'hui rien n'est connecté. Ce plan indique **exactement** quoi remplacer. Seuls les fichiers de `src/services/` (+ `context/auth-context.tsx` pour le type utilisateur) changent ; les écrans restent identiques.

> Rappel Expo (AGENTS.md) : les API Expo changent à chaque SDK. Vérifier les docs de la version installée
> (https://docs.expo.dev/versions/v58.0.0/) et https://docs.expo.dev/guides/using-firebase/ avant de coder.

## 1. Préparer

1. Console Firebase : créer le projet, ajouter une **application Web**, copier la config.
2. Installer : `pnpm exec expo install firebase @react-native-async-storage/async-storage` (firebase >= 12 requis par Expo).
   Pour Google/GitHub : `pnpm exec expo install expo-auth-session expo-crypto expo-web-browser`.
3. Créer `.env` (ajouté au `.gitignore`) avec `EXPO_PUBLIC_FIREBASE_API_KEY`, `..._AUTH_DOMAIN`, `..._PROJECT_ID`, `..._STORAGE_BUCKET`, `..._MESSAGING_SENDER_ID`, `..._APP_ID`. Fournir un `.env.example` sans valeurs à l'équipe.
4. Créer `src/config/firebase.ts` : `initializeApp`, `initializeAuth` avec persistance AsyncStorage (`getReactNativePersistence`, présent dans le build React Native de `firebase/auth`), `getFirestore`, `getStorage`.

## 2. Authentification (`src/services/auth.ts`)

| Méthode actuelle (simulée) | Remplacer par |
|---|---|
| `onChange` | `onAuthStateChanged(auth, cb)` |
| `signInEmail` | `signInWithEmailAndPassword` |
| `registerEmail` | `createUserWithEmailAndPassword` + `updateProfile({ displayName })` |
| `signInSocial('google')` | OAuth Google → `signInWithCredential(auth, GoogleAuthProvider.credential(idToken))` |
| `signInSocial('github')` | OAuth GitHub → `signInWithCredential(auth, GithubAuthProvider.credential(accessToken))` |
| `signOut` | `signOut(auth)` |

- `signInWithPopup` n'existe pas en React Native : le jeton OAuth s'obtient avec `expo-auth-session` (dans `hooks/use-social-auth.ts`), puis on le passe à Firebase.
- Console Firebase > Authentication > Sign-in method : activer Email/Mot de passe, Google, GitHub.
- **Google** : ID client OAuth (Google Cloud Console). Le fournisseur `expo-auth-session/providers/google` est déprécié par Expo ; consulter https://docs.expo.dev/guides/google-authentication/ pour l'approche recommandée.
- **GitHub** : créer une OAuth App, callback `exposegl://auth/github` (le `scheme` est dans `app.json`). GitHub exige le *client secret* pour échanger le code : l'idéal est une Cloud Function ; le mettre dans l'app l'expose (tolérable uniquement pour un exposé).
- Google/GitHub **ne fonctionnent pas dans Expo Go** : il faut un development build (`pnpm exec expo run:android` ou `eas build --profile development`).
- Remplacer le type `AppUser` par `User` de `firebase/auth` (ou garder `AppUser` en mappant `uid`, `displayName`, `email`).
- Traduire les codes d'erreur Firebase (`auth/invalid-credential`, `auth/email-already-in-use`…) dans `authErrorMessage`.

## 3. Firestore temps réel (`src/services/crud.ts`)

Réécrire `createCrudService` : même signature, corps Firestore.

```ts
const ref = collection(db, name);
subscribe(onData, onError) {
  return onSnapshot(ref, (snap) => onData(snap.docs.map(d => ({ ...d.data(), id: d.id })) as T[]), onError);
}
create:  addDoc(ref, { ...data, createdAt: serverTimestamp() })
update:  updateDoc(doc(db, name, id), data)
remove:  deleteDoc(doc(db, name, id))
```

- Convertir `createdAt` (Timestamp) en millisecondes (`.toMillis()`) pour le tri côté client.
- Les paramètres `seed` des services ne servent plus : supprimer `seed.ts` (ou le garder pour un script d'import).
- Console : créer la base Firestore puis publier des règles (minimum : `allow read, write: if request.auth != null;`).

## 4. Storage des captures (`src/services/storage.ts`)

- `uploadScreenshot(localUri)` : `fetch(uri)` → `blob` → `uploadBytes(ref(storage, 'bug-screenshots/…'), blob)` → `getDownloadURL`.
- `deleteScreenshot(url)` : `deleteObject(ref(storage, url))`.
- Règles Storage : accès réservé aux utilisateurs connectés.

## 5. Vérification

- Créer un élément sur deux appareils : il doit apparaître sur l'autre sans rafraîchir (temps réel).
- Se déconnecter / reconnecter : la session persiste au relancement.
- Les 3 modes de connexion + la capture d'écran d'un bug fonctionnent.
