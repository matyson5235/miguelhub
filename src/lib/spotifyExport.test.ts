import { describe, expect, it, vi } from 'vitest';
import type { Track } from '../data/tracks';
import {
  exportTracksToSpotify,
  sanitizePlaylistName,
  scoreSpotifyCandidate,
  searchSpotifyTrack,
} from './spotifyExport';

function fakeResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    json: async () => body,
  } as Response;
}

const trackA: Track = {
  id: 'track-a',
  title: 'MONTAGEM MIGUEL (Official Video)',
  artist: 'DJ Big Lester',
  youtubeId: 'aaaaaaaaaaa',
  tags: ['miguel'],
  category: 'miguel',
};

const trackB: Track = {
  id: 'track-b',
  title: 'Some Unfindable Meme',
  artist: 'Unknown Channel',
  youtubeId: 'bbbbbbbbbbb',
  tags: ['meme'],
  category: 'miguel',
};

describe('spotifyExport', () => {
  it('scores exact title and artist matches highest and rejects unrelated tracks', () => {
    const exact = scoreSpotifyCandidate(trackA, {
      name: 'MONTAGEM MIGUEL',
      artists: ['DJ Big Lester'],
    });
    expect(exact).toBe(1);

    const unrelated = scoreSpotifyCandidate(trackA, {
      name: 'Completely Different Song',
      artists: ['Another Artist'],
    });
    expect(unrelated).toBeLessThan(0.5);

    const bracketed = scoreSpotifyCandidate(
      { title: 'Miguel Funk [Official Audio]', artist: 'PixelPlot' },
      { name: 'Miguel Funk', artists: ['PixelPlot'] },
    );
    expect(bracketed).toBe(1);

    const featuring = scoreSpotifyCandidate(
      { title: 'Mashup', artist: 'Artist A feat. Artist B' },
      { name: 'Mashup', artists: ['Artist A'] },
    );
    expect(featuring).toBe(1);
  });

  it('picks the best search result and returns null for weak matches', async () => {
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      expect(url).toContain('https://api.spotify.com/v1/search');
      expect(url).toContain('type=track');
      return fakeResponse({
        tracks: {
          items: [
            {
              id: 'wrong',
              uri: 'spotify:track:wrong',
              name: 'Unrelated Song',
              artists: [{ name: 'Nobody' }],
            },
            {
              id: 'right',
              uri: 'spotify:track:right',
              name: 'MONTAGEM MIGUEL',
              artists: [{ name: 'DJ Big Lester' }],
              external_urls: { spotify: 'https://open.spotify.com/track/right' },
            },
          ],
        },
      });
    }) as unknown as typeof fetch;

    const match = await searchSpotifyTrack(trackA, 'token-123', fetchImpl);
    expect(match).toMatchObject({
      trackId: 'track-a',
      id: 'right',
      uri: 'spotify:track:right',
      score: 1,
    });

    const missingFetch = vi.fn(async () =>
      fakeResponse({ tracks: { items: [] } }),
    ) as unknown as typeof fetch;
    expect(await searchSpotifyTrack(trackB, 'token-123', missingFetch)).toBeNull();

    const weakFetch = vi.fn(async () =>
      fakeResponse({
        tracks: {
          items: [
            {
              id: 'weak',
              uri: 'spotify:track:weak',
              name: 'Other Song',
              artists: [{ name: 'Other Artist' }],
            },
          ],
        },
      }),
    ) as unknown as typeof fetch;
    expect(await searchSpotifyTrack(trackB, 'token-123', weakFetch)).toBeNull();
  });

  it('creates a playlist from matched tracks and reports missed ones', async () => {
    const calls: { url: string; init?: RequestInit }[] = [];
    const fetchImpl = vi.fn(async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      calls.push({ url, init });
      if (url.startsWith('https://api.spotify.com/v1/search')) {
        const q = new URL(url).searchParams.get('q') ?? '';
        if (q.includes('MONTAGEM MIGUEL')) {
          return fakeResponse({
            tracks: {
              items: [
                {
                  id: 'right',
                  uri: 'spotify:track:right',
                  name: 'MONTAGEM MIGUEL',
                  artists: [{ name: 'DJ Big Lester' }],
                },
              ],
            },
          });
        }
        return fakeResponse({ tracks: { items: [] } });
      }
      if (url.endsWith('/me')) return fakeResponse({ id: 'user-1' });
      if (url.endsWith('/users/user-1/playlists')) {
        return fakeResponse(
          {
            id: 'playlist-1',
            external_urls: { spotify: 'https://open.spotify.com/playlist/playlist-1' },
          },
          201,
        );
      }
      if (url.endsWith('/playlists/playlist-1/items')) return fakeResponse({}, 201);
      throw new Error(`Unexpected request: ${url}`);
    }) as unknown as typeof fetch;

    const progress: string[] = [];
    const result = await exportTracksToSpotify([trackA, trackB, trackA], {
      token: 'token-123',
      playlistName: '  My   Mix  ',
      fetchImpl,
      onProgress: (update) => progress.push(`${update.phase}:${update.completed}/${update.total}`),
    });

    expect(result.playlistId).toBe('playlist-1');
    expect(result.playlistUrl).toBe('https://open.spotify.com/playlist/playlist-1');
    expect(result.playlistName).toBe('My Mix');
    expect(result.total).toBe(2);
    expect(result.matched.map(({ match }) => match.uri)).toEqual(['spotify:track:right']);
    expect(result.missed.map((track) => track.id)).toEqual(['track-b']);

    const createCall = calls.find((call) => call.url.endsWith('/users/user-1/playlists'));
    expect(createCall?.init?.method).toBe('POST');
    expect(JSON.parse(String(createCall?.init?.body))).toEqual({
      name: 'My Mix',
      description: 'Exported from Miguel Hub',
      public: false,
    });
    const addCall = calls.find((call) => call.url.endsWith('/playlists/playlist-1/items'));
    expect(addCall?.init?.method).toBe('POST');
    expect(JSON.parse(String(addCall?.init?.body))).toEqual({
      uris: ['spotify:track:right'],
    });
    expect((addCall?.init?.headers as Record<string, string>).Authorization).toBe(
      'Bearer token-123',
    );
    expect(progress).toContain('matching:2/2');
    expect(progress).toContain('creating:0/1');
    expect(progress).toContain('adding:1/1');
  });

  it('falls back to the legacy playlist tracks endpoint when items is missing', async () => {
    const calledUrls: string[] = [];
    const fetchImpl = vi.fn(async (input: RequestInfo | URL) => {
      const url = String(input);
      calledUrls.push(url);
      if (url.startsWith('https://api.spotify.com/v1/search')) {
        return fakeResponse({
          tracks: {
            items: [
              {
                id: 'right',
                uri: 'spotify:track:right',
                name: 'MONTAGEM MIGUEL',
                artists: [{ name: 'DJ Big Lester' }],
              },
            ],
          },
        });
      }
      if (url.endsWith('/me')) return fakeResponse({ id: 'user-1' });
      if (url.endsWith('/users/user-1/playlists')) {
        return fakeResponse({ id: 'playlist-2' }, 201);
      }
      if (url.endsWith('/playlists/playlist-2/items')) {
        return fakeResponse({ error: { message: 'Not found' } }, 404);
      }
      if (url.endsWith('/playlists/playlist-2/tracks')) return fakeResponse({}, 201);
      throw new Error(`Unexpected request: ${url}`);
    }) as unknown as typeof fetch;

    const result = await exportTracksToSpotify([trackA], {
      token: 'token-123',
      playlistName: 'Mix',
      fetchImpl,
    });
    expect(result.playlistId).toBe('playlist-2');
    expect(calledUrls.some((url) => url.endsWith('/playlists/playlist-2/tracks'))).toBe(true);
  });

  it('does not create an empty playlist when nothing matches', async () => {
    const fetchImpl = vi.fn(async () =>
      fakeResponse({ tracks: { items: [] } }),
    ) as unknown as typeof fetch;
    const result = await exportTracksToSpotify([trackB], {
      token: 'token-123',
      playlistName: 'Mix',
      fetchImpl,
    });
    expect(result.playlistId).toBeNull();
    expect(result.matched).toHaveLength(0);
    expect(result.missed).toHaveLength(1);
    expect(fetchImpl).toHaveBeenCalledTimes(2); // full query + title-only fallback
  });

  it('sanitizes playlist names', () => {
    expect(sanitizePlaylistName('  a   b  ')).toBe('a b');
    expect(sanitizePlaylistName('   ')).toBe('Miguel Hub playlist');
    expect(sanitizePlaylistName('x'.repeat(200))).toHaveLength(100);
  });
});
