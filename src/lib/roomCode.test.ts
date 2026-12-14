import { describe, expect, it } from 'vitest';
import {
  formatClock,
  isRoomCodeValid,
  makeRoomCode,
  normalizeRoomCode,
  roomElapsedMs,
} from './roomCode';
import type { RoomState } from '../rooms/roomTypes';

const baseRoom: RoomState = {
  hostUid: 'host',
  hostName: 'Host',
  createdAt: 0,
  current: {
    trackId: 't1',
    title: 'Track',
    artist: 'Artist',
    youtubeId: 'abcdefghijk',
    addedBy: 'host',
    addedByName: 'Host',
    addedAt: 0,
  },
  startedAt: 10_000,
  startElapsed: 0,
  paused: false,
  pausedElapsed: 0,
};

describe('roomCode', () => {
  it('makes a readable code with the given length', () => {
    const code = makeRoomCode(() => 0.5, 5);
    expect(code).toHaveLength(5);
    expect(code).toMatch(/^[A-Z2-9]{5}$/);
  });

  it('normalizes typed codes', () => {
    expect(normalizeRoomCode(' ab-cd1 ')).toBe('ABCD1');
    expect(normalizeRoomCode('abcdefghij')).toBe('ABCDEF');
  });

  it('accepts codes of four to six characters', () => {
    expect(isRoomCodeValid('ABCD')).toBe(true);
    expect(isRoomCodeValid('ABCDEF')).toBe(true);
    expect(isRoomCodeValid('ABC')).toBe(false);
    expect(isRoomCodeValid('ab12')).toBe(false);
  });

  it('works out how far the room track has played', () => {
    expect(roomElapsedMs(baseRoom, 15_000)).toBe(5_000);
    expect(roomElapsedMs({ ...baseRoom, paused: true, pausedElapsed: 4_000 }, 90_000)).toBe(4_000);
    expect(roomElapsedMs({ ...baseRoom, startElapsed: 8_000 }, 12_000)).toBe(10_000);
    expect(roomElapsedMs({ ...baseRoom, current: null }, 12_000)).toBe(0);
  });

  it('formats a clock', () => {
    expect(formatClock(0)).toBe('0:00');
    expect(formatClock(65_000)).toBe('1:05');
    expect(formatClock(-5)).toBe('0:00');
  });
});
