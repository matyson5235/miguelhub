import { describe, expect, it } from 'vitest';
import type { Track } from '../data/tracks';
import {
  buildFeed,
  emptyProfile,
  markViewed,
  parseProfile,
  recordSignal,
  removeLike,
  similarTracks,
  tasteScore,
  titleTokens,
  topCategory,
} from './recommend';

function makeTrack(overrides: Partial<Track> & { id: string }): Track {
  return {
    title: overrides.id,
    artist: 'Nobody',
    youtubeId: `yt-${overrides.id}`,
    tags: ['meme'],
    category: 'brainrot',
    ...overrides,
  };
}

const anchor = makeTrack({
  id: 'anchor',
  title: 'Spooky Scary Skeleton Funk',
  artist: 'DJ Bones',
  tags: ['brainrot', 'spooky', 'funk'],
  category: 'brainrot',
  youtubeId: 'yt-anchor',
});

const sibling = makeTrack({
  id: 'sibling',
  title: 'Spooky Funk Remix',
  artist: 'DJ Bones',
  tags: ['brainrot', 'funk'],
  category: 'brainrot',
  youtubeId: 'yt-sibling',
});

const cousin = makeTrack({
  id: 'cousin',
  title: 'Skeleton Dance',
  artist: 'Other Artist',
  tags: ['spooky'],
  category: 'meme-district',
  youtubeId: 'yt-cousin',
});

const unrelated = makeTrack({
  id: 'unrelated',
  title: 'Soft Jazz Cafe',
  artist: 'Smooth Quartet',
  tags: ['jazz'],
  category: 'miguel',
  youtubeId: 'yt-unrelated',
});

const catalog = [anchor, sibling, cousin, unrelated];

describe('titleTokens', () => {
  it('normalises accents, drops filler words and dedupes', () => {
    expect(titleTokens('The Café Pokémon Funk Funk')).toEqual(['cafe', 'pokemon', 'funk']);
  });
});

describe('Shorts taste profile', () => {
  it('starts empty and learns from likes', () => {
    const base = emptyProfile();
    const liked = recordSignal(base, anchor, 'like');

    expect(liked.likedIds).toEqual(['anchor']);
    expect(topCategory(liked)).toBe('brainrot');
    expect(liked.tagWeights.spooky).toBeGreaterThan(0);
    expect(liked.artistWeights['dj bones']).toBeGreaterThan(0);
    expect(liked.tokenWeights.spooky).toBeGreaterThan(0);

    // Liking makes close neighbours score above unrelated tracks.
    expect(tasteScore(liked, sibling)).toBeGreaterThan(tasteScore(liked, unrelated));
    expect(tasteScore(liked, sibling)).toBeGreaterThan(tasteScore(base, sibling));
  });

  it('dislikes push similar tracks down and exclude the disliked track', () => {
    const base = emptyProfile();
    const disliked = recordSignal(base, anchor, 'dislike');

    expect(disliked.dislikedIds).toContain('anchor');
    expect(disliked.likedIds).not.toContain('anchor');
    expect(tasteScore(disliked, sibling)).toBeLessThan(tasteScore(base, sibling));
    expect(tasteScore(disliked, unrelated)).toBeGreaterThan(tasteScore(disliked, sibling));

    const feed = buildFeed(catalog, disliked, {
      limit: 10,
      random: () => 0,
      views: new Map(),
    });
    expect(feed.map((t) => t.id)).not.toContain('anchor');
  });

  it('liking a previously disliked track flips the signal', () => {
    const disliked = recordSignal(emptyProfile(), anchor, 'dislike');
    const liked = recordSignal(disliked, anchor, 'like');
    expect(liked.dislikedIds).not.toContain('anchor');
    expect(liked.likedIds).toContain('anchor');
  });

  it('un-liking pulls the boost back without fully disliking', () => {
    const base = emptyProfile();
    const liked = recordSignal(base, anchor, 'like');
    const unliked = removeLike(liked, anchor);

    expect(unliked.likedIds).not.toContain('anchor');
    expect(unliked.categoryWeights.brainrot).toBeGreaterThan(0);
    expect(unliked.categoryWeights.brainrot).toBeLessThan(liked.categoryWeights.brainrot);
  });

  it('tracks recently viewed tracks without duplicates', () => {
    let profile = emptyProfile();
    profile = markViewed(profile, 'a');
    profile = markViewed(profile, 'b');
    profile = markViewed(profile, 'a');
    expect(profile.recentIds).toEqual(['a', 'b']);
  });
});

