import { useCallback, useEffect, useState } from 'react';
import {
  beginSpotifyAuth,
  clearSpotifyToken,
  completeSpotifyAuth,
  getStoredSpotifyToken,
  getValidSpotifyToken,
  hasSpotifySession,
  readSpotifyCallback,
  removeSpotifyCallbackParams,
} from '../lib/spotifyAuth';
import {
  ensureSpotifyConfig,
  getSpotifyClientId,
  isSpotifyConfigured,
} from '../lib/spotifyConfig';

const PENDING_KEY = 'miguelhub.spotify.pending.v1';

export interface SpotifyPendingExport {
  trackIds: string[];
  playlistName: string;
}

export interface SpotifyController {
  configured: boolean | null;
  connected: boolean;
  error: string | null;
  notice: string | null;
  pending: SpotifyPendingExport | null;
  connect: (pending?: SpotifyPendingExport) => Promise<void>;
  disconnect: () => void;
  clearError: () => void;
  consumePending: () => void;
  getToken: () => Promise<string | null>;
}

function savePendingExport(pending: SpotifyPendingExport): void {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
  } catch {
    // Storage can be blocked; the user can simply reopen the export dialog.
  }
}

function readPendingExport(): SpotifyPendingExport | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SpotifyPendingExport>;
    if (!Array.isArray(parsed.trackIds) || typeof parsed.playlistName !== 'string') return null;
    return {
      trackIds: parsed.trackIds.filter((id): id is string => typeof id === 'string'),
      playlistName: parsed.playlistName,
    };
  } catch {
    return null;
  }
}

function clearPendingExport(): void {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // Ignore blocked storage.
  }
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Spotify connection failed.';
}

export function useSpotify(): SpotifyController {
  const [configured, setConfigured] = useState<boolean | null>(() =>
    isSpotifyConfigured ? true : null,
  );
  const [connected, setConnected] = useState<boolean>(() => hasSpotifySession());
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [pending, setPending] = useState<SpotifyPendingExport | null>(null);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      const ready = isSpotifyConfigured || (await ensureSpotifyConfig());
      if (cancelled) return;
      setConfigured(ready);

      const search = window.location.search;
      const callback = readSpotifyCallback(search);
      if (callback) {
        const savedPending = readPendingExport();
        try {
          if (!ready) throw new Error('Spotify export is not configured yet.');
          await completeSpotifyAuth(search, getSpotifyClientId());
          if (cancelled) return;
          setConnected(true);
          setNotice('Connected to Spotify.');
          if (savedPending) {
            setPending(savedPending);
            clearPendingExport();
          }
        } catch (err) {
          if (cancelled) return;
          setConnected(hasSpotifySession());
          setError(errorMessage(err));
          clearPendingExport();
        } finally {
          if (!cancelled) {
            const nextSearch = removeSpotifyCallbackParams(window.location.search);
            const next = `${window.location.pathname}${nextSearch}${window.location.hash}`;
            window.history.replaceState(window.history.state, '', next);
          }
        }
        return;
      }

      setConnected(hasSpotifySession());
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const connect = useCallback(async (pendingExport?: SpotifyPendingExport) => {
    setError(null);
    setNotice(null);
    const ready = isSpotifyConfigured || (await ensureSpotifyConfig());
    if (!ready) {
      setConfigured(false);
      setError('Spotify export is not configured yet.');
      return;
    }
    try {
      if (pendingExport) savePendingExport(pendingExport);
      const url = await beginSpotifyAuth(getSpotifyClientId());
      window.location.assign(url);
    } catch (err) {
      setError(errorMessage(err));
    }
  }, []);

  const disconnect = useCallback(() => {
    clearSpotifyToken();
    setConnected(false);
    setNotice(null);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);
  const consumePending = useCallback(() => setPending(null), []);

  const getToken = useCallback(async (): Promise<string | null> => {
    const token = await getValidSpotifyToken(getSpotifyClientId());
    if (!token) {
      setConnected(false);
      if (getStoredSpotifyToken()) clearSpotifyToken();
      setError('Spotify session expired. Reconnect and try again.');
    }
    return token;
  }, []);

  return {
    configured,
    connected,
    error,
    notice,
    pending,
    connect,
    disconnect,
    clearError,
    consumePending,
    getToken,
  };
}
