import {
  FOLDERS,
  REAL_TRACKS,
  matchesSubFilter,
  type Category,
  type CollectionId,
  type SubFilterId,
  type Track,
} from '../data/tracks';
import { CURATED_FOLDER_TRACK_IDS, isTrackInCuratedFolder } from '../data/curated-folders';
import { TRACK_VIEWS } from '../data/track-views';

export type SortMode = 'created' | 'views-desc' | 'title-asc' | 'title-desc' | 'artist-asc' | 'shuffle';

export const REAL_TRACK_COUNT = REAL_TRACKS.length;
export const TOTAL_TRACK_COUNT = REAL_TRACK_COUNT;

/** A result list stores indices into REAL_TRACKS instead of copying objects. */
export type TrackRef = number;

export function resolveRef(ref: TrackRef): Track {
  return REAL_TRACKS[ref];
}

const REAL_INDEX_BY_ID = new Map<string, number>();
REAL_TRACKS.forEach((track, index) => REAL_INDEX_BY_ID.set(track.id, index));

export function trackToRef(track: Track): TrackRef | null {
  const index = REAL_INDEX_BY_ID.get(track.id);
  return index === undefined ? null : index;
}

export function refId(ref: TrackRef): string {
  return REAL_TRACKS[ref].id;
}

export function refCategory(ref: TrackRef): Category {
  return REAL_TRACKS[ref].category;
}

export function refFromId(id: string): TrackRef | null {
  const index = REAL_INDEX_BY_ID.get(id);
  return index === undefined ? null : index;
}

export function viewsOf(track: Track): number {
  return TRACK_VIEWS.get(track.youtubeId) ?? -1;
}

const VIEW_FORMAT = new Intl.NumberFormat('en', {
  notation: 'compact',
  maximumFractionDigits: 1,
});

export function formatViews(views: number): string {
  return VIEW_FORMAT.format(views);
}

/* ─── Precomputed search + sort helpers ─────────────────────────────────── */

const FOLDER_LABELS = new Map<Category, string>(FOLDERS.map((folder) => [folder.id, folder.label]));

/** Lowercased haystack for each track (title, artist, tags, folder). */
const REAL_BLOB: string[] = REAL_TRACKS.map((track) => {
  const folder = FOLDER_LABELS.get(track.category) ?? '';
  return `${track.title} ${track.artist} ${track.tags.join(' ')} ${folder}`.toLowerCase();
});

const REAL_TITLE_KEYS = REAL_TRACKS.map((track) => track.title.toLowerCase());
const REAL_ARTIST_KEYS = REAL_TRACKS.map((track) => track.artist.toLowerCase());

function tokenize(query: string): string[] {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return [];
  return trimmed.split(/\s+/).filter(Boolean);
}

function realMatchesQuery(index: number, tokens: readonly string[]): boolean {
  if (tokens.length === 0) return true;
  const blob = REAL_BLOB[index];
  for (const token of tokens) {
    if (!blob.includes(token)) return false;
  }
  return true;
}

function realMatchesCollection(track: Track, collection: CollectionId, favorites: ReadonlySet<string>): boolean {
  if (collection === 'all') return true;
  if (collection === 'favorites') return favorites.has(track.id);
  for (const folder of FOLDERS) {
    if (folder.collection !== collection) continue;
    if (folder.id === track.category || isTrackInCuratedFolder(folder.id, track.id)) return true;
  }
  return false;
}

function realMatchesCategory(track: Track, category: Category | 'all'): boolean {
  if (category === 'all') return true;
  return track.category === category || isTrackInCuratedFolder(category, track.id);
}

/* ─── Static counts (computed once, not per render) ─────────────────────── */

export const FOLDER_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {};
  for (const folder of FOLDERS) {
    if (folder.id in CURATED_FOLDER_TRACK_IDS) {
      const ids = new Set<string>();
      for (const track of REAL_TRACKS) {
        if (track.category === folder.id || isTrackInCuratedFolder(folder.id, track.id)) {
          ids.add(track.id);
        }
      }
      counts[folder.id] = ids.size;
    } else {
      let total = 0;
      for (const track of REAL_TRACKS) {
        if (track.category === folder.id) total += 1;
      }
      counts[folder.id] = total;
    }
  }
  return counts;
})();

export const COLLECTION_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {
    all: TOTAL_TRACK_COUNT,
    favorites: 0,
    'funk-montagem': 0,
    'meme-brainrot': 0,
    'mashups-battles': 0,
    special: 0,
  };

  for (const collection of Object.keys(counts)) {
    if (collection === 'all' || collection === 'favorites') continue;
    const folders = FOLDERS.filter((folder) => folder.collection === collection);
    const realIds = new Set<number>();
    for (let i = 0; i < REAL_TRACKS.length; i += 1) {
      const track = REAL_TRACKS[i];
      if (folders.some((folder) => folder.id === track.category || isTrackInCuratedFolder(folder.id, track.id))) {
        realIds.add(i);
      }
    }
    counts[collection] = realIds.size;
  }
  return counts;
})();

