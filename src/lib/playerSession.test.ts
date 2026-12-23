import { beforeEach, describe, expect, it } from 'vitest';
import { REAL_TRACK_COUNT } from '../catalog/catalog';
import {
  PLAYER_SESSION_KEY,
  clearPlayerSession,
  loadPlayerSession,
  savePlayerSession,
} from './playerSession';

describe('player session persistence', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('saves and restores the queue and index', () => {
    savePlayerSession([3, 1, 4], 1);
    expect(loadPlayerSession()).toEqual({ queue: [3, 1, 4], index: 1 });
  });

  it('clamps out-of-range indices and drops invalid refs', () => {
    window.localStorage.setItem(
      PLAYER_SESSION_KEY,
      JSON.stringify({ queue: [0, -1, 2, REAL_TRACK_COUNT + 5], index: 99 }),
    );
    expect(loadPlayerSession()).toEqual({ queue: [0, 2], index: 1 });
  });

  it('returns null for empty, missing or corrupt data', () => {
    expect(loadPlayerSession()).toBeNull();
    savePlayerSession([], 0);
    expect(loadPlayerSession()).toBeNull();
    window.localStorage.setItem(PLAYER_SESSION_KEY, '{broken');
    expect(loadPlayerSession()).toBeNull();
  });

  it('clears the saved session', () => {
    savePlayerSession([2], 0);
    clearPlayerSession();
    expect(loadPlayerSession()).toBeNull();
  });
});
