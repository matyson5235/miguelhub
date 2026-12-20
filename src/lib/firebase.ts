import { initializeApp, type FirebaseApp } from 'firebase/app';
import { getDatabase, type Database } from 'firebase/database';
import type { Auth } from 'firebase/auth';

interface FirebaseConfig {
  apiKey?: string;
  authDomain?: string;
  databaseURL?: string;
  projectId?: string;
  appId?: string;
}

const envConfig: FirebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

function isCompleteConfig(value: unknown): value is Required<FirebaseConfig> {
  if (!value || typeof value !== 'object') return false;
  const config = value as FirebaseConfig;
  return Boolean(
    config.apiKey && config.authDomain && config.databaseURL && config.projectId && config.appId,
  );
}

/** True when the Firebase settings are in the environment or loaded at runtime. */
export let isFirebaseConfigured = isCompleteConfig(envConfig);

let app: FirebaseApp | null = null;
let db: Database | null = null;
let authPromise: Promise<Auth | null> | null = null;
let ensurePromise: Promise<boolean> | null = null;

function initFirebase(config: FirebaseConfig & Required<Pick<FirebaseConfig, 'apiKey' | 'authDomain' | 'databaseURL' | 'projectId' | 'appId'>>): void {
  if (app) return;
  app = initializeApp({
    apiKey: config.apiKey,
    authDomain: config.authDomain,
    databaseURL: config.databaseURL,
    projectId: config.projectId,
    appId: config.appId,
  });
  db = getDatabase(app);
  authPromise = null;
  isFirebaseConfigured = true;
}

if (isCompleteConfig(envConfig)) {
  initFirebase(envConfig);
}

// The desktop build does not receive Vite env vars, so it loads the public
// Firebase web config from the website at runtime. Cache it so offline starts
// still know the settings from a previous successful launch.
const RUNTIME_CONFIG_URL = 'https://miguel-hub.online/firebase-config.json';
const RUNTIME_CONFIG_KEY = 'miguelhub.firebaseConfig.v1';

function readCachedConfig(): unknown {
  try {
    const raw = window.localStorage.getItem(RUNTIME_CONFIG_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

if (!isFirebaseConfigured) {
  const cached = readCachedConfig();
  if (isCompleteConfig(cached)) initFirebase(cached);
}

async function fetchRuntimeConfig(): Promise<FirebaseConfig | null> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4000);
    try {
      const response = await fetch(RUNTIME_CONFIG_URL, {
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });
      if (!response.ok) return null;
      const data = (await response.json()) as unknown;
      return isCompleteConfig(data) ? data : null;
    } finally {
      clearTimeout(timer);
    }
  } catch {
    return null;
  }
}

/** Resolve Firebase settings at runtime when they were not present at build time. */
export function ensureFirebase(): Promise<boolean> {
  if (isFirebaseConfigured) return Promise.resolve(true);
  ensurePromise ??= fetchRuntimeConfig().then((config) => {
    if (!config || !isCompleteConfig(config)) return false;
    try {
      window.localStorage.setItem(RUNTIME_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Storage can be blocked; runtime settings still work for this session.
    }
    initFirebase(config);
    return true;
  });
  return ensurePromise;
}

/**
 * Firebase Auth is loaded on demand so its provider iframe and Google API
 * script never compete with first paint on mobile. The module (and its GSI
 * iframe) is only fetched once something actually needs auth state.
 */
export function getFirebaseAuth(): Promise<Auth | null> {
  if (!isFirebaseConfigured || !app) return Promise.resolve(null);
  if (!authPromise) {
    authPromise = import('firebase/auth').then(async (module) => {
      const auth = module.getAuth(app!);
      // Keep the signed-in session on disk so every restart stays signed in.
      try {
        await module.setPersistence(auth, module.indexedDBLocalPersistence);
      } catch {
        try {
          await module.setPersistence(auth, module.browserLocalPersistence);
        } catch {
          // Fall back to the SDK default when storage is blocked.
        }
      }
      return auth;
    });
  }
  return authPromise;
}

export { db };
