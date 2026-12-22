import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { onValue, ref, remove, set } from 'firebase/database';
import { db } from '../lib/firebase';
import { refFromId } from '../catalog/catalog';
import { CrateStorage } from '../storage/CrateStorage';

const LEGACY_FAVORITES_KEY = 'miguelhub.favorites';

function isKnownTrackId(id: string): boolean {
  return refFromId(id) !== null;
}

export interface FavoritesApi {
  favorites: ReadonlySet<string>;
  toggleFavorite: (id: string) => void;
  addFavorites: (ids: readonly string[]) => number;
}

/**
 * Favorites live in CrateStorage for instant, offline-friendly toggles and
 * mirror to per-child Firebase paths for signed-in listeners. Writing the
 * whole favorites map (the old behaviour) made every toggle O(favorites).
 */
export function useFavorites(user: User | null): FavoritesApi {
  const storeRef = useRef<CrateStorage | null>(null);
  const migratedPrefixRef = useRef<string | null>(null);

  const getStore = useCallback((): CrateStorage => {
    if (!storeRef.current) storeRef.current = new CrateStorage();
    return storeRef.current;
  }, []);

  const [favorites, setFavorites] = useState<Set<string>>(() => {
    const store = getStore();
    let ids = store.getFavorites().filter(isKnownTrackId);
    try {
      if (ids.length === 0 && typeof window !== 'undefined') {
        const raw = window.localStorage.getItem(LEGACY_FAVORITES_KEY);
        const parsed = raw ? (JSON.parse(raw) as unknown) : null;
        if (Array.isArray(parsed)) {
          const legacy = parsed.filter(
            (id): id is string => typeof id === 'string' && isKnownTrackId(id),
          );
          if (legacy.length > 0) {
            store.replaceFavorites(legacy);
            ids = legacy;
          }
        }
      }
    } catch {
      // Legacy key is optional; storage may be blocked.
    }
    return new Set(ids);
  });

  const uid = user?.uid ?? null;

  const toggleFavorite = useCallback(
    (id: string) => {
      if (!isKnownTrackId(id)) return;
      const nextIds = getStore().toggleFavorite(id);
      const next = new Set(nextIds.filter(isKnownTrackId));
      setFavorites(next);

      const database = db;
      if (uid && database) {
        const itemRef = ref(database, `users/${uid}/favorites/${id}`);
        if (next.has(id)) {
          void set(itemRef, true).catch(() => {
            // Offline writes are queued by Firebase; local state stays correct.
          });
        } else {
          void remove(itemRef).catch(() => {
            // Ignore transient write failures.
          });
        }
      }
    },
    [getStore, uid],
  );

  const addFavorites = useCallback(
    (ids: readonly string[]): number => {
      const known = [...new Set(ids.filter(isKnownTrackId))];
      if (known.length === 0) return 0;
      const store = getStore();
      const existing = new Set(store.getFavorites().filter(isKnownTrackId));
      const added = known.filter((id) => !existing.has(id));
      if (added.length === 0) return 0;
      const nextIds = store.replaceFavorites([...existing, ...added]);
      setFavorites(new Set(nextIds.filter(isKnownTrackId)));

      const database = db;
      if (uid && database) {
        for (const id of added) {
          void set(ref(database, `users/${uid}/favorites/${id}`), true).catch(() => {
            // Offline writes are queued by Firebase; local state stays correct.
          });
        }
      }
      return added.length;
    },
    [getStore, uid],
  );

  // Load favorites from Firebase for the signed-in user and mirror them locally.
  useEffect(() => {
    const database = db;
    if (!uid || !database) return;
    let cancelled = false;
    const favRef = ref(database, `users/${uid}/favorites`);
    const unsubscribe = onValue(favRef, (snapshot) => {
      if (cancelled) return;
      const value = snapshot.val() as Record<string, boolean> | null;
      const serverIds = value ? Object.keys(value).filter(isKnownTrackId) : [];

      if (serverIds.length > 0) {
        getStore().replaceFavorites(serverIds);
        setFavorites(new Set(serverIds));
        return;
      }

      // First sign-in on this device: migrate local favorites once per user.
      if (migratedPrefixRef.current !== uid) {
        migratedPrefixRef.current = uid;
        const local = getStore().getFavorites().filter(isKnownTrackId);
        if (local.length > 0) {
          for (const id of local) {
            void set(ref(database, `users/${uid}/favorites/${id}`), true).catch(() => {
              // Ignore; the listener will reconcile.
            });
          }
          return;
        }
      }
      setFavorites(new Set());
    });
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [getStore, uid]);

  return { favorites, toggleFavorite, addFavorites };
}
