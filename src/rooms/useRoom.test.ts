import { act, renderHook, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import type { User } from 'firebase/auth';
import type { Track } from '../data/tracks';

const fake = vi.hoisted(() => {
  type Tree = Record<string, unknown>;
  const root: Tree = {};
  const listeners: { path: string; cb: (snapshot: unknown) => void; error?: (e: Error) => void }[] = [];

  const parts = (path: string) => path.split('/').filter(Boolean);

  const readNode = (path: string): unknown => {
    let node: unknown = root;
    for (const part of parts(path)) {
      if (node === null || typeof node !== 'object') return null;
      node = (node as Tree)[part];
    }
    return node ?? null;
  };

  const writeNode = (path: string, value: unknown) => {
    const keys = parts(path);
    if (!keys.length) return;
    let node = root;
    for (const key of keys.slice(0, -1)) {
      if (typeof node[key] !== 'object' || node[key] === null) node[key] = {};
      node = node[key] as Tree;
    }
    const last = keys[keys.length - 1];
    if (value === null) delete node[last];
    else node[last] = value;
  };

  interface QueryConstraint {
    type: 'orderByChild' | 'limitToLast';
    key?: string;
    count?: number;
  }

  interface FakeQuery {
    path: string;
    constraints?: QueryConstraint[];
  }

  const snapshotValue = (value: unknown) => ({
    exists: () => value !== null && value !== undefined,
    val: () => JSON.parse(JSON.stringify(value ?? null)),
  });

  const snapshotFor = (path: string) => snapshotValue(readNode(path));

  const readQuery = (reference: FakeQuery) => {
    const raw = readNode(reference.path);
    const constraints = reference.constraints ?? [];
    if (!constraints.length) return raw;
    if (raw === null || typeof raw !== 'object') return raw;
    let entries = Object.entries(raw as Tree);
    for (const constraint of constraints) {
      if (constraint.type === 'orderByChild' && constraint.key) {
        const key = constraint.key;
        entries = entries.sort(([, a], [, b]) => {
          const av = (a as Tree | null)?.[key];
          const bv = (b as Tree | null)?.[key];
          return Number(av ?? 0) - Number(bv ?? 0);
        });
      } else if (constraint.type === 'limitToLast' && constraint.count) {
        entries = entries.slice(-constraint.count);
      }
    }
    return Object.fromEntries(entries);
  };

  const emit = () => {
    for (const listener of [...listeners]) listener.cb(snapshotFor(listener.path));
  };

  // Firebase deletes a parent node when its last child goes away.
  const pruneEmpty = (path: string) => {
    const keys = parts(path);
    while (keys.length) {
      const node = readNode(keys.join('/'));
      if (node === null) {
        keys.pop();
        continue;
      }
      if (typeof node === 'object' && Object.keys(node as Tree).length === 0 && keys.length > 1) {
        keys.pop();
        writeNode(keys.join('/'), removeChild(readNode(keys.join('/')), parts(path)[keys.length]));
        continue;
      }
      break;
    }
  };

  const removeChild = (node: unknown, key: string) => {
    if (typeof node !== 'object' || node === null) return node;
    const copy = { ...(node as Tree) };
    delete copy[key];
    return Object.keys(copy).length ? copy : null;
  };

  let counter = 0;

  return {
    root,
    reset() {
      for (const key of Object.keys(root)) delete root[key];
      listeners.length = 0;
      counter = 0;
    },
    emit,
    read: readNode,
    ref: (_db: unknown, path: string) => ({ path }),
    query: (reference: { path: string }, ...constraints: QueryConstraint[]): FakeQuery => ({
      path: reference.path,
      constraints,
    }),
    orderByChild: (key: string): QueryConstraint => ({ type: 'orderByChild', key }),
    limitToLast: (count: number): QueryConstraint => ({ type: 'limitToLast', count }),
    get: async (reference: { path: string; constraints?: QueryConstraint[] }) => {
      if (reference.constraints?.length) return snapshotValue(readQuery(reference));
      return snapshotFor(reference.path);
    },
    set: async (reference: { path: string }, value: unknown) => {
      writeNode(reference.path, value);
      emit();
    },
    update: async (reference: { path: string }, value: Tree) => {
      const current = readNode(reference.path);
      writeNode(reference.path, {
        ...(typeof current === 'object' && current ? (current as Tree) : {}),
        ...value,
      });
      emit();
    },
    remove: async (reference: { path: string }) => {
      writeNode(reference.path, null);
      pruneEmpty(reference.path);
      emit();
    },
    push: async (reference: { path: string }, value: unknown) => {
      counter += 1;
      const key = `key-${String(counter).padStart(4, '0')}`;
      writeNode(`${reference.path}/${key}`, value);
      emit();
      return { key };
    },
    onValue: (
      reference: { path: string },
      cb: (snapshot: unknown) => void,
      error?: (e: Error) => void,
    ) => {
      listeners.push({ path: reference.path, cb, error });
      cb(snapshotFor(reference.path));
      return () => {
        const index = listeners.findIndex((listener) => listener.cb === cb);
        if (index >= 0) listeners.splice(index, 1);
      };
    },
    onDisconnect: () => ({ remove: async () => {} }),
    serverTimestamp: () => 1_000_000,
  };
});

vi.mock('../lib/firebase', () => ({ db: {}, isFirebaseConfigured: true }));

vi.mock('firebase/database', () => ({
  ref: fake.ref,
  query: fake.query,
  orderByChild: fake.orderByChild,
  limitToLast: fake.limitToLast,
  get: fake.get,
  set: fake.set,
  update: fake.update,
  remove: fake.remove,
  push: fake.push,
  onValue: fake.onValue,
  onDisconnect: fake.onDisconnect,
  serverTimestamp: fake.serverTimestamp,
}));

const { useRoom } = await import('./useRoom');

const user = { uid: 'u1', displayName: 'Ana' } as User;
const track: Track = {
  id: 't1',
  title: 'MONTAGEM TEST',
  artist: 'Tester',
  youtubeId: 'abcdefghijk',
  tags: ['miguel'],
  category: 'miguel',
};

describe('useRoom', () => {
  it('creates a room with a host and a member', async () => {
    fake.reset();
    const { result } = renderHook(() => useRoom());

    await act(async () => {
      await result.current.createRoom(user);
    });

    expect(result.current.status).toBe('in-room');
    const code = result.current.code ?? '';
    expect(code).toMatch(/^[A-Z0-9]{5}$/);

    const stored = fake.read(`rooms/${code}`) as Record<string, unknown>;
    expect(stored.hostUid).toBe('u1');
    expect(stored.current).toBeNull();
    expect((stored.members as Record<string, { name: string }>).u1.name).toBe('Ana');
  });

  it('prefers room JBKGH over newer rooms when it exists', async () => {
    fake.reset();
    await fake.set(
      { path: 'rooms/JBKGH' },
      {
        hostUid: 'u2',
        hostName: 'Main',
        createdAt: 50,
        members: { u2: { name: 'Main', joinedAt: 1 } },
      },
    );
    await fake.set(
      { path: 'rooms/NEWER' },
      {
        hostUid: 'u3',
        hostName: 'New',
        createdAt: 200,
        members: { u3: { name: 'New', joinedAt: 2 } },
      },
    );

    const { result } = renderHook(() => useRoom(user));

    await waitFor(() => expect(result.current.status).toBe('in-room'));
    expect(result.current.code).toBe('JBKGH');
  });

  it('auto-joins the newest room when a user signs in', async () => {
    fake.reset();
    await fake.set(
      { path: 'rooms/OLDER' },
      {
        hostUid: 'u2',
        hostName: 'Old',
        createdAt: 100,
        members: { u2: { name: 'Old', joinedAt: 1 } },
      },
    );
    await fake.set(
      { path: 'rooms/NEWER' },
      {
        hostUid: 'u3',
        hostName: 'New',
        createdAt: 200,
        members: { u3: { name: 'New', joinedAt: 2 } },
      },
    );

    const { result } = renderHook(() => useRoom(user));

    await waitFor(() => expect(result.current.status).toBe('in-room'));
    expect(result.current.code).toBe('NEWER');
    expect(result.current.room?.hostName).toBe('New');
    const stored = fake.read('rooms/NEWER/members/u1') as { name: string };
    expect(stored.name).toBe('Ana');
  });

  it('reports a code that does not exist', async () => {
    fake.reset();
    const { result } = renderHook(() => useRoom());

    await act(async () => {
      await result.current.joinRoom('ZZZZZ', user);
    });

    expect(result.current.status).toBe('idle');
    expect(result.current.error).toBe('No room has that code.');
  });

  it('adds the same track for more than one person', async () => {
    fake.reset();
    const { result } = renderHook(() => useRoom());

    await act(async () => {
      await result.current.createRoom(user);
    });
    const code = result.current.code ?? '';

    // The first add starts playing immediately; the next ones queue up.
    await act(async () => {
      await result.current.addTrack(track, user);
    });
    await waitFor(() => expect(result.current.room?.current).toBeTruthy());
    await act(async () => {
      await result.current.addTrack(track, user);
      await result.current.addTrack(track, { uid: 'u2', displayName: 'Ben' } as User);
    });

    const queue = fake.read(`rooms/${code}/queue`) as Record<string, { addedByName: string }>;
    expect(Object.keys(queue)).toHaveLength(2);
    expect(Object.values(queue).map((item) => item.addedByName)).toEqual(['Ana', 'Ben']);
  });

  it('starts a track from the queue and removes it from the queue', async () => {
    fake.reset();
    const { result } = renderHook(() => useRoom());

    await act(async () => {
      await result.current.createRoom(user);
    });
    const code = result.current.code ?? '';

    await act(async () => {
      await result.current.addTrack(track, user);
    });
    await waitFor(() => expect(result.current.room?.current).toBeTruthy());
    await act(async () => {
      await result.current.addTrack(track, user);
    });
    await waitFor(() => expect(result.current.room?.queue).toBeTruthy());

    const [key, item] = Object.entries(result.current.room?.queue ?? {})[0];
    await act(async () => {
      await result.current.playItem(key, item);
    });

    expect(result.current.room?.current?.title).toBe('MONTAGEM TEST');
    expect(result.current.room?.startedAt).toBe(1_000_000);
    expect(Object.keys(result.current.room?.queue ?? {})).toHaveLength(0);
    expect(fake.read(`rooms/${code}/current`)).toMatchObject({ trackId: 't1' });
  });
});
