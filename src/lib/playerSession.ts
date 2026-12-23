import { REAL_TRACK_COUNT, type TrackRef } from '../catalog/catalog';

/**
 * Lightweight persistence for the player queue so a reload or accidental tab
 * close does not lose "continue listening". Only indices into the static
 * catalog are stored, so the payload stays tiny.
 */
export const PLAYER_SESSION_KEY = 'miguelhub.player.session.v1';

export interface PlayerSession {
  queue: TrackRef[];
  index: number;
}

export function loadPlayerSession(): PlayerSession | null {
  try {
    if (typeof window === 'undefined') return null;
    const raw = window.localStorage.getItem(PLAYER_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = parsed as { queue?: unknown; index?: unknown };
    if (!Array.isArray(candidate.queue)) return null;
    const queue = candidate.queue.filter(
      (value): value is TrackRef =>
        typeof value === 'number' &&
        Number.isInteger(value) &&
        value >= 0 &&
        value < REAL_TRACK_COUNT,
    );
    if (queue.length === 0) return null;
    const rawIndex = typeof candidate.index === 'number' ? candidate.index : 0;
    const index = Math.min(queue.length - 1, Math.max(0, Math.floor(rawIndex)));
    return { queue, index };
  } catch {
    return null;
  }
}

export function savePlayerSession(queue: readonly TrackRef[], index: number): void {
  try {
    if (typeof window === 'undefined' || queue.length === 0) return;
    const payload: PlayerSession = { queue: [...queue], index };
    window.localStorage.setItem(PLAYER_SESSION_KEY, JSON.stringify(payload));
  } catch {
    // Storage may be blocked or full; resume is a nice-to-have.
  }
}

export function clearPlayerSession(): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(PLAYER_SESSION_KEY);
  } catch {
    // Ignore blocked storage.
  }
}
