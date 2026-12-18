/**
 * Lecture centralisée des variables d'environnement (.env, préfixe EXPO_PUBLIC_).
 * IMPORTANT: Expo n'intègre que les accès littéraux `process.env.EXPO_PUBLIC_X`
 * (pas `process.env[nom]`), d'où cette liste explicite.
 */
export const env = {
  firebase: {
    apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY ?? '',
    authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN ?? '',
    projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID ?? '',
    storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET ?? '',
    messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID ?? '',
    appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID ?? '',
  },
  google: {
    webClientId: process.env.EXPO_PUBLIC_GOOGLE_CLIENT_ID ?? '',
    androidClientId: process.env.EXPO_PUBLIC_GOOGLE_ANDROID_CLIENT_ID ?? '',
    iosClientId: process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID ?? '',
  },
  github: {
    clientId: process.env.EXPO_PUBLIC_GITHUB_CLIENT_ID ?? '',
    clientSecret: process.env.EXPO_PUBLIC_GITHUB_CLIENT_SECRET ?? '',
  },
};

/** Noms des variables Firebase manquantes (vide = config complète). */
export const missingFirebaseVars: string[] = [
  ['EXPO_PUBLIC_FIREBASE_API_KEY', env.firebase.apiKey],
  ['EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN', env.firebase.authDomain],
  ['EXPO_PUBLIC_FIREBASE_PROJECT_ID', env.firebase.projectId],
  ['EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET', env.firebase.storageBucket],
  ['EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID', env.firebase.messagingSenderId],
  ['EXPO_PUBLIC_FIREBASE_APP_ID', env.firebase.appId],
]
  .filter(([, v]) => !v)
  .map(([k]) => k);

export const isFirebaseConfigured = missingFirebaseVars.length === 0;
