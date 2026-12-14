import type { RoomState } from '../rooms/roomTypes';

const CODE_ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/** Make a short room code that is easy to read aloud and to type. */
export function makeRoomCode(random: () => number = Math.random, length = 5): string {
  let code = '';
  for (let i = 0; i < length; i += 1) {
    code += CODE_ALPHABET[Math.floor(random() * CODE_ALPHABET.length)];
  }
  return code;
}

/** Clean a typed room code: upper case, letters and digits only. */
export function normalizeRoomCode(raw: string): string {
  return raw.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
}

export function isRoomCodeValid(code: string): boolean {
  return /^[A-Z0-9]{4,6}$/.test(code);
}

/**
 * Milliseconds into the current room track.
 * `now` is the client clock corrected with the server time offset.
 */
export function roomElapsedMs(room: RoomState | null, now: number): number {
  if (!room || !room.current) return 0;
  if (room.paused) return Math.max(0, room.pausedElapsed ?? 0);
  if (!room.startedAt) return Math.max(0, room.startElapsed ?? 0);
  return Math.max(0, now - room.startedAt + (room.startElapsed ?? 0));
}

export function formatClock(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${minutes}:${String(seconds).padStart(2, '0')}`;
}