/* ─── Query execution ───────────────────────────────────────────────────── */

export interface CatalogQuery {
  collection: CollectionId;
  category: Category | 'all';
  subFilter: SubFilterId;
  query: string;
  sortBy: SortMode;
  shuffleSeed: number;
  favorites: ReadonlySet<string>;
}

export interface CatalogResult {
  refs: readonly TrackRef[];
  total: number;
}

function realShuffleRank(track: Track, seed: number): number {
  let h = (seed * 0x9e3779b1) >>> 0;
  for (let i = 0; i < track.id.length; i += 1) {
    h = Math.imul(h ^ track.id.charCodeAt(i), 0x85ebca6b);
    h ^= h >>> 13;
  }
  return (h >>> 0) % 0xffffffff;
}

function sortReal(matches: number[], query: CatalogQuery): number[] {
  const mode = query.sortBy;
  if (mode === 'views-desc') {
    return [...matches].sort((a, b) => viewsOf(REAL_TRACKS[b]) - viewsOf(REAL_TRACKS[a]));
  }
  if (mode === 'title-asc') return [...matches].sort((a, b) => REAL_TITLE_KEYS[a].localeCompare(REAL_TITLE_KEYS[b]));
  if (mode === 'title-desc') return [...matches].sort((a, b) => REAL_TITLE_KEYS[b].localeCompare(REAL_TITLE_KEYS[a]));
  if (mode === 'artist-asc') return [...matches].sort((a, b) => REAL_ARTIST_KEYS[a].localeCompare(REAL_ARTIST_KEYS[b]));
  if (mode === 'shuffle') {
    const seed = query.shuffleSeed;
    return [...matches].sort((a, b) => realShuffleRank(REAL_TRACKS[a], seed) - realShuffleRank(REAL_TRACKS[b], seed));
  }
  return matches;
}

export function queryCatalog(query: CatalogQuery): CatalogResult {
  const tokens = tokenize(query.query);
  const matches: number[] = [];
  for (let i = 0; i < REAL_TRACKS.length; i += 1) {
    const track = REAL_TRACKS[i];
    if (!realMatchesCollection(track, query.collection, query.favorites)) continue;
    if (!realMatchesCategory(track, query.category)) continue;
    if (query.subFilter !== 'all' && !matchesSubFilter(track, query.subFilter)) continue;
    if (!realMatchesQuery(i, tokens)) continue;
    matches.push(i);
  }
  const refs = sortReal(matches, query);
  return { refs, total: refs.length };
}

/* ─── Global quick search (command palette) ─────────────────────────────── */

/**
 * Ranked track matches across the whole catalog for the command palette.
 * Exact/prefix title hits win, then artist hits, with views as a tiebreaker so
 * popular bangers surface first among equally good matches.
 */
export function quickSearchTracks(query: string, limit = 8): Track[] {
  const trimmed = query.trim().toLowerCase();
  const tokens = tokenize(trimmed);
  if (tokens.length === 0 || limit <= 0) return [];

  const scored: { index: number; score: number; views: number }[] = [];
  for (let index = 0; index < REAL_TRACKS.length; index += 1) {
    if (!realMatchesQuery(index, tokens)) continue;
    const track = REAL_TRACKS[index];
    const title = REAL_TITLE_KEYS[index];
    const artist = REAL_ARTIST_KEYS[index];
    let score = 0;
    if (title === trimmed) score += 120;
    else if (title.startsWith(trimmed)) score += 70;
    else if (title.includes(trimmed)) score += 35;
    if (artist === trimmed) score += 80;
    else if (artist.startsWith(trimmed)) score += 45;
    else if (artist.includes(trimmed)) score += 20;
    let tokenStarts = 0;
    for (const token of tokens) {
      if (title.split(/[^a-z0-9]+/).some((word) => word.startsWith(token))) tokenStarts += 1;
    }
    score += tokenStarts * 8;
    scored.push({ index, score, views: viewsOf(track) });
  }

  scored.sort(
    (a, b) =>
      b.score - a.score ||
      b.views - a.views ||
      REAL_TITLE_KEYS[a.index].localeCompare(REAL_TITLE_KEYS[b.index]),
  );
  return scored.slice(0, limit).map(({ index }) => REAL_TRACKS[index]);
}

/* ─── Folder summaries (folders view) ───────────────────────────────────── */

/**
 * Bucket an ordered result into folder counts and up to `previewSize` preview
 * refs per folder in a single pass.
 */
export function summarizeFolders(
  result: CatalogResult,
  previewSize = 4,
): Map<Category, { count: number; previewRefs: TrackRef[] }> {
  const map = new Map<Category, { count: number; previewRefs: TrackRef[] }>();
  for (const ref of result.refs) {
    const category = refCategory(ref);
    let entry = map.get(category);
    if (!entry) {
      entry = { count: 0, previewRefs: [] };
      map.set(category, entry);
    }
    entry.count += 1;
    if (entry.previewRefs.length < previewSize) entry.previewRefs.push(ref);
  }
  return map;
}
