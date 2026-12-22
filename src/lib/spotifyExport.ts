import type { Track } from '../data/tracks';

const API_BASE = 'https://api.spotify.com/v1';
const MAX_PLAYLIST_NAME = 100;
const MAX_ADD_BATCH = 100;
export const MIN_SPOTIFY_MATCH_SCORE = 0.5;

export class SpotifyApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'SpotifyApiError';
    this.status = status;
  }
}

export interface SpotifyCandidate {
  id: string;
  uri: string;
  name: string;
  artists: string[];
  url: string;
}

export interface SpotifyMatch extends SpotifyCandidate {
  trackId: string;
  score: number;
}

export interface SpotifyExportProgress {
  phase: 'matching' | 'creating' | 'adding';
  completed: number;
  total: number;
}

export interface SpotifyExportResult {
  playlistId: string | null;
  playlistUrl: string | null;
  playlistName: string;
  matched: { track: Track; match: SpotifyMatch }[];
  missed: Track[];
  total: number;
}

export interface SpotifyExportOptions {
  token: string;
  playlistName: string;
  isPublic?: boolean;
  onProgress?: (progress: SpotifyExportProgress) => void;
  fetchImpl?: typeof fetch;
}

interface RawSpotifyTrack {
  id?: string;
  uri?: string;
  name?: string;
  artists?: { name?: string }[];
  external_urls?: { spotify?: string };
}

function normalizeText(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(
      /\b(?:official\s+)?(?:music\s+)?(?:video|audio|lyric(?:s)?|visualizer|hd|4k)\b/g,
      ' ',
    )
    .replace(/\b(?:feat|ft|featuring)\.?\s+.+$/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function normalizeTitle(value: string): string {
  return normalizeText(value.replace(/[\(\[\{][^\)\]\}]*[\)\]\}]/g, ' '));
}

function normalizeArtist(value: string): string {
  return normalizeText(value);
}

function artistVariants(artist: string): string[] {
  return artist
    .split(/\s*(?:,|&|\/|\bfeat\.?\b|\bft\.?\b|\bfeaturing\b|\bvs\.?\b|\bx\b)\s*/i)
    .map(normalizeArtist)
    .filter(Boolean);
}

function tokenOverlap(a: string, b: string): number {
  const left = new Set(a.split(' ').filter(Boolean));
  const right = new Set(b.split(' ').filter(Boolean));
  if (left.size === 0 || right.size === 0) return 0;
  let shared = 0;
  for (const token of left) {
    if (right.has(token)) shared += 1;
  }
  return shared / Math.max(left.size, right.size);
}

/** Score how well a Spotify result matches a Miguel Hub track (0..1). */
export function scoreSpotifyCandidate(
  track: Pick<Track, 'title' | 'artist'>,
  candidate: { name: string; artists: string[] },
): number {
  const title = normalizeTitle(track.title);
  const candidateTitle = normalizeTitle(candidate.name);
  if (!title || !candidateTitle) return 0;

  let titleScore: number;
  if (title === candidateTitle) {
    titleScore = 0.65;
  } else if (
    (title.length >= 3 && candidateTitle.includes(title)) ||
    (candidateTitle.length >= 3 && title.includes(candidateTitle))
  ) {
    titleScore = 0.5;
  } else {
    titleScore = 0.4 * tokenOverlap(title, candidateTitle);
  }

  const variants = artistVariants(track.artist);
  const candidateArtists = candidate.artists.map(normalizeArtist).filter(Boolean);
  let artistScore = 0;
  for (const variant of variants) {
    for (const name of candidateArtists) {
      if (variant === name) {
        artistScore = 0.35;
        break;
      }
      if (
        variant.length >= 3 &&
        name.length >= 3 &&
        (name.includes(variant) || variant.includes(name))
      ) {
        artistScore = Math.max(artistScore, 0.3);
      } else {
        artistScore = Math.max(artistScore, 0.2 * tokenOverlap(variant, name));
      }
    }
    if (artistScore >= 0.35) break;
  }

  return Math.min(1, titleScore + artistScore);
}

async function spotifyFetch<T>(
  path: string,
  token: string,
  init: RequestInit = {},
  fetchImpl: typeof fetch = fetch,
): Promise<T> {
  const response = await fetchImpl(`${API_BASE}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${token}`,
      ...(init.body ? { 'Content-Type': 'application/json' } : {}),
      ...init.headers,
    },
  });
  if (!response.ok) {
    const body = (await response.json().catch(() => null)) as
      | { error?: { message?: string } | string }
      | null;
    const detail =
      typeof body?.error === 'string'
        ? body.error
        : body?.error?.message;
    if (response.status === 401) {
      throw new SpotifyApiError('Spotify session expired. Reconnect and try again.', 401);
    }
    if (response.status === 403) {
      throw new SpotifyApiError(
        detail && detail.toLowerCase() !== 'forbidden'
          ? detail
          : 'Spotify refused this action (403). In Development Mode, playlist export is limited to the app owner (Premium) and up to five allowlisted users.',
        403,
      );
    }
    throw new SpotifyApiError(
      detail || `Spotify request failed (${response.status}).`,
      response.status,
    );
  }
  if (response.status === 204) return undefined as T;
  return (await response.json()) as T;
}

function parseCandidate(raw: RawSpotifyTrack): SpotifyCandidate | null {
  if (!raw?.id || !raw.uri) return null;
  const id = raw.id;
  return {
    id,
    uri: raw.uri,
    name: raw.name ?? 'Untitled',
    artists: (raw.artists ?? []).map((artist) => artist.name ?? '').filter(Boolean),
    url: raw.external_urls?.spotify ?? `https://open.spotify.com/track/${id}`,
  };
}