describe('buildFeed', () => {
  it('ranks liked-taste tracks first and excludes seen or excluded ids', () => {
    const profile = markViewed(recordSignal(emptyProfile(), anchor, 'like'), 'anchor');
    const feed = buildFeed(catalog, profile, {
      limit: 2,
      random: () => 0,
      views: new Map(),
      excludeIds: new Set(['cousin']),
    });

    expect(feed.map((t) => t.id)).toEqual(['sibling', 'unrelated']);
  });

  it('never returns duplicates and respects the limit', () => {
    const feed = buildFeed(catalog, emptyProfile(), {
      limit: 3,
      random: () => 0.5,
      views: new Map([['yt-unrelated', 5_000_000]]),
    });
    const ids = feed.map((t) => t.id);
    expect(ids).toHaveLength(3);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('caps one folder per batch and mixes other kinds even after many likes', () => {
    const rapTracks = Array.from({ length: 24 }, (_, i) =>
      makeTrack({
        id: `rap-${i}`,
        title: `Rap Battle ${i}`,
        artist: `Rapper ${i}`,
        tags: ['rap-battles', 'rap', 'battle'],
        category: 'rap-battles',
      }),
    );
    const otherTracks = (
      ['miguel', 'brainrot', 'phonk', 'slowed', 'diddy'] as const
    ).flatMap((category) =>
      Array.from({ length: 5 }, (_, i) =>
        makeTrack({
          id: `${category}-${i}`,
          title: `${category} track ${i}`,
          category,
          tags: [category],
        }),
      ),
    );

    let profile = emptyProfile();
    for (const track of rapTracks.slice(0, 8)) {
      profile = recordSignal(profile, track, 'like');
    }

    const feed = buildFeed([...rapTracks, ...otherTracks], profile, {
      limit: 12,
      random: () => 0.5,
      views: new Map(),
    });
    expect(feed).toHaveLength(12);

    const rapCount = feed.filter((track) => track.category === 'rap-battles').length;
    const kinds = new Set(feed.map((track) => track.category));
    expect(rapCount).toBeLessThanOrEqual(Math.ceil(12 * 0.35));
    expect(kinds.size).toBeGreaterThanOrEqual(3);
  });
});

describe('similarTracks', () => {
  it('queues the closest neighbours of a liked track, skipping the anchor and excluded ids', () => {
    const profile = recordSignal(emptyProfile(), anchor, 'like');
    const similar = similarTracks(anchor, catalog, profile, {
      excludeIds: new Set(['unrelated']),
      limit: 3,
      random: () => 0,
      views: new Map(),
    });

    expect(similar.map((t) => t.id)).not.toContain('anchor');
    expect(similar.map((t) => t.id)).not.toContain('unrelated');
    // Same artist + folder + tags outranks the single shared tag.
    expect(similar[0].id).toBe('sibling');
    expect(similar.map((t) => t.id)).toContain('cousin');
  });

  it('spreads neighbours across folders so one genre never takes over the queue', () => {
    const sameFolder = Array.from({ length: 6 }, (_, i) =>
      makeTrack({
        id: `same-${i}`,
        title: `Spooky Funk ${i}`,
        artist: 'DJ Bones',
        tags: ['brainrot', 'spooky', 'funk'],
        category: 'brainrot',
      }),
    );
    const crossKind = makeTrack({
      id: 'cross',
      title: 'Spooky Funk Slowed',
      artist: 'Other',
      tags: ['spooky', 'funk'],
      category: 'slowed',
    });
    const profile = recordSignal(emptyProfile(), anchor, 'like');
    const similar = similarTracks(anchor, [anchor, ...sameFolder, crossKind], profile, {
      limit: 2,
      maxPerCategory: 1,
      random: () => 0,
      views: new Map(),
    });

    expect(similar).toHaveLength(2);
    expect(similar.map((t) => t.category)).toContain('slowed');
    expect(similar.filter((t) => t.category === 'brainrot')).toHaveLength(1);
  });
});

describe('parseProfile', () => {
  it('falls back to an empty profile for bad data and clamps stored weights', () => {
    expect(parseProfile(null)).toEqual(emptyProfile());
    expect(parseProfile('not json')).toEqual(emptyProfile());

    const parsed = parseProfile(
      JSON.stringify({
        likedIds: ['a', 3, null],
        categoryWeights: { brainrot: 999, miguel: 'huge', jazz: -999 },
        recentIds: ['x'],
      }),
    );
    expect(parsed.likedIds).toEqual(['a']);
    expect(parsed.categoryWeights.brainrot).toBe(8);
    expect(parsed.categoryWeights.jazz).toBe(-8);
    expect(parsed.categoryWeights.miguel).toBeUndefined();
    expect(parsed.recentIds).toEqual(['x']);
  });
});
