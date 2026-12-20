import {
  FOLDERS,
  REAL_TRACKS,
  matchesSubFilter,
  type Category,
  type CollectionId,
  type SubFilterId,
  type Track,
} from '../data/tracks';
import {
  GENERATED_TRACK_COUNT,
  SYNTHETIC_CATEGORY_IDS,
  syntheticArtistAt,
  syntheticCategoryAt,
  syntheticCategoryCodeAt,
  syntheticCountForCategory,
  syntheticIdAt,
  syntheticIndexFromId,
  syntheticMatchesQuery,
  syntheticMatchesSubFilter,
  syntheticTitleAt,
  syntheticTrackAt,
} from '../data/generated-meme-tracks';
import { CURATED_FOLDER_TRACK_IDS, isTrackInCuratedFolder } from '../data/curated-folders';
import { TRACK_VIEWS } from '../data/track-views';

export type SortMode = 'created' | 'views-desc' | 'title-asc' | 'title-desc' | 'artist-asc' | 'shuffle';
export type SourceFilter = 'all' | 'videos' | 'synthetic';

export const REAL_TRACK_COUNT = REAL_TRACKS.length;
export const TOTAL_TRACK_COUNT = GENERATED_TRACK_COUNT + REAL_TRACK_COUNT;

/* ─── Ref encoding ──────────────────────────────────────────────────────────
 * A result list is a flat array of numbers instead of 100k Track objects:
 *   real track  → its REAL_TRACKS index (>= 0)
 *   synth track → -(synthetic index + 1)  (< 0)
 * Cards and queues materialize a Track only for the slice being rendered.
 */
export type TrackRef = number;

export function isSyntheticRef(ref: TrackRef): boolean {
  return ref < 0;
}

export function resolveRef(ref: TrackRef): Track {
  if (ref < 0) return syntheticTrackAt(-ref - 1);
  return REAL_TRACKS[ref];
}

const REAL_INDEX_BY_ID = new Map<string, number>();
REAL_TRACKS.forEach((track, index) => REAL_INDEX_BY_ID.set(track.id, index));

export function trackToRef(track: Track): TrackRef | null {
  if (track.synthetic) {
    const index = syntheticIndexFromId(track.id);
    return index === null ? null : -(index + 1);
  }
  const index = REAL_INDEX_BY_ID.get(track.id);
  return index === undefined ? null : index;
}

export function refId(ref: TrackRef): string {
  return ref < 0 ? syntheticIdAt(-ref - 1) : REAL_TRACKS[ref].id;
}

export function refCategory(ref: TrackRef): Category {
  return ref < 0 ? syntheticCategoryAt(-ref - 1) : REAL_TRACKS[ref].category;
}

