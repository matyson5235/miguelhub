import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase';

declare global {
  interface Window {
    __MIGUELHUB_DESKTOP__?: boolean;
  }
}

/** True inside the bundled desktop app window (set by the Rust host). */
export function isDesktopApp(): boolean {
  return typeof window !== 'undefined' && Boolean(window.__MIGUELHUB_DESKTOP__);
}

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  configured: boolean;
  desktop: boolean;
  signIn: () => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
}

type AuthModule = typeof import('firebase/auth');

let authModulePromise: Promise<AuthModule> | null = null;
function loadAuthModule(): Promise<AuthModule> {
  authModulePromise ??= import('firebase/auth');
  return authModulePromise;
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);
  const desktop = isDesktopApp();

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    const start = async () => {
      const auth = await getFirebaseAuth();
      if (cancelled) return;
      if (!auth) {
        setLoading(false);
        return;
      }
      const { onAuthStateChanged } = await loadAuthModule();
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(
        auth,
        (nextUser) => {
          setUser(nextUser);
          setLoading(false);
        },
        (authError) => {
          setError(authError.message);
          setLoading(false);
        },
      );
    };

    let done = false;
    const events = ['pointerdown', 'touchstart', 'keydown'] as const;
    const once = () => {
      if (done) return;
      done = true;
      for (const event of events) window.removeEventListener(event, once);
      void start();
    };

    // Don't fetch Firebase Auth (and its Google iframe) until the visitor
    // actually interacts. That keeps third-party work off first paint/TBT.
    for (const event of events) {
      window.addEventListener(event, once, { passive: true });
    }

    return () => {
      cancelled = true;
      for (const event of events) window.removeEventListener(event, once);
      unsubscribe?.();
    };
  }, []);

  const signInAsGuest = useCallback(async () => {
    const auth = await getFirebaseAuth();
    if (!auth) {
      setError('Sign-in is not set up yet.');
      return;
    }
    setError(null);
    try {
      const { signInAnonymously } = await loadAuthModule();
      const result = await signInAnonymously(auth);
      if (result.user) setUser(result.user);
    } catch (signInError) {
      const message =
        signInError instanceof Error ? signInError.message : 'Guest sign-in failed.';
      setError(message);
    }
  }, []);

  const signIn = useCallback(async () => {
    if (isDesktopApp()) {
      await signInAsGuest();
      return;
    }
    const auth = await getFirebaseAuth();
    if (!auth) {
      setError('Sign-in is not set up yet.');
      return;
    }
    setError(null);
    try {
      const { GoogleAuthProvider, signInWithPopup } = await loadAuthModule();
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (result.user) setUser(result.user);
    } catch (signInError) {
      const message =
        signInError instanceof Error ? signInError.message : 'Sign-in failed.';
      setError(message);
    }
  }, [signInAsGuest]);

  const signOut = useCallback(async () => {
    const auth = await getFirebaseAuth();
    if (!auth) return;
    setError(null);
    const { signOut: firebaseSignOut } = await loadAuthModule();
    await firebaseSignOut(auth);
  }, []);

  return {
    user,
    loading,
    error,
    configured: isFirebaseConfigured,
    desktop,
    signIn,
    signInAsGuest,
    signOut,
  };
}
