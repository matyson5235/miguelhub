import { useCallback, useEffect, useRef, useState } from 'react';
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
  pending: boolean;
  error: string | null;
  configured: boolean;
  desktop: boolean;
  signIn: () => Promise<void>;
  signInAsGuest: () => Promise<void>;
  signOut: () => Promise<void>;
}

type AuthModule = typeof import('firebase/auth');

let authModulePromise: Promise<AuthModule> | null = null;
export function loadAuthModule(): Promise<AuthModule> {
  authModulePromise ??= import('firebase/auth');
  return authModulePromise;
}

const REDIRECT_FLAG = 'miguelhub.auth.redirect';

/** Popup failures that a full-page redirect can recover from. */
const REDIRECT_FALLBACK_CODES = new Set([
  'auth/popup-blocked',
  'auth/operation-not-supported-in-this-environment',
  'auth/third-party-cookie-blocked',
  'auth/web-storage-unsupported',
]);

function errorCode(error: unknown): string | null {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === 'string' ? code : null;
  }
  return null;
}

export function describeAuthError(error: unknown, fallback: string): string {
  const code = errorCode(error);
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
      return 'Sign-in was cancelled. Try again when you are ready.';
    case 'auth/popup-blocked':
      return 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.';
    case 'auth/operation-not-supported-in-this-environment':
    case 'auth/third-party-cookie-blocked':
      return 'This browser blocked the sign-in window. Try again, or allow cookies for this site.';
    case 'auth/unauthorized-domain':
      return 'This domain is not authorized for sign-in. Add it in Firebase Authentication → Settings → Authorized domains.';
    case 'auth/operation-not-allowed':
      return 'Google sign-in is not enabled for this Firebase project yet.';
    case 'auth/network-request-failed':
      return 'Network error while signing in. Check your connection and try again.';
    default:
      if (error instanceof Error && error.message) return error.message;
      return fallback;
  }
}

function takeRedirectFlag(): boolean {
  try {
    if (sessionStorage.getItem(REDIRECT_FLAG) !== '1') return false;
    sessionStorage.removeItem(REDIRECT_FLAG);
    return true;
  } catch {
    return false;
  }
}

function setRedirectFlag(): void {
  try {
    sessionStorage.setItem(REDIRECT_FLAG, '1');
  } catch {
    // Storage may be blocked; the redirect still works for this attempt.
  }
}

const DESKTOP_AUTH_BRIDGE_URL = 'https://miguel-hub.online/desktop-auth';
const DESKTOP_AUTH_POLL_MS = 1200;
const DESKTOP_AUTH_TIMEOUT_MS = 5 * 60 * 1000;

interface DesktopAuthPayload {
  nonce?: string;
  idToken?: string | null;
  accessToken?: string | null;
}

function desktopLoopbackOrigin(): string | null {
  if (typeof window === 'undefined') return null;
  const { protocol, hostname, port } = window.location;
  if (protocol !== 'http:') return null;
  if (hostname !== '127.0.0.1' && hostname !== 'localhost') return null;
  if (!/^\d{2,5}$/.test(port)) return null;
  return `http://${hostname}:${port}`;
}

