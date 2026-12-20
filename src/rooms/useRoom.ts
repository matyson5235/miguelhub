import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  get,
  limitToLast,
  onDisconnect,
  onValue,
  orderByChild,
  push,
  query,
  ref,
  remove,
  serverTimestamp,
  set,
  update,
} from 'firebase/database';
import type { User } from 'firebase/auth';
import { db, isFirebaseConfigured } from '../lib/firebase';
import { makeRoomCode, normalizeRoomCode } from '../lib/roomCode';
import type { Track } from '../data/tracks';
import type { RoomItem, RoomState } from './roomTypes';

export type RoomStatus = 'idle' | 'joining' | 'in-room';

export interface RoomApi {
  status: RoomStatus;
  code: string | null;
  room: RoomState | null;
  members: { uid: string; name: string }[];
  error: string | null;
  serverNow: () => number;
  createRoom: (user: User) => Promise<void>;
  joinRoom: (code: string, user: User) => Promise<void>;
  leaveRoom: () => Promise<void>;
  addTrack: (track: Track, user: User) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
  playItem: (key: string, item: RoomItem) => Promise<void>;
  pause: () => Promise<void>;
  resume: () => Promise<void>;
  next: () => Promise<void>;
  restart: () => Promise<void>;
  toggleLoop: () => Promise<void>;
}

function toItem(track: Track, user: User): RoomItem {
  return {
    trackId: track.id,
    title: track.title,
    artist: track.artist,
    youtubeId: track.youtubeId,
    addedBy: user.uid,
    addedByName: user.displayName || 'Guest',
    addedAt: Date.now(),
  };
}

const STORAGE_KEY = 'miguelhub.roomCode';
/** Room the app joins by default when it exists. */
const PREFERRED_ROOM = 'JBKGH';

