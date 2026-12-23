import type { Track } from '../data/tracks';

/**
 * Lightweight, on-device taste model for Miguel Hub Shorts.
 *
 * Every like/dislike/skip nudges weights for the track's folder, tags, artist
 * and title keywords. The feed re-ranks the catalog with those weights, and a
 * like also queues a few close neighbours of the liked track right after it.
 * Nothing leaves the browser — the profile lives in localStorage.
 */

export type ShortSignal = 'like' | 'dislike' | 'skip';

export interface ShortsProfile {
  version: 1;
  likedIds: string[];
  dislikedIds: string[];
  categoryWeights: Record<string, number>;
  tagWeights: Record<string, number>;
  artistWeights: Record<string, number>;
  tokenWeights: Record<string, number>;
  /** Most recently shown tracks, newest first. Keeps the feed from repeating. */
  recentIds: string[];
}

export const SHORTS_PROFILE_KEY = 'miguelhub.shorts.profile.v1';

const WEIGHT_LIMIT = 8;
const RECENT_LIMIT = 400;
const MAX_TOKENS_PER_TITLE = 12;

const STOPWORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'this', 'that', 'your', 'you', 'feat',
  'official', 'video', 'audio', 'lyrics', 'lyric', 'are', 'was', 'were', 'has',
  'have', 'had', 'but', 'not', 'its', 'it\'s', 'all', 'can', 'will', 'just',
  'his', 'her', 'they', 'them', 'their', 'our', 'out', 'into', 'about', 'over',
  'very', 'too', 'how', 'who', 'what', 'when', 'where', 'why', 'does', 'did',
]);

export function emptyProfile(): ShortsProfile {
  return {
    version: 1,
    likedIds: [],
    dislikedIds: [],
    categoryWeights: {},
    tagWeights: {},
    artistWeights: {},
    tokenWeights: {},
    recentIds: [],
  };
}

/** Lowercase keywords from a title, with accents stripped and filler removed. */
export function titleTokens(title: string): string[] {
  const clean = title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  const seen = new Set<string>();
  const tokens: string[] = [];
  for (const raw of clean.split(/[^a-z0-9]+/)) {
    if (raw.length < 3 || STOPWORDS.has(raw) || seen.has(raw)) continue;
    seen.add(raw);
    tokens.push(raw);
    if (tokens.length >= MAX_TOKENS_PER_TITLE) break;
  }
  return tokens;
}

const tokenCache = new Map<string, string[]>();

function cachedTokens(title: string): string[] {
  let tokens = tokenCache.get(title);
  if (!tokens) {
    tokens = titleTokens(title);
    tokenCache.set(title, tokens);
  }
  return tokens;
}

function bump(map: Record<string, number>, key: string, delta: number): void {
  if (!key) return;
  const next = Math.max(-WEIGHT_LIMIT, Math.min(WEIGHT_LIMIT, (map[key] ?? 0) + delta));
  const rounded = Math.round(next * 1000) / 1000;
  if (Math.abs(rounded) < 0.02) delete map[key];
  else map[key] = rounded;
}

const SIGNAL_WEIGHTS: Record<
  ShortSignal,
  { category: number; tag: number; artist: number; token: number }
> = {
  like: { category: 1, tag: 0.65, artist: 0.55, token: 0.22 },
  dislike: { category: -0.9, tag: -0.55, artist: -0.45, token: -0.15 },
  // Scrolling past is a faint "not for me", far weaker than an explicit dislike.
  skip: { category: -0.06, tag: -0.04, artist: -0.03, token: -0.01 },
};

