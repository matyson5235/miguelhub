import { describe, expect, it } from 'vitest';
import type { Track } from '../data/tracks';
import {
  GEM_WHEEL_SIZE,
  buildGemPool,
  buildWheel,
  gemSliceLabel,
  spinTargetRotation,
  wheelGradient,
} from './roulette';

function makeTrack(
  id: string,
  category: Track['category'],
  _views: number,
): Track {
  return {
    id,
    title: `Track ${id}`,
    artist: `Artist ${id}`,
    youtubeId: `yt-${id}`,
    tags: ['meme'],
    category,
  };
}

const tracks = [
  makeTrack('a1', 'rap-battles', 900),
  makeTrack('a2', 'rap-battles', 100),
  makeTrack('b1', 'miguel', 500),
  makeTrack('b2', 'miguel', 200),
  makeTrack('c1', 'brainrot', 300),
  makeTrack('c2', 'brainrot', 50),
];

const counts = [900, 100, 500, 200, 300, 50];
const views = new Map(tracks.map((track, index) => [track.youtubeId, counts[index]]));

describe('buildGemPool', () => {
  it('sorts the best songs by views', () => {
    const pool = buildGemPool(tracks, { views });
    expect(pool.map((track) => track.id)).toEqual(['a1', 'b1', 'c1', 'b2', 'a2', 'c2']);
  });

  it('narrows by folder and favorites', () => {
    expect(buildGemPool(tracks, { lens: 'miguel', views }).map((t) => t.id)).toEqual(['b1', 'b2']);
    expect(
      buildGemPool(tracks, {
        lens: 'favorites',
        favorites: new Set(['c2', 'a1']),
        views,
      }).map((t) => t.id),
    ).toEqual(['a1', 'c2']);
  });

  it('never returns duplicates', () => {
    const pool = buildGemPool(tracks, { views, limit: 50 });
    expect(new Set(pool.map((t) => t.id)).size).toBe(tracks.length);
  });
});

describe('buildWheel', () => {
  it('keeps weight toward better-ranked gems and returns unique picks', () => {
    const pool = buildGemPool(tracks, { views });
    const wheel = buildWheel(pool, () => 0, 4);
    expect(wheel).toHaveLength(4);
    expect(new Set(wheel.map((t) => t.id)).size).toBe(4);
    // rng 0 always picks the first eligible track from each folder.
    expect(wheel.map((t) => t.id)).toEqual(['a1', 'b1', 'c1', 'b2']);
  });

  it('limits how many wheel spots one folder can take', () => {
    const many = Array.from({ length: 20 }, (_, i) => makeTrack(`r${i}`, 'rap-battles', 1000 - i));
    const others = [
      makeTrack('m1', 'miguel', 800),
      makeTrack('m2', 'miguel', 790),
      makeTrack('m3', 'miguel', 780),
      makeTrack('b1', 'brainrot', 700),
      makeTrack('b2', 'brainrot', 690),
      makeTrack('b3', 'brainrot', 680),
      makeTrack('p1', 'phonk', 600),
      makeTrack('p2', 'phonk', 590),
      makeTrack('p3', 'phonk', 580),
      makeTrack('s1', 'slowed', 500),
      makeTrack('s2', 'slowed', 490),
    ];
    const pool = buildGemPool([...many, ...others]);
    const wheel = buildWheel(pool, () => 0.999, 8);
    const rapCount = wheel.filter((track) => track.category === 'rap-battles').length;
    expect(rapCount).toBeLessThanOrEqual(2);
    expect(wheel).toHaveLength(8);
  });

  it('returns everything when the pool is smaller than the wheel', () => {
    expect(buildWheel(tracks.slice(0, 3), () => 0, GEM_WHEEL_SIZE)).toHaveLength(3);
    expect(buildWheel([], () => 0)).toEqual([]);
  });
});

describe('spinTargetRotation', () => {
  it('rests the pointer exactly on the winning segment centre', () => {
    for (const winner of [0, 1, 5, 11]) {
      const rotation = spinTargetRotation(0, winner, 12, 6);
      const resting = ((rotation % 360) + 360) % 360;
      const center = winner * 30 + 15;
      expect((resting + center) % 360).toBe(0);
      expect(rotation).toBeGreaterThanOrEqual(6 * 360);
    }
  });

  it('always spins forward from an existing rotation', () => {
    const current = 2505;
    const next = spinTargetRotation(current, 3, 12, 6);
    expect(next).toBeGreaterThan(current);
    const resting = ((next % 360) + 360) % 360;
    expect((resting + 3 * 30 + 15) % 360).toBe(0);
  });
});

describe('wheel helpers', () => {
  it('builds one conic-gradient slice per segment', () => {
    const gradient = wheelGradient(4);
    expect(gradient.startsWith('conic-gradient(from 0deg, ')).toBe(true);
    expect(gradient.match(/deg/g)?.length).toBeGreaterThanOrEqual(8);
    expect(wheelGradient(0)).toBe('#141418');
  });

  it('shortens folder labels for slices', () => {
    expect(gemSliceLabel(makeTrack('x', 'rap-battles', 1), 'Rap Battles')).toBe('RB');
    expect(gemSliceLabel(makeTrack('x', 'brainrot', 1), 'Brainrot & Trollge')).toBe('BRAINR');
  });
});