function desktopAuthNonce(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const random = Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
  return `${Date.now().toString(36)}-${random}`;
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function openInSystemBrowser(url: string): void {
  // The Rust host intercepts target="_blank"/window.open for non-app origins
  // and opens them in the user's normal browser.
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  anchor.style.display = 'none';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

export function useAuth(): AuthState {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const desktop = isDesktopApp();
  const desktopAttemptRef = useRef(0);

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
      const { onAuthStateChanged, getRedirectResult } = await loadAuthModule();
      if (cancelled) return;
      unsubscribe = onAuthStateChanged(
        auth,
        (nextUser) => {
          setUser(nextUser);
          setLoading(false);
        },
        (authError) => {
          setError(describeAuthError(authError, 'Sign-in failed.'));
          setLoading(false);
        },
      );
      // Finish a Google sign-in that was redirected back to this page.
      void getRedirectResult(auth)
        .then((result) => {
          if (!cancelled && result?.user) setUser(result.user);
        })
        .catch((redirectError: unknown) => {
          if (!cancelled) {
            setError(describeAuthError(redirectError, 'Sign-in failed.'));
            setLoading(false);
          }
        });
    };

    // The desktop app must restore the saved session right away so the user
    // stays signed in after every restart. The website still waits for the
    // first interaction to keep third-party work off first paint.
    if (takeRedirectFlag() || desktop) {
      void start();
      return () => {
        cancelled = true;
        unsubscribe?.();
      };
    }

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
    desktopAttemptRef.current += 1;
    setPending(false);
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
      setError(describeAuthError(signInError, 'Guest sign-in failed.'));
    }
  }, []);

  const signIn = useCallback(async () => {
    const auth = await getFirebaseAuth();
    if (!auth) {
      setError('Sign-in is not set up yet.');
      return;
    }
    setError(null);
    if (isDesktopApp()) {
      const origin = desktopLoopbackOrigin();
      if (!origin) {
        setError('Google sign-in is only available inside Miguel Hub Desktop.');
        return;
      }
      const attempt = ++desktopAttemptRef.current;
      const nonce = desktopAuthNonce();
      const port = new URL(origin).port;
      setPending(true);
      try {
        openInSystemBrowser(
          `${DESKTOP_AUTH_BRIDGE_URL}?port=${encodeURIComponent(port)}&nonce=${encodeURIComponent(nonce)}`,
        );
        const { GoogleAuthProvider, signInWithCredential } = await loadAuthModule();
        const deadline = Date.now() + DESKTOP_AUTH_TIMEOUT_MS;
        let payload: DesktopAuthPayload | null = null;
        while (Date.now() < deadline && desktopAttemptRef.current === attempt) {
          await wait(DESKTOP_AUTH_POLL_MS);
          if (desktopAttemptRef.current !== attempt) return;
          try {
            const response = await fetch(`${origin}/__desktop_auth_result`, {
              cache: 'no-store',
            });
            if (!response.ok) continue;
            const text = (await response.text()).trim();
            if (!text || text === 'null') continue;
            const parsed = JSON.parse(text) as DesktopAuthPayload | null;
            if (
              parsed &&
              parsed.nonce === nonce &&
              (parsed.idToken || parsed.accessToken)
            ) {
              payload = parsed;
              break;
            }
          } catch {
            // The browser may take a moment before it hands off; keep polling.
          }
        }
        if (desktopAttemptRef.current !== attempt) return;
        if (!payload) {
          setError(
            'Sign-in was not completed. Finish signing in with Google in your browser, or try again.',
          );
          return;
        }
        const credential = GoogleAuthProvider.credential(
          payload.idToken ?? null,
          payload.accessToken ?? null,
        );
        const result = await signInWithCredential(auth, credential);
        if (result.user) setUser(result.user);
      } catch (desktopError) {
        setError(describeAuthError(desktopError, 'Google sign-in failed.'));
      } finally {
        if (desktopAttemptRef.current === attempt) setPending(false);
      }
      return;
    }
    try {
      const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } =
        await loadAuthModule();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        const result = await signInWithPopup(auth, provider);
        if (result.user) setUser(result.user);
      } catch (popupError) {
        const code = errorCode(popupError);
        if (!code || !REDIRECT_FALLBACK_CODES.has(code)) throw popupError;
        // Popup blocked or unsupported (for example strict cookie policies):
        // fall back to a full-page redirect, which works in every browser.
        setLoading(true);
        setRedirectFlag();
        await signInWithRedirect(auth, provider);
      }
    } catch (signInError) {
      setError(describeAuthError(signInError, 'Sign-in failed.'));
      setLoading(false);
    }
  }, []);

  const signOut = useCallback(async () => {
    desktopAttemptRef.current += 1;
    setPending(false);
    setLoading(false);
    const auth = await getFirebaseAuth();
    if (!auth) return;
    setError(null);
    const { signOut: firebaseSignOut } = await loadAuthModule();
    await firebaseSignOut(auth);
  }, []);

  return {
    user,
    loading,
    pending,
    error,
    configured: isFirebaseConfigured,
    desktop,
    signIn,
    signInAsGuest,
    signOut,
  };
}