/** Apply a like/dislike/skip to the taste profile and return the next profile. */
export function recordSignal(
  profile: ShortsProfile,
  track: Track,
  signal: ShortSignal,
): ShortsProfile {
  const next = cloneProfile(profile);
  const deltas = SIGNAL_WEIGHTS[signal];

  bump(next.categoryWeights, track.category, deltas.category);
  for (const tag of track.tags) {
    bump(next.tagWeights, tag.toLowerCase(), deltas.tag);
  }
  if (track.artist.trim()) {
    bump(next.artistWeights, track.artist.trim().toLowerCase(), deltas.artist);
  }
  for (const token of cachedTokens(track.title)) {
    bump(next.tokenWeights, token, deltas.token);
  }

  if (signal === 'like') {
    next.dislikedIds = next.dislikedIds.filter((id) => id !== track.id);
    if (!next.likedIds.includes(track.id)) next.likedIds.unshift(track.id);
    if (next.likedIds.length > 600) next.likedIds.length = 600;
  } else if (signal === 'dislike') {
    next.likedIds = next.likedIds.filter((id) => id !== track.id);
    if (!next.dislikedIds.includes(track.id)) next.dislikedIds.unshift(track.id);
    if (next.dislikedIds.length > 600) next.dislikedIds.length = 600;
  }

  return next;
}

/** Undo a like (user tapped the heart again). Keeps a small negative-free state. */
export function removeLike(profile: ShortsProfile, track: Track): ShortsProfile {
  const next = cloneProfile(profile);
  next.likedIds = next.likedIds.filter((id) => id !== track.id);
  // Pull back half of the boost so un-liking isn't a full dislike.
  bump(next.categoryWeights, track.category, -0.5);
  for (const tag of track.tags) {
    bump(next.tagWeights, tag.toLowerCase(), -0.325);
  }
  if (track.artist.trim()) {
    bump(next.artistWeights, track.artist.trim().toLowerCase(), -0.275);
  }
  for (const token of cachedTokens(track.title)) {
    bump(next.tokenWeights, token, -0.11);
  }
  return next;
}

export function markViewed(profile: ShortsProfile, trackId: string): ShortsProfile {
  if (profile.recentIds[0] === trackId) return profile;
  const next = cloneProfile(profile);
  next.recentIds = [trackId, ...next.recentIds.filter((id) => id !== trackId)].slice(
    0,
    RECENT_LIMIT,
  );
  return next;
}

function cloneProfile(profile: ShortsProfile): ShortsProfile {
  return {
    version: 1,
    likedIds: [...profile.likedIds],
    dislikedIds: [...profile.dislikedIds],
    categoryWeights: { ...profile.categoryWeights },
    tagWeights: { ...profile.tagWeights },
    artistWeights: { ...profile.artistWeights },
    tokenWeights: { ...profile.tokenWeights },
    recentIds: [...profile.recentIds],
  };
}

/** How much a single folder/tag/artist/keyword currently appeals to the user. */
export function tasteScore(
  profile: ShortsProfile,
  track: Track,
  views?: number,
): number {
  let score = 0;

  // Folder taste nudges the ranking, but is deliberately dampened so one
  // liked folder can never drown out other kinds of tracks completely.
  const categoryWeight = Math.max(-3, Math.min(3, profile.categoryWeights[track.category] ?? 0));
  score += categoryWeight * 0.7;

  if (track.tags.length > 0) {
    let tagScore = 0;
    for (const tag of track.tags) {
      tagScore += profile.tagWeights[tag.toLowerCase()] ?? 0;
    }
    // Normalise so tracks with 12 tags don't drown clean ones.
    score += tagScore / Math.sqrt(track.tags.length);
  }

  if (track.artist.trim()) {
    score += profile.artistWeights[track.artist.trim().toLowerCase()] ?? 0;
  }

  for (const token of cachedTokens(track.title)) {
    score += profile.tokenWeights[token] ?? 0;
  }

  // Gentle popularity prior so an untouched profile still starts with bangers.
  if (views != null && views > 0) {
    score += 0.5 * (Math.log10(views + 10) / 10);
  }

  return score;
}

export interface FeedOptions {
  /** Hard exclusions (e.g. tracks already sitting in the queue). */
  excludeIds?: ReadonlySet<string>;
  /** Batch size. */
  limit?: number;
  views?: ReadonlyMap<string, number>;
  random?: () => number;
  /** Jitter added to each score so the feed feels fresh without losing taste. */
  exploration?: number;
}

function scoreAll(
  tracks: readonly Track[],
  profile: ShortsProfile,
  options: FeedOptions,
): { track: Track; score: number }[] {
  const random = options.random ?? Math.random;
  const exploration = options.exploration ?? 1.05;
  const scored: { track: Track; score: number }[] = [];
  for (const track of tracks) {
    const views = options.views?.get(track.youtubeId);
    scored.push({
      track,
      score: tasteScore(profile, track, views) + random() * exploration,
    });
  }
  return scored;
}

