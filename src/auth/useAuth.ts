import { useCallback, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../lib/firebase';

export interface AuthState {
  user: User | null;
  loading: boolean;
  error: string | null;
  configured: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }
    return onAuthStateChanged(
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
  }, []);

  const signIn = useCallback(async () => {
    if (!auth) {
      setError('Sign-in is not set up yet.');
      return;
    }
        setError(null);
    try {
      const result = await signInWithPopup(auth, new GoogleAuthProvider());
      if (result.user) setUser(result.user);
    } catch (signInError) {
      const message =
        signInError instanceof Error ? signInError.message : 'Sign-in failed.';
      setError(message);
    }
  }, []);

  const signOut = useCallback(async () => {
    if (!auth) return;
    setError(null);
    await firebaseSignOut(auth);
  }, []);

  return { user, loading, error, configured: isFirebaseConfigured, signIn, signOut };
}
