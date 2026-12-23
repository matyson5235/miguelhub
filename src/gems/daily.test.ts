import { describe, expect, it } from 'vitest';
import type { Track } from '../data/tracks';
import { dailyGemKey, pickDailyGem } from './daily';

function makeTrack(id: string, category: Track['category']): Track {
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
  makeTrack('a1', 'rap-battles'),
  makeTrack('a2', 'rap-battles'),
  makeTrack('b1', 'miguel'),
  makeTrack('c1', 'brainrot'),
];

const views = new Map([
  ['yt-a1', 900],
  ['yt-a2', 700],
  ['yt-b1', 500],
  ['yt-c1', 300],
]);

describe('daily gem', () => {
  it('formats a local calendar day key', () => {
    expect(dailyGemKey(new Date(2026, 11, 23))).toBe('2026-12-23');
    expect(dailyGemKey(new Date(2026, 0, 5))).toBe('2026-01-05');
  });

  it('picks the same gem for the same day and returns a top-pool track', () => {
    const first = pickDailyGem(tracks, '2026-12-23', { views });
    const second = pickDailyGem(tracks, '2026-12-23', { views });
    expect(first).not.toBeNull();
    expect(second?.id).toBe(first?.id);
    // The bottom 10% of the pool is excluded by default, so every track qualifies here.
    expect(tracks.map((track) => track.id)).toContain(first?.id);
  });

  it('can change across days', () => {
    const picks = new Set<string>();
    for (let day = 1; day <= 28; day += 1) {
      const key = `2026-12-${String(day).padStart(2, '0')}`;
      const pick = pickDailyGem(tracks, key, { views });
      if (pick) picks.add(pick.id);
    }
    expect(picks.size).toBeGreaterThan(1);
  });

  it('returns null for an empty catalog', () => {
    expect(pickDailyGem([], '2026-12-23', { views })).toBeNull();
  });
});
