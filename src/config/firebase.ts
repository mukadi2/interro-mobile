import AsyncStorage from '@react-native-async-storage/async-storage';
import { getApp, getApps, initializeApp } from 'firebase/app';
// `getReactNativePersistence` n'existe que dans le build React Native de firebase/auth
// (résolu par Metro); il est absent des typings « browser ».
// @ts-ignore
import { getAuth, getReactNativePersistence, initializeAuth, type Auth } from 'firebase/auth';
import { getFirestore, initializeFirestore, type Firestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';
import { Platform } from 'react-native';

import { env } from './env';

/**
 * Valeurs de repli: sans .env, Firebase Auth lèverait une exception à l'import et
 * l'app planterait avant de pouvoir afficher « configuration manquante ».
 * Voir `isFirebaseConfigured` (config/env.ts) pour l'écran d'avertissement.
 */
const firebaseConfig = {
  apiKey: env.firebase.apiKey || 'missing-api-key',
  authDomain: env.firebase.authDomain || 'missing.firebaseapp.com',
  projectId: env.firebase.projectId || 'missing-project',
  storageBucket: env.firebase.storageBucket || 'missing.appspot.com',
  messagingSenderId: env.firebase.messagingSenderId || '0',
  appId: env.firebase.appId || 'missing-app-id',
};

// Fast Refresh ré-exécute ce module: ne jamais initialiser deux fois.
const alreadyInitialized = getApps().length > 0;
export const app = alreadyInitialized ? getApp() : initializeApp(firebaseConfig);

function createAuth(): Auth {
  if (Platform.OS === 'web' || alreadyInitialized) return getAuth(app);
  return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
}

function createDb(): Firestore {
  try {
    // La détection automatique du long-polling évite les coupures du flux temps réel
    // sur certains réseaux mobiles / proxys.
    return initializeFirestore(app, { experimentalAutoDetectLongPolling: true });
  } catch {
    return getFirestore(app); // déjà initialisé (Fast Refresh)
  }
}

export const auth = createAuth();
export const db = createDb();
export const storage = getStorage(app);