/** Rank the catalog for the next batch of Shorts. */
export function buildFeed(
  tracks: readonly Track[],
  profile: ShortsProfile,
  options: FeedOptions = {},
): Track[] {
  const limit = options.limit ?? 40;
  const exclude = options.excludeIds ?? new Set<string>();
  const recent = new Set(profile.recentIds);
  const disliked = new Set(profile.dislikedIds);

  const scored = scoreAll(tracks, profile, options).filter(
    ({ track }) => !exclude.has(track.id),
  );
  scored.sort((a, b) => b.score - a.score);

  const picked: Track[] = [];
  const taken = new Set<string>();
  const categoryCounts = new Map<string, number>();
  const artistCounts = new Map<string, number>();
  // Never let one folder hog the feed: at most ~35% of a batch per folder,
  // plus a rolling penalty for repeating folders/artists back to back.
  const categoryCap = Math.max(1, Math.ceil(limit * 0.35));
  let allowRecent = false;

  while (picked.length < limit) {
    let best: { entry: { track: Track; score: number }; adjusted: number } | null = null;
    let bestAny: { entry: { track: Track; score: number }; adjusted: number } | null = null;

    for (const entry of scored) {
      const { track } = entry;
      if (taken.has(track.id)) continue;
      if (disliked.has(track.id)) continue;
      if (!allowRecent && recent.has(track.id)) continue;

      const categoryCount = categoryCounts.get(track.category) ?? 0;
      const artistKey = track.artist.trim().toLowerCase();
      const adjusted =
        entry.score -
        categoryCount * 0.85 -
        (artistKey ? (artistCounts.get(artistKey) ?? 0) * 0.3 : 0);

      if (!bestAny || adjusted > bestAny.adjusted) {
        bestAny = { entry, adjusted };
      }
      if (categoryCount >= categoryCap) continue;
      if (!best || adjusted > best.adjusted) {
        best = { entry, adjusted };
      }
    }

    // If the cap leaves nothing, allow the best remaining pick. If recency
    // filtering is exhausted, relax it while still excluding explicit dislikes.
    const choice = best ?? bestAny;
    if (!choice) {
      if (!allowRecent) {
        allowRecent = true;
        continue;
      }
      break;
    }

    const { track } = choice.entry;
    picked.push(track);
    taken.add(track.id);
    categoryCounts.set(track.category, (categoryCounts.get(track.category) ?? 0) + 1);
    const artistKey = track.artist.trim().toLowerCase();
    if (artistKey) {
      artistCounts.set(artistKey, (artistCounts.get(artistKey) ?? 0) + 1);
    }
  }

  return picked;
}

export interface SimilarOptions {
  excludeIds?: ReadonlySet<string>;
  limit?: number;
  views?: ReadonlyMap<string, number>;
  random?: () => number;
  /** At most this many picks from the anchor's own folder (default 1). */
  maxPerCategory?: number;
}

/**
 * Closest neighbours to a track the user just liked: same folder, shared tags,
 * same artist and overlapping title words, nudged by the learned taste profile.
 * Picks are spread across folders so liking one genre queues a similar track
 * plus a cross-genre wildcard instead of a same-folder pile-up.
 */
