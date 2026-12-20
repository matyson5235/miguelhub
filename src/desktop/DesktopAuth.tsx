import { useCallback, useEffect, useState } from 'react';
import { ensureFirebase, getFirebaseAuth, isFirebaseConfigured } from '../lib/firebase';
import { describeAuthError, loadAuthModule } from '../auth/useAuth';

const PENDING_KEY = 'miguelhub.auth.desktopBridge';
const POPUP_FALLBACK_CODES = new Set([
  'auth/popup-blocked',
  'auth/operation-not-supported-in-this-environment',
  'auth/third-party-cookie-blocked',
  'auth/web-storage-unsupported',
]);

interface PendingBridge {
  port: string;
  nonce: string;
}

function errorCode(error: unknown): string | null {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === 'string' ? code : null;
  }
  return null;
}

function validPort(raw: string | null): string | null {
  if (!raw) return null;
  if (!/^\d{2,5}$/.test(raw)) return null;
  const port = Number(raw);
  if (!Number.isInteger(port) || port < 1 || port > 65535) return null;
  return String(port);
}

function validNonce(raw: string | null): string | null {
  if (!raw || raw.length > 128) return null;
  return raw;
}

function readPendingBridge(): PendingBridge | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { port?: unknown; nonce?: unknown };
    const port = validPort(typeof parsed.port === 'string' ? parsed.port : null);
    const nonce = validNonce(typeof parsed.nonce === 'string' ? parsed.nonce : null);
    return port && nonce ? { port, nonce } : null;
  } catch {
    return null;
  }
}

function writePendingBridge(port: string, nonce: string): void {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ port, nonce }));
  } catch {
    // Storage can be blocked; the query string and redirect URL still work.
  }
}

function clearPendingBridge(): void {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // Ignore blocked storage.
  }
}

function bridgeFromUrl(): PendingBridge | null {
  try {
    const params = new URLSearchParams(window.location.search);
    const port = validPort(params.get('port'));
    const nonce = validNonce(params.get('nonce'));
    return port && nonce ? { port, nonce } : null;
  } catch {
    return null;
  }
}

/** True when the browser is on the desktop sign-in bridge page. */
export function isDesktopAuthRoute(): boolean {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/desktop-auth') return true;
  return readPendingBridge() !== null;
}

type BridgeStatus = 'idle' | 'working' | 'redirecting' | 'done' | 'error';

/**
 * Website page opened by the desktop app's system browser. It finishes Google
 * auth on the normal site origin and hands the Google credential to the local
 * loopback server the desktop webview owns.
 */
export function DesktopAuth() {
  const [bridge] = useState<PendingBridge | null>(() => bridgeFromUrl() ?? readPendingBridge());
  const port = bridge?.port ?? null;
  const nonce = bridge?.nonce ?? null;
  const [status, setStatus] = useState<BridgeStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const [configured, setConfigured] = useState(isFirebaseConfigured);

  const sendToDesktop = useCallback(
    (
      idToken: string | null | undefined,
      accessToken: string | null | undefined,
      targetPort: string,
      targetNonce: string,
    ) => {
      if (!idToken && !accessToken) {
        setError('Google did not return a sign-in token. Try again.');
        setStatus('error');
        clearPendingBridge();
        return;
      }
      const payload = JSON.stringify({
        nonce: targetNonce,
        idToken: idToken ?? null,
        accessToken: accessToken ?? null,
      });
      clearPendingBridge();
      setStatus('redirecting');
      window.location.assign(
        `http://127.0.0.1:${targetPort}/__desktop_auth?payload=${encodeURIComponent(payload)}`,
      );
    },
    [],
  );

  // If Google auth fell back to a redirect, finish that result here.
  useEffect(() => {
    if (!port || !nonce) return;
    let cancelled = false;

    const finishRedirect = async () => {
      const ready = await ensureFirebase();
      if (cancelled) return;
      setConfigured(ready);
      if (!ready) {
        setError('Sign-in is not set up yet.');
        setStatus('error');
        return;
      }
      const auth = await getFirebaseAuth();
      if (cancelled) return;
      if (!auth) {
        setError('Sign-in is not set up yet.');
        setStatus('error');
        return;
      }
      try {
        const { GoogleAuthProvider, getRedirectResult } = await loadAuthModule();
        const result = await getRedirectResult(auth);
        if (cancelled) return;
        if (result?.user) {
          const credential = GoogleAuthProvider.credentialFromResult(result);
          setStatus('working');
          sendToDesktop(credential?.idToken, credential?.accessToken, port, nonce);
        }
      } catch (redirectError) {
        if (cancelled) return;
        clearPendingBridge();
        setError(describeAuthError(redirectError, 'Google sign-in failed.'));
        setStatus('error');
      }
    };

    void finishRedirect();
    return () => {
      cancelled = true;
    };
  }, [port, nonce, sendToDesktop]);

  const handleSignIn = useCallback(async () => {
    if (!port || !nonce) {
      setError('Open this page from Miguel Hub Desktop to sign in.');
      setStatus('error');
      return;
    }
    setError(null);
    setStatus('working');
    try {
      const ready = await ensureFirebase();
      setConfigured(ready);
      if (!ready) {
        setError('Sign-in is not set up yet.');
        setStatus('error');
        return;
      }
      const auth = await getFirebaseAuth();
      if (!auth) {
        setError('Sign-in is not set up yet.');
        setStatus('error');
        return;
      }
      const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } = await loadAuthModule();
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        const result = await signInWithPopup(auth, provider);
        const credential = GoogleAuthProvider.credentialFromResult(result);
        setStatus('working');
        sendToDesktop(credential?.idToken, credential?.accessToken, port, nonce);
      } catch (popupError) {
        const code = errorCode(popupError);
        if (!code || !POPUP_FALLBACK_CODES.has(code)) throw popupError;
        writePendingBridge(port, nonce);
        await signInWithRedirect(auth, provider);
      }
    } catch (signInError) {
      clearPendingBridge();
      setError(describeAuthError(signInError, 'Google sign-in failed.'));
      setStatus('error');
    }
  }, [port, nonce, sendToDesktop]);

  return (
    <main className="desktop-auth" role="main">
      <title>Sign in to Miguel Hub Desktop</title>
      <section className="desktop-auth-card">
        <a className="brand desktop-auth-brand" href="/">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          <span>Miguel <strong>Hub</strong></span>
        </a>
        <h1>Finish desktop sign-in</h1>
        {status === 'redirecting' || status === 'done' ? (
          <p className="desktop-auth-status">Signed in. Returning to the desktop app…</p>
        ) : !configured ? (
          <p className="desktop-auth-status">Loading sign-in…</p>
        ) : (
          <>
            <p className="desktop-auth-copy">
              Sign in with Google to hand your session back to Miguel Hub Desktop. This
              browser tab can be closed once you are done.
            </p>
            {error && (
              <p className="desktop-auth-error" role="alert">
                {error}
              </p>
            )}
            <button
              type="button"
              className="room-primary desktop-auth-button"
              onClick={() => void handleSignIn()}
              disabled={status === 'working' || !port || !nonce}
              style={{ touchAction: 'manipulation' }}
            >
              {status === 'working' ? 'Signing in…' : 'Sign in with Google'}
            </button>
            {(!port || !nonce) && (
              <p className="desktop-auth-error" role="alert">
                Open the sign-in window from Miguel Hub Desktop to continue.
              </p>
            )}
          </>
        )}
      </section>
    </main>
  );
}