export function refFromId(id: string): TrackRef | null {
  const synth = syntheticIndexFromId(id);
  if (synth !== null) return -(synth + 1);
  const real = REAL_INDEX_BY_ID.get(id);
  return real === undefined ? null : real;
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

/** Lowercased haystack for each real track (title, artist, tags, folder). */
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

const SYNTHETIC_COUNTS_BY_CATEGORY: Record<string, number> = Object.fromEntries(
  SYNTHETIC_CATEGORY_IDS.map((id) => [id, syntheticCountForCategory(id)]),
);

export const FOLDER_COUNTS: Record<string, number> = (() => {
  const counts: Record<string, number> = {};
  for (const folder of FOLDERS) {
    let total = SYNTHETIC_COUNTS_BY_CATEGORY[folder.id] ?? 0;
    if (folder.id in CURATED_FOLDER_TRACK_IDS) {
      const ids = new Set<string>();
      for (const track of REAL_TRACKS) {
        if (track.category === folder.id || isTrackInCuratedFolder(folder.id, track.id)) {
          ids.add(track.id);
        }
      }
      total += ids.size;
    } else {
      for (const track of REAL_TRACKS) {
        if (track.category === folder.id) total += 1;
      }
    }
    counts[folder.id] = total;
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
    let syntheticTotal = 0;
    for (const folder of folders) syntheticTotal += SYNTHETIC_COUNTS_BY_CATEGORY[folder.id] ?? 0;
    counts[collection] = realIds.size + syntheticTotal;
  }
  return counts;
})();

/* ─── Synthetic ordering ────────────────────────────────────────────────── */

type SyntheticOrderKey = 'title-asc' | 'artist-asc';

const SYNTHETIC_ORDER_CACHE: Partial<Record<SyntheticOrderKey, number[]>> = {};

/**
 * Static order of all synthetic indices by title or artist. Computed lazily
 * (and once) because almost every session keeps the default Views sort.
 */
function syntheticSortedOrder(key: SyntheticOrderKey): number[] {
  const cached = SYNTHETIC_ORDER_CACHE[key];
  if (cached) return cached;
  const keys = new Array<string>(GENERATED_TRACK_COUNT);
  for (let i = 0; i < GENERATED_TRACK_COUNT; i += 1) {
    keys[i] = (key === 'artist-asc' ? syntheticArtistAt(i) : syntheticTitleAt(i)).toLowerCase();
  }
  const order = new Array<number>(GENERATED_TRACK_COUNT);
  for (let i = 0; i < GENERATED_TRACK_COUNT; i += 1) order[i] = i;
  order.sort((a, b) => {
    const ka = keys[a];
    const kb = keys[b];
    if (ka < kb) return -1;
    if (ka > kb) return 1;
    return a - b;
  });
  SYNTHETIC_ORDER_CACHE[key] = order;
  return order;
}

interface ShuffleKnobs {
  multiplier: number;
  offset: number;
  inverse: number;
}

/** Coprime multiplier + modular inverse so shuffle is a bijection mod 100k. */
function shuffleKnobs(seed: number): ShuffleKnobs {
  const count = GENERATED_TRACK_COUNT;
  let multiplier = ((seed * 2654435761) >>> 0) % count;
  if (multiplier % 2 === 0) multiplier += 1;
  while (multiplier % 5 === 0 || gcd(multiplier, count) !== 1) {
    multiplier = (multiplier + 2) % count;
    if (multiplier === 0) multiplier = 1;
  }
  const offset = ((seed * 40503) >>> 0) % count;
  return { multiplier, offset, inverse: modInverse(multiplier, count) };
}

function gcd(a: number, b: number): number {
  while (b) {
    const t = a % b;
    a = b;
    b = t;
  }
  return a;
}

function modInverse(a: number, m: number): number {
  let t = 0;
  let newT = 1;
  let r = m;
  let newR = a;
  while (newR !== 0) {
    const q = Math.floor(r / newR);
    [t, newT] = [newT, t - q * newT];
    [r, newR] = [newR, r - q * newR];
  }
  return t < 0 ? t + m : t;
}

function syntheticShuffleRank(index: number, knobs: ShuffleKnobs): number {
  return (knobs.multiplier * index + knobs.offset) % GENERATED_TRACK_COUNT;
}

function syntheticAtShuffleRank(rank: number, knobs: ShuffleKnobs): number {
  const offsetRank = (rank - knobs.offset + GENERATED_TRACK_COUNT) % GENERATED_TRACK_COUNT;
  return (knobs.inverse * offsetRank) % GENERATED_TRACK_COUNT;
}

function realShuffleRank(track: Track, seed: number): number {
  let h = (seed * 0x9e3779b1) >>> 0;
  for (let i = 0; i < track.id.length; i += 1) {
    h = Math.imul(h ^ track.id.charCodeAt(i), 0x85ebca6b);
    h ^= h >>> 13;
  }
  return (h >>> 0) % GENERATED_TRACK_COUNT;
}

/* ─── Query execution ───────────────────────────────────────────────────── */

export interface CatalogQuery {
  collection: CollectionId;
  category: Category | 'all';
  subFilter: SubFilterId;
  source: SourceFilter;
  query: string;
  sortBy: SortMode;
  shuffleSeed: number;
  favorites: ReadonlySet<string>;
}

export interface CatalogResult {
  refs: readonly TrackRef[];
  total: number;
}

function collectionSyntheticCategories(
  collection: CollectionId,
  category: Category | 'all',
): Set<number> {
  const allowedCategories = new Set<Category>();
  if (collection === 'favorites') return new Set();

  for (const folder of FOLDERS) {
    if (collection !== 'all' && folder.collection !== collection) continue;
    if (SYNTHETIC_CATEGORY_IDS.includes(folder.id)) allowedCategories.add(folder.id);
  }
  if (category !== 'all') {
    for (const allowed of [...allowedCategories]) {
      if (allowed !== category) allowedCategories.delete(allowed);
    }
    if (!SYNTHETIC_CATEGORY_IDS.includes(category)) allowedCategories.clear();
  }
  return new Set([...allowedCategories].map((id) => SYNTHETIC_CATEGORY_IDS.indexOf(id)));
}

function filterReal(query: CatalogQuery, tokens: readonly string[]): number[] {
  if (query.source === 'synthetic') return [];
  const matches: number[] = [];
  for (let i = 0; i < REAL_TRACKS.length; i += 1) {
    const track = REAL_TRACKS[i];
    if (!realMatchesCollection(track, query.collection, query.favorites)) continue;
    if (!realMatchesCategory(track, query.category)) continue;
    if (query.subFilter !== 'all' && !matchesSubFilter(track, query.subFilter)) continue;
    if (!realMatchesQuery(i, tokens)) continue;
    matches.push(i);
  }
  return matches;
}

function collectSynthetic(query: CatalogQuery, tokens: readonly string[]): number[] {
  if (query.source === 'videos') return [];

  const allowedCodes = collectionSyntheticCategories(query.collection, query.category);
  if (allowedCodes.size === 0) return [];

  const favoritesMode = query.collection === 'favorites';
  const subFilterAll = query.subFilter === 'all';
  const tokensEmpty = tokens.length === 0;
  const allCategoriesAllowed = allowedCodes.size === SYNTHETIC_CATEGORY_IDS.length;

  const matches = (index: number): boolean => {
    if (!subFilterAll && !syntheticMatchesSubFilter(index, query.subFilter)) return false;
    if (!tokensEmpty && !syntheticMatchesQuery(index, tokens)) return false;
    return true;
  };

  // Favorites: resolve saved meme ids directly instead of scanning 100k.
  if (favoritesMode) {
    const indexes: number[] = [];
    for (const id of query.favorites) {
      const index = syntheticIndexFromId(id);
      if (index === null) continue;
      if (!allowedCodes.has(syntheticCategoryCodeAt(index))) continue;
      if (!matches(index)) continue;
      indexes.push(index);
    }
    return orderSynthetic(indexes, query);
  }

  if (query.sortBy === 'title-asc' || query.sortBy === 'title-desc' || query.sortBy === 'artist-asc') {
    const order = syntheticSortedOrder(query.sortBy === 'artist-asc' ? 'artist-asc' : 'title-asc');
    const result: number[] = [];
    if (query.sortBy === 'title-desc') {
      for (let i = order.length - 1; i >= 0; i -= 1) {
        const index = order[i];
        if (!allCategoriesAllowed && !allowedCodes.has(syntheticCategoryCodeAt(index))) continue;
        if (matches(index)) result.push(index);
      }
    } else {
      for (let i = 0; i < order.length; i += 1) {
        const index = order[i];
        if (!allCategoriesAllowed && !allowedCodes.has(syntheticCategoryCodeAt(index))) continue;
        if (matches(index)) result.push(index);
      }
    }
    return result;
  }

  if (query.sortBy === 'shuffle') {
    const knobs = shuffleKnobs(query.shuffleSeed);
    const result: number[] = [];
    for (let rank = 0; rank < GENERATED_TRACK_COUNT; rank += 1) {
      const index = syntheticAtShuffleRank(rank, knobs);
      if (!allCategoriesAllowed && !allowedCodes.has(syntheticCategoryCodeAt(index))) continue;
      if (matches(index)) result.push(index);
    }
    return result;
  }

  // created / views-desc: natural synthetic index order.
  const result: number[] = [];
  for (let index = 0; index < GENERATED_TRACK_COUNT; index += 1) {
    if (!allCategoriesAllowed && !allowedCodes.has(syntheticCategoryCodeAt(index))) continue;
    if (matches(index)) result.push(index);
  }
  return result;
}

function orderSynthetic(indexes: number[], query: CatalogQuery): number[] {
  switch (query.sortBy) {
    case 'title-asc':
    case 'title-desc':
    case 'artist-asc': {
      const keyOf = (index: number) =>
        (query.sortBy === 'artist-asc' ? syntheticArtistAt(index) : syntheticTitleAt(index)).toLowerCase();
      const sorted = [...indexes].sort((a, b) => {
        const ka = keyOf(a);
        const kb = keyOf(b);
        if (ka < kb) return -1;
        if (ka > kb) return 1;
        return a - b;
      });
      return query.sortBy === 'title-desc' ? sorted.reverse() : sorted;
    }
    case 'shuffle': {
      const knobs = shuffleKnobs(query.shuffleSeed);
      return [...indexes].sort((a, b) => syntheticShuffleRank(a, knobs) - syntheticShuffleRank(b, knobs));
    }
    default:
      return [...indexes].sort((a, b) => a - b);
  }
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
  const realMatches = sortReal(filterReal(query, tokens), query);
  const syntheticMatches = collectSynthetic(query, tokens);
  const syntheticRefs = syntheticMatches.map((index) => -(index + 1));

  let refs: number[];
  if (query.source === 'videos') {
    refs = realMatches;
  } else if (query.source === 'synthetic') {
    refs = syntheticRefs;
  } else if (query.sortBy === 'title-asc' || query.sortBy === 'title-desc' || query.sortBy === 'artist-asc') {
    // Merge the two already-sorted streams, keeping real before synthetic on ties.
    const useArtist = query.sortBy === 'artist-asc';
    const descending = query.sortBy === 'title-desc';
    const keyOfReal = (ref: number) => (useArtist ? REAL_ARTIST_KEYS[ref] : REAL_TITLE_KEYS[ref]);
    const keyOfSynth = (ref: number) => {
      const index = -ref - 1;
      return (useArtist ? syntheticArtistAt(index) : syntheticTitleAt(index)).toLowerCase();
    };
    const merged: number[] = [];
    let ri = 0;
    let si = 0;
    while (ri < realMatches.length && si < syntheticRefs.length) {
      const rKey = keyOfReal(realMatches[ri]);
      const sKey = keyOfSynth(syntheticRefs[si]);
      const realFirst = descending ? rKey >= sKey : rKey <= sKey;
      if (realFirst) {
        merged.push(realMatches[ri]);
        ri += 1;
      } else {
        merged.push(syntheticRefs[si]);
        si += 1;
      }
    }
    while (ri < realMatches.length) merged.push(realMatches[ri++]);
    while (si < syntheticRefs.length) merged.push(syntheticRefs[si++]);
    refs = merged;
  } else if (query.sortBy === 'shuffle') {
    // Merge the ranked real stream with the permutation-ordered synthetic stream.
    const knobs = shuffleKnobs(query.shuffleSeed);
    const realRanked = realMatches
      .map((ref) => ({ ref, rank: realShuffleRank(REAL_TRACKS[ref], query.shuffleSeed) }))
      .sort((a, b) => a.rank - b.rank);
    const merged: number[] = [];
    let ri = 0;
    let si = 0;
    while (ri < realRanked.length || si < syntheticRefs.length) {
      const rRank = ri < realRanked.length ? realRanked[ri].rank : Infinity;
      const sRank = si < syntheticRefs.length ? syntheticShuffleRank(-syntheticRefs[si] - 1, knobs) : Infinity;
      if (rRank <= sRank) {
        merged.push(realRanked[ri].ref);
        ri += 1;
      } else {
        merged.push(syntheticRefs[si]);
        si += 1;
      }
    }
    refs = merged;
  } else {
    // views-desc / created: videos first (with view counts), then synthetic.
    refs = [...realMatches, ...syntheticRefs];
  }

  return { refs, total: refs.length };
}

/* ─── Folder summaries (folders view) ───────────────────────────────────── */

/**
 * Bucket an ordered result into folder counts and up to `previewSize` preview
 * refs per folder in a single pass. Used by the Folders view so it never
 * materializes every synthetic track.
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