export function useRoom(user: User | null = null): RoomApi {
  const [code, setCode] = useState<string | null>(null);
  const [room, setRoom] = useState<RoomState | null>(null);
  const [status, setStatus] = useState<RoomStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const offsetRef = useRef(0);
  const offsetSetRef = useRef(false);
  const myUidRef = useRef<string | null>(null);

  const serverNow = useCallback(() => Date.now() + offsetRef.current, []);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;
    return onValue(ref(db, '.info/serverTimeOffset'), (snapshot) => {
      // Keep the first offset so later small changes do not make the song jump.
      if (!offsetSetRef.current) {
        offsetRef.current = Number(snapshot.val()) || 0;
        offsetSetRef.current = true;
      }
    });
  }, []);

  useEffect(() => {
    if (!code || !db) {
      setRoom(null);
      return;
    }
    return onValue(
      ref(db, `rooms/${code}`),
      (snapshot) => {
        const value = snapshot.val() as RoomState | null;
        setRoom(value);
        if (!value) {
          // The room was removed, for example when everybody left.
          setStatus('idle');
          setCode(null);
        }
      },
      (listenError) => setError(listenError.message),
    );
  }, [code]);

  const createRoom = useCallback(async (user: User) => {
    if (!db) {
      setError('Rooms are not set up yet.');
      return;
    }
    setError(null);
    setStatus('joining');
    let newCode = makeRoomCode();
    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        const snapshot = await get(ref(db, `rooms/${newCode}`));
        if (!snapshot.exists()) break;
      } catch (readError) {
        setError(readError instanceof Error ? readError.message : 'Room lookup failed.');
        setStatus('idle');
        return;
      }
      newCode = makeRoomCode();
    }

    try {
      const roomRef = ref(db, `rooms/${newCode}`);
      await set(roomRef, {
        hostUid: user.uid,
        hostName: user.displayName || 'Host',
        createdAt: serverTimestamp(),
        current: null,
        startedAt: null,
        startElapsed: 0,
        paused: false,
        pausedElapsed: 0,
        loop: false,
      });
      await set(ref(db, `rooms/${newCode}/members/${user.uid}`), {
        name: user.displayName || 'Guest',
        joinedAt: Date.now(),
      });
      onDisconnect(ref(db, `rooms/${newCode}/members/${user.uid}`)).remove();
      myUidRef.current = user.uid;
      setCode(newCode);
      setStatus('in-room');
      try { localStorage.setItem(STORAGE_KEY, newCode); } catch { /* storage may be blocked */ }
    } catch (createError) {
      setError(createError instanceof Error ? createError.message : 'Could not create the room.');
      setStatus('idle');
    }
  }, []);

  const joinRoom = useCallback(async (rawCode: string, user: User) => {
    if (!db) {
      setError('Rooms are not set up yet.');
      return;
    }
    const nextCode = normalizeRoomCode(rawCode);
    setError(null);
    setStatus('joining');
    try {
      const snapshot = await get(ref(db, `rooms/${nextCode}`));
      if (!snapshot.exists()) {
        setError('No room has that code.');
        setStatus('idle');
        try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
        return;
      }
      await set(ref(db, `rooms/${nextCode}/members/${user.uid}`), {
        name: user.displayName || 'Guest',
        joinedAt: Date.now(),
      });
      onDisconnect(ref(db, `rooms/${nextCode}/members/${user.uid}`)).remove();
      myUidRef.current = user.uid;
      setCode(nextCode);
      setStatus('in-room');
      try { localStorage.setItem(STORAGE_KEY, nextCode); } catch { /* storage may be blocked */ }
    } catch (joinError) {
      setError(joinError instanceof Error ? joinError.message : 'Could not join the room.');
      setStatus('idle');
    }
  }, []);

  const leaveRoom = useCallback(async () => {
    const uid = myUidRef.current;
    if (db && code && uid) {
      // Rooms are permanent: leaving only removes your own name.
      await remove(ref(db, `rooms/${code}/members/${uid}`));
    }
    myUidRef.current = null;
    try { localStorage.removeItem(STORAGE_KEY); } catch { /* ignore */ }
    setCode(null);
    setRoom(null);
    setStatus('idle');
  }, [code]);

  const addTrack = useCallback(
    async (track: Track, user: User) => {
      if (!db || !code) return;
      const item = toItem(track, user);
      if (!room?.current) {
        await update(ref(db, `rooms/${code}`), {
          current: item,
          startedAt: serverTimestamp(),
          startElapsed: 0,
          paused: false,
          pausedElapsed: 0,
        });
      } else {
        await push(ref(db, `rooms/${code}/queue`), item);
      }
    },
    [code, room],
  );

  const removeItem = useCallback(
    async (key: string) => {
      if (!db || !code) return;
      await remove(ref(db, `rooms/${code}/queue/${key}`));
    },
    [code],
  );

  const playItem = useCallback(
    async (key: string, item: RoomItem) => {
      if (!db || !code) return;
      await update(ref(db, `rooms/${code}`), {
        current: item,
        startedAt: serverTimestamp(),
        startElapsed: 0,
        paused: false,
        pausedElapsed: 0,
      });
      await remove(ref(db, `rooms/${code}/queue/${key}`));
    },
    [code],
  );

  const pause = useCallback(async () => {
    if (!db || !code || !room?.current) return;
    const elapsed = room.paused
      ? room.pausedElapsed ?? 0
      : Math.max(0, serverNow() - (room.startedAt ?? serverNow()) + (room.startElapsed ?? 0));
    await update(ref(db, `rooms/${code}`), { paused: true, pausedElapsed: elapsed });
  }, [code, room, serverNow]);

  const resume = useCallback(async () => {
    if (!db || !code) return;
    await update(ref(db, `rooms/${code}`), {
      paused: false,
      startedAt: serverTimestamp(),
      startElapsed: room?.pausedElapsed ?? 0,
    });
  }, [code, room]);

  const next = useCallback(async () => {
    if (!db || !code) return;
    const entries = Object.entries(room?.queue ?? {});
    if (!entries.length) {
      await update(ref(db, `rooms/${code}`), { current: null, startedAt: null });
      return;
    }
    const [key, item] = entries[0];
    await playItem(key, item);
  }, [code, room, playItem]);

  const restart = useCallback(async () => {
    if (!db || !code || !room?.current) return;
    await update(ref(db, `rooms/${code}`), {
      startedAt: serverTimestamp(),
      startElapsed: 0,
      paused: false,
      pausedElapsed: 0,
    });
  }, [code, room]);

  const toggleLoop = useCallback(async () => {
    if (!db || !code) return;
    await update(ref(db, `rooms/${code}`), { loop: !(room?.loop ?? false) });
  }, [code, room]);

  const restoredRef = useRef(false);
  useEffect(() => {
    if (!user) {
      restoredRef.current = false;
      return;
    }
    if (restoredRef.current) return;
    restoredRef.current = true;

    const autoJoin = async () => {
      let target: string | null = null;
      if (db) {
        try {
          const preferred = await get(ref(db, `rooms/${PREFERRED_ROOM}`));
          if (preferred.exists()) target = PREFERRED_ROOM;
        } catch {
          target = null;
        }
        if (!target) {
          try {
            const snapshot = await get(
              query(ref(db, 'rooms'), orderByChild('createdAt'), limitToLast(1)),
            );
            const value = snapshot.val() as Record<string, unknown> | null;
            const keys = value ? Object.keys(value) : [];
            if (keys.length) target = keys[keys.length - 1];
          } catch {
            // The latest-room lookup needs the deployed database rules; fall back
            // to the last room saved on this device.
            target = null;
          }
        }
      }
      if (!target) {
        try {
          target = localStorage.getItem(STORAGE_KEY);
        } catch {
          target = null;
        }
      }
      if (target) await joinRoom(target, user);
    };

    void autoJoin();
  }, [user, joinRoom]);

  const members = useMemo(
    () =>
      Object.entries(room?.members ?? {}).map(([uid, member]) => ({
        uid,
        name: member?.name || 'Guest',
      })),
    [room],
  );

  return {
    status,
    code,
    room,
    members,
    error,
    serverNow,
    createRoom,
    joinRoom,
    leaveRoom,
    addTrack,
    removeItem,
    playItem,
    pause,
    resume,
    next,
    restart,
    toggleLoop,
  };
}
