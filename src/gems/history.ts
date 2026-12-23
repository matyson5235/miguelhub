import { refFromId } from '../catalog/catalog';

export const GEM_HISTORY_KEY = 'miguelhub.gems.history.v1';
const MAX_HISTORY = 12;

export interface GemSpinRecord {
  trackId: string;
  spunAt: number;
  lens: string;
}

function isKnownTrackId(id: string): boolean {
  return refFromId(id) !== null;
}

export function loadGemHistory(): GemSpinRecord[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(GEM_HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    const records: GemSpinRecord[] = [];
    for (const entry of parsed) {
      if (!entry || typeof entry !== 'object') continue;
      const candidate = entry as Partial<GemSpinRecord>;
      if (typeof candidate.trackId !== 'string' || !isKnownTrackId(candidate.trackId)) continue;
      if (typeof candidate.spunAt !== 'number' || !Number.isFinite(candidate.spunAt)) continue;
      records.push({
        trackId: candidate.trackId,
        spunAt: candidate.spunAt,
        lens: typeof candidate.lens === 'string' ? candidate.lens : 'all',
      });
      if (records.length >= MAX_HISTORY) break;
    }
    return records;
  } catch {
    return [];
  }
}

export function saveGemHistory(records: readonly GemSpinRecord[]): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(GEM_HISTORY_KEY, JSON.stringify(records.slice(0, MAX_HISTORY)));
  } catch {
    // History is optional; blocked storage should never break the roulette.
  }
}

/**
 * Record a winning spin (newest first, one entry per track so the strip stays
 * useful after a dozen spins). Returns the updated history.
 */
export function recordGemSpin(
  trackId: string,
  lens: string,
  now: number = Date.now(),
): GemSpinRecord[] {
  const current = loadGemHistory();
  if (!isKnownTrackId(trackId)) return current;
  const next: GemSpinRecord[] = [
    { trackId, spunAt: now, lens },
    ...current.filter((entry) => entry.trackId !== trackId),
  ].slice(0, MAX_HISTORY);
  saveGemHistory(next);
  return next;
}

export function clearGemHistory(): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.removeItem(GEM_HISTORY_KEY);
  } catch {
    // Ignore blocked storage.
  }
}

export const GEM_HISTORY_LIMIT = MAX_HISTORY;
