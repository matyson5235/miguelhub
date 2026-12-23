import type { Category, Track } from '../data/tracks';

export const LISTENING_STATS_KEY = 'miguelhub.listening.stats.v1';

export interface ListeningStats {
  version: 1;
  totalPlays: number;
  trackCounts: Record<string, number>;
  activeDays: string[];
}

export interface ListeningSummary {
  totalPlays: number;
  uniqueTracks: number;
  activeDays: number;
  currentStreak: number;
  topTracks: { track: Track; plays: number }[];
  topFolders: { category: Category; plays: number; share: number }[];
  topArtists: { artist: string; plays: number }[];
}

export function emptyListeningStats(): ListeningStats {
  return { version: 1, totalPlays: 0, trackCounts: {}, activeDays: [] };
}

export function localDayKey(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function shiftDayKey(key: string, deltaDays: number): string {
  const [year, month, day] = key.split('-').map(Number);
  if (!year || !month || !day) return key;
  const date = new Date(year, month - 1, day + deltaDays);
  return localDayKey(date);
}

export function loadListeningStats(): ListeningStats {
  try {
    if (typeof window === 'undefined') return emptyListeningStats();
    const raw = window.localStorage.getItem(LISTENING_STATS_KEY);
    if (!raw) return emptyListeningStats();
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object') return emptyListeningStats();
    const candidate = parsed as Partial<ListeningStats>;
    const trackCounts: Record<string, number> = {};
    if (candidate.trackCounts && typeof candidate.trackCounts === 'object') {
      for (const [id, count] of Object.entries(candidate.trackCounts)) {
        if (typeof count === 'number' && Number.isFinite(count) && count > 0) {
          trackCounts[id] = Math.floor(count);
        }
      }
    }
    const activeDays = Array.isArray(candidate.activeDays)
      ? candidate.activeDays.filter((day): day is string => typeof day === 'string')
      : [];
    const totalPlays =
      typeof candidate.totalPlays === 'number' && Number.isFinite(candidate.totalPlays)
        ? Math.max(0, Math.floor(candidate.totalPlays))
        : Object.values(trackCounts).reduce((sum, count) => sum + count, 0);
    return { version: 1, totalPlays, trackCounts, activeDays };
  } catch {
    return emptyListeningStats();
  }
}

export function saveListeningStats(stats: ListeningStats): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(LISTENING_STATS_KEY, JSON.stringify(stats));
  } catch {
    // Stats are a nice-to-have; ignore blocked storage.
  }
}

export function resetListeningStats(): ListeningStats {
  const empty = emptyListeningStats();
  try {
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(LISTENING_STATS_KEY);
    }
  } catch {
    // Ignore blocked storage.
  }
  return empty;
}

/** Pure state update: count a play and remember the calendar day. */
export function recordListen(
  stats: ListeningStats,
  track: Pick<Track, 'id'>,
  now: Date = new Date(),
): ListeningStats {
  const day = localDayKey(now);
  const activeDays = stats.activeDays.includes(day)
    ? stats.activeDays
    : [...stats.activeDays, day];
  return {
    version: 1,
    totalPlays: stats.totalPlays + 1,
    trackCounts: {
      ...stats.trackCounts,
      [track.id]: (stats.trackCounts[track.id] ?? 0) + 1,
    },
    activeDays,
  };
}

export function summarizeListening(
  stats: ListeningStats,
  lookup: (id: string) => Track | undefined,
  now: Date = new Date(),
): ListeningSummary {
  const trackEntries: { track: Track; plays: number }[] = [];
  const folderPlays = new Map<Category, number>();
  const artistPlays = new Map<string, number>();
  let resolvedPlays = 0;

  for (const [id, plays] of Object.entries(stats.trackCounts)) {
    if (plays <= 0) continue;
    const track = lookup(id);
    if (!track) continue;
    trackEntries.push({ track, plays });
    resolvedPlays += plays;
    folderPlays.set(track.category, (folderPlays.get(track.category) ?? 0) + plays);
    const artist = track.artist.trim() || 'Unknown';
    artistPlays.set(artist, (artistPlays.get(artist) ?? 0) + plays);
  }

  trackEntries.sort((a, b) => b.plays - a.plays || a.track.title.localeCompare(b.track.title));
  const topTracks = trackEntries.slice(0, 5);

  const topFolders = [...folderPlays.entries()]
    .map(([category, plays]) => ({
      category,
      plays,
      share: resolvedPlays > 0 ? plays / resolvedPlays : 0,
    }))
    .sort((a, b) => b.plays - a.plays)
    .slice(0, 5);

  const topArtists = [...artistPlays.entries()]
    .map(([artist, plays]) => ({ artist, plays }))
    .sort((a, b) => b.plays - a.plays || a.artist.localeCompare(b.artist))
    .slice(0, 5);

  const days = new Set(stats.activeDays);
  const today = localDayKey(now);
  let cursor = days.has(today) ? today : shiftDayKey(today, -1);
  let currentStreak = 0;
  while (days.has(cursor)) {
    currentStreak += 1;
    cursor = shiftDayKey(cursor, -1);
  }

  return {
    totalPlays: stats.totalPlays,
    uniqueTracks: trackEntries.length,
    activeDays: days.size,
    currentStreak,
    topTracks,
    topFolders,
    topArtists,
  };
}