async function searchRaw(
  query: string,
  token: string,
  fetchImpl: typeof fetch,
): Promise<SpotifyCandidate[]> {
  const params = new URLSearchParams({
    q: query,
    type: 'track',
    limit: '10',
  });
  const data = await spotifyFetch<{ tracks?: { items?: RawSpotifyTrack[] } }>(
    `/search?${params.toString()}`,
    token,
    {},
    fetchImpl,
  );
  return (data.tracks?.items ?? [])
    .map(parseCandidate)
    .filter((candidate): candidate is SpotifyCandidate => candidate !== null);
}

/** Find the best Spotify match for one Miguel Hub track, or null if none is close enough. */
export async function searchSpotifyTrack(
  track: Track,
  token: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SpotifyMatch | null> {
  const primaryArtist = artistVariants(track.artist)[0] ?? track.artist;
  const fullQuery = [track.title, primaryArtist].filter(Boolean).join(' ').trim();
  let candidates = await searchRaw(fullQuery, token, fetchImpl);
  if (candidates.length === 0 && primaryArtist) {
    candidates = await searchRaw(track.title, token, fetchImpl);
  }

  let best: SpotifyMatch | null = null;
  for (const candidate of candidates) {
    const score = scoreSpotifyCandidate(track, candidate);
    if (!best || score > best.score) {
      best = { ...candidate, trackId: track.id, score };
    }
  }
  if (!best || best.score < MIN_SPOTIFY_MATCH_SCORE) return null;
  return best;
}

export function sanitizePlaylistName(name: string, fallback = 'Miguel Hub playlist'): string {
  const cleaned = name.replace(/\s+/g, ' ').trim().slice(0, MAX_PLAYLIST_NAME);
  return cleaned || fallback;
}

async function createPlaylist(
  token: string,
  name: string,
  isPublic: boolean,
  fetchImpl: typeof fetch,
): Promise<{ id: string; url: string | null }> {
  // Spotify removed POST /users/{id}/playlists in its February 2026 API
  // migration; playlist creation now goes through POST /me/playlists.
  const playlist = await spotifyFetch<{
    id?: string;
    external_urls?: { spotify?: string };
  }>(
    '/me/playlists',
    token,
    {
      method: 'POST',
      body: JSON.stringify({
        name,
        description: 'Exported from Miguel Hub',
        public: isPublic,
      }),
    },
    fetchImpl,
  );
  if (!playlist?.id) throw new SpotifyApiError('Spotify did not return the new playlist.', 500);
  return {
    id: playlist.id,
    url: playlist.external_urls?.spotify ?? `https://open.spotify.com/playlist/${playlist.id}`,
  };
}

async function addPlaylistItems(
  token: string,
  playlistId: string,
  uris: string[],
  fetchImpl: typeof fetch,
): Promise<void> {
  const body = JSON.stringify({ uris });
  try {
    await spotifyFetch(
      `/playlists/${encodeURIComponent(playlistId)}/items`,
      token,
      { method: 'POST', body },
      fetchImpl,
    );
  } catch (error) {
    if (
      error instanceof SpotifyApiError &&
      (error.status === 404 || error.status === 405 || error.status === 410)
    ) {
      await spotifyFetch(
        `/playlists/${encodeURIComponent(playlistId)}/tracks`,
        token,
        { method: 'POST', body },
        fetchImpl,
      );
      return;
    }
    throw error;
  }
}

/** Match tracks on Spotify, create a playlist, and add every matched track. */
export async function exportTracksToSpotify(
  tracks: readonly Track[],
  options: SpotifyExportOptions,
): Promise<SpotifyExportResult> {
  const { token, isPublic = false, onProgress } = options;
  const fetchImpl = options.fetchImpl ?? fetch;
  const playlistName = sanitizePlaylistName(options.playlistName);

  const unique: Track[] = [];
  const seen = new Set<string>();
  for (const track of tracks) {
    if (seen.has(track.id)) continue;
    seen.add(track.id);
    unique.push(track);
  }

  const matched: { track: Track; match: SpotifyMatch }[] = [];
  const missed: Track[] = [];

  for (let index = 0; index < unique.length; index += 1) {
    const track = unique[index];
    onProgress?.({ phase: 'matching', completed: index, total: unique.length });
    const match = await searchSpotifyTrack(track, token, fetchImpl);
    if (match) matched.push({ track, match });
    else missed.push(track);
  }
  onProgress?.({ phase: 'matching', completed: unique.length, total: unique.length });

  if (matched.length === 0) {
    return {
      playlistId: null,
      playlistUrl: null,
      playlistName,
      matched,
      missed,
      total: unique.length,
    };
  }

  onProgress?.({ phase: 'creating', completed: 0, total: matched.length });
  const playlist = await createPlaylist(token, playlistName, isPublic, fetchImpl);

  const uris = matched.map(({ match }) => match.uri);
  for (let offset = 0; offset < uris.length; offset += MAX_ADD_BATCH) {
    const batch = uris.slice(offset, offset + MAX_ADD_BATCH);
    onProgress?.({
      phase: 'adding',
      completed: offset,
      total: uris.length,
    });
    await addPlaylistItems(token, playlist.id, batch, fetchImpl);
  }
  onProgress?.({ phase: 'adding', completed: uris.length, total: uris.length });

  return {
    playlistId: playlist.id,
    playlistUrl: playlist.url,
    playlistName,
    matched,
    missed,
    total: unique.length,
  };
}
