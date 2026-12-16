import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getDatabase, type Database } from 'firebase/database';
import type { Auth } from 'firebase/auth';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

/** True when the Firebase settings are in the environment. */
export const isFirebaseConfigured = Boolean(
  config.apiKey && config.authDomain && config.databaseURL && config.projectId && config.appId,
);

let app: FirebaseApp | null = null;
let db: Database | null = null;
let authPromise: Promise<Auth | null> | null = null;

if (isFirebaseConfigured) {
  app = initializeApp({
    apiKey: config.apiKey,
    authDomain: config.authDomain,
    databaseURL: config.databaseURL,
    projectId: config.projectId,
    appId: config.appId,
  });
  db = getDatabase(app);
}

/**
 * Firebase Auth is loaded on demand so its provider iframe and Google API
 * script never compete with first paint on mobile. The module (and its GSI
 * iframe) is only fetched once something actually needs auth state.
 */
export function getFirebaseAuth(): Promise<Auth | null> {
  if (!isFirebaseConfigured || !app) return Promise.resolve(null);
  if (!authPromise) {
    authPromise = import('firebase/auth').then(({ getAuth }) => getAuth(app!));
  }
  return authPromise;
}

export { db };