export function similarTracks(
  anchor: Track,
  tracks: readonly Track[],
  profile: ShortsProfile,
  options: SimilarOptions = {},
): Track[] {
  const limit = options.limit ?? 2;
  const maxPerCategory = Math.max(1, options.maxPerCategory ?? 1);
  const exclude = new Set(options.excludeIds ?? []);
  exclude.add(anchor.id);
  const random = options.random ?? Math.random;

  const anchorTags = new Set(anchor.tags.map((tag) => tag.toLowerCase()));
  const anchorTokens = new Set(cachedTokens(anchor.title));
  const anchorArtist = anchor.artist.trim().toLowerCase();

  const scored: { track: Track; score: number }[] = [];
  for (const track of tracks) {
    if (exclude.has(track.id)) continue;

    let score = 0;
    if (track.category === anchor.category) score += 0.85;

    let sharedTags = 0;
    for (const tag of track.tags) {
      if (anchorTags.has(tag.toLowerCase())) sharedTags += 1;
    }
    score += sharedTags * 0.9;

    if (anchorArtist && track.artist.trim().toLowerCase() === anchorArtist) {
      score += 1.2;
    }

    let sharedTokens = 0;
    for (const token of cachedTokens(track.title)) {
      if (anchorTokens.has(token)) sharedTokens += 1;
    }
    score += sharedTokens * 0.5;

    if (score <= 0) continue;

    const views = options.views?.get(track.youtubeId);
    // Learned taste breaks ties between equally close neighbours.
    score += tasteScore(profile, track, views) * 0.25;
    score += random() * 0.35;
    scored.push({ track, score });
  }

  scored.sort((a, b) => b.score - a.score);

  const picked: Track[] = [];
  const categoryCounts = new Map<string, number>();
  const taken = new Set<string>();

  // First pass keeps one per folder; second pass fills any remaining slots.
  for (const enforceCap of [true, false]) {
    for (const { track } of scored) {
      if (picked.length >= limit) return picked;
      if (taken.has(track.id)) continue;
      const count = categoryCounts.get(track.category) ?? 0;
      if (track.category === anchor.category && count >= maxPerCategory) continue;
      if (enforceCap && count >= 1) continue;
      taken.add(track.id);
      picked.push(track);
      categoryCounts.set(track.category, count + 1);
    }
  }
  // Last resort for tiny catalogs: fill remaining slots ignoring folder spread.
  for (const { track } of scored) {
    if (picked.length >= limit) break;
    if (taken.has(track.id)) continue;
    taken.add(track.id);
    picked.push(track);
  }
  return picked;
}

/** The folder the user has liked most so far, if any. */
export function topCategory(profile: ShortsProfile): string | null {
  let best: string | null = null;
  let bestWeight = 0;
  for (const [category, weight] of Object.entries(profile.categoryWeights)) {
    if (weight > bestWeight) {
      best = category;
      bestWeight = weight;
    }
  }
  return best;
}

function sanitizeWeights(value: unknown): Record<string, number> {
  if (!value || typeof value !== 'object') return {};
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
    if (typeof raw === 'number' && Number.isFinite(raw)) {
      out[key] = Math.max(-WEIGHT_LIMIT, Math.min(WEIGHT_LIMIT, raw));
    }
  }
  return out;
}

function sanitizeIds(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((id): id is string => typeof id === 'string');
}

export function parseProfile(raw: string | null): ShortsProfile {
  if (!raw) return emptyProfile();
  try {
    const data = JSON.parse(raw) as Partial<ShortsProfile> | null;
    if (!data || typeof data !== 'object') return emptyProfile();
    return {
      version: 1,
      likedIds: sanitizeIds(data.likedIds),
      dislikedIds: sanitizeIds(data.dislikedIds),
      categoryWeights: sanitizeWeights(data.categoryWeights),
      tagWeights: sanitizeWeights(data.tagWeights),
      artistWeights: sanitizeWeights(data.artistWeights),
      tokenWeights: sanitizeWeights(data.tokenWeights),
      recentIds: sanitizeIds(data.recentIds).slice(0, RECENT_LIMIT),
    };
  } catch {
    return emptyProfile();
  }
}

export function loadShortsProfile(): ShortsProfile {
  try {
    return parseProfile(localStorage.getItem(SHORTS_PROFILE_KEY));
  } catch {
    return emptyProfile();
  }
}

export function saveShortsProfile(profile: ShortsProfile): void {
  try {
    localStorage.setItem(SHORTS_PROFILE_KEY, JSON.stringify(profile));
  } catch {
    // Storage may be blocked (private mode); the session still works in memory.
  }
}

/** Forget every learned Shorts signal so the next feed starts fresh. */
export function resetShortsProfile(): ShortsProfile {
  try {
    localStorage.removeItem(SHORTS_PROFILE_KEY);
  } catch {
    // Storage may be blocked; the in-memory profile still resets.
  }
  return emptyProfile();
}
