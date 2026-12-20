import { useCallback, useEffect, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import { get, onValue, ref, update } from 'firebase/database';
import { db } from '../lib/firebase';
import { getFirebaseAuth } from '../lib/firebase';
import {
  defaultProfileForUser,
  normalizeUsername,
  validateProfile,
  type UserProfile,
} from './profile';

export interface ProfileApi {
  profile: UserProfile | null;
  loading: boolean;
  saving: boolean;
  error: string | null;
  savedAt: number | null;
  saveProfile: (draft: UserProfile) => Promise<boolean>;
}

function localKey(uid: string): string {
  return `miguelhub.profile.${uid}`;
}

function readLocalProfile(uid: string): UserProfile | null {
  try {
    const raw = window.localStorage.getItem(localKey(uid));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UserProfile>;
    if (!parsed || typeof parsed.displayName !== 'string') return null;
    return {
      displayName: parsed.displayName,
      username: typeof parsed.username === 'string' ? parsed.username : '',
      bio: typeof parsed.bio === 'string' ? parsed.bio : '',
      avatarHue: typeof parsed.avatarHue === 'number' ? parsed.avatarHue : 0,
    };
  } catch {
    return null;
  }
}

function writeLocalProfile(uid: string, profile: UserProfile): void {
  try {
    window.localStorage.setItem(localKey(uid), JSON.stringify(profile));
  } catch {
    // Storage can be blocked; the live profile still updates in memory.
  }
}

export function useProfile(user: User | null): ProfileApi {
  const [profile, setProfile] = useState<UserProfile | null>(() =>
    user ? readLocalProfile(user.uid) ?? defaultProfileForUser(user) : null,
  );
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const uidRef = useRef<string | null>(user?.uid ?? null);

  useEffect(() => {
    uidRef.current = user?.uid ?? null;
    setError(null);
    setSavedAt(null);
    if (!user) {
      setProfile(null);
      setLoading(false);
      return;
    }

    const fallback = readLocalProfile(user.uid) ?? defaultProfileForUser(user);
    setProfile(fallback);

    if (!db) {
      setLoading(false);
      return;
    }

    setLoading(true);
    let cancelled = false;
    const profileRef = ref(db, `users/${user.uid}/profile`);
    const unsubscribe = onValue(
      profileRef,
      (snapshot) => {
        if (cancelled) return;
        setLoading(false);
        const value = snapshot.val() as Partial<UserProfile> | null;
        if (value && typeof value.displayName === 'string') {
          const next: UserProfile = {
            displayName: value.displayName,
            username: typeof value.username === 'string' ? value.username : fallback.username,
            bio: typeof value.bio === 'string' ? value.bio : '',
            avatarHue: typeof value.avatarHue === 'number' ? value.avatarHue : fallback.avatarHue,
          };
          writeLocalProfile(user.uid, next);
          setProfile(next);
        } else {
          setProfile(fallback);
        }
      },
      (listenError) => {
        if (cancelled) return;
        setLoading(false);
        setError(listenError.message);
      },
    );

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [user]);

  const saveProfile = useCallback(
    async (draft: UserProfile): Promise<boolean> => {
      const currentUid = uidRef.current;
      if (!currentUid) return false;
      const { profile: clean, errors } = validateProfile(draft, profile?.username);
      if (!clean) {
        const firstError = Object.values(errors)[0] ?? 'Check the highlighted fields.';
        setError(firstError);
        return false;
      }

      setSaving(true);
      setError(null);
      try {
        if (db) {
          const username = normalizeUsername(clean.username);
          const handleRef = ref(db, `usernames/${username}`);
          const handleSnapshot = await get(handleRef);
          if (handleSnapshot.exists() && handleSnapshot.val() !== currentUid) {
            setError('That username is already taken. Try another one.');
            setSaving(false);
            return false;
          }

          const previousUsername = normalizeUsername(profile?.username ?? '');
          const updates: Record<string, unknown> = {
            [`users/${currentUid}/profile`]: clean,
            [`usernames/${username}`]: currentUid,
          };
          if (previousUsername && previousUsername !== username) {
            updates[`usernames/${previousUsername}`] = null;
          }
          try {
            await update(ref(db), updates);
          } catch (updateError) {
            const message = updateError instanceof Error ? updateError.message : '';
            if (/permission_denied/i.test(message)) {
              setError('Could not save your profile. The server denied the change.');
            } else {
              setError(message || 'Could not save your profile.');
            }
            setSaving(false);
            return false;
          }
        }

        const auth = await getFirebaseAuth();
        const current = auth?.currentUser;
        if (current) {
          try {
            const { updateProfile } = await import('firebase/auth');
            await updateProfile(current, { displayName: clean.displayName });
          } catch {
            // Profile data still saved; auth display name is cosmetic.
          }
        }

        writeLocalProfile(currentUid, clean);
        setProfile(clean);
        setSavedAt(Date.now());
        setSaving(false);
        return true;
      } catch (saveError) {
        setError(saveError instanceof Error ? saveError.message : 'Could not save your profile.');
        setSaving(false);
        return false;
      }
    },
    [profile?.username],
  );

  return { profile, loading, saving, error, savedAt, saveProfile };
}
